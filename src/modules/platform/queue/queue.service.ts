import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { QueueJob, QueueProcessor } from './queue.types';

@Injectable()
export class QueueService implements OnModuleDestroy {
  private readonly queues = new Map<string, Array<QueueJob>>();
  private readonly processors = new Map<string, QueueProcessor>();
  private draining = false;
  private scheduled: NodeJS.Timeout | null = null;

  registerProcessor<TPayload = unknown, TResult = unknown>(
    name: string,
    processor: QueueProcessor<TPayload, TResult>,
  ) {
    this.processors.set(name, processor as QueueProcessor);
    this.scheduleDrain();
  }

  async enqueue<TPayload = unknown>(name: string, payload: TPayload) {
    const job: QueueJob<TPayload> = {
      id: randomUUID(),
      name,
      payload,
      status: 'queued',
      attempts: 0,
      createdAt: new Date().toISOString(),
    };

    const queue = this.queues.get(name) ?? [];
    queue.push(job as QueueJob);
    this.queues.set(name, queue);

    this.scheduleDrain();

    return {
      jobId: job.id,
      status: job.status,
    };
  }

  getQueueStatus() {
    const queues = Array.from(this.queues.entries()).map(([name, jobs]) => ({
      name,
      queued: jobs.filter((job) => job.status === 'queued').length,
      processing: jobs.filter((job) => job.status === 'processing').length,
      completed: jobs.filter((job) => job.status === 'completed').length,
      failed: jobs.filter((job) => job.status === 'failed').length,
    }));

    return {
      status: this.processors.size > 0 ? 'running' : 'waiting-for-workers',
      workers: Array.from(this.processors.keys()),
      queues,
    };
  }

  async onModuleDestroy() {
    if (this.scheduled) {
      clearTimeout(this.scheduled);
      this.scheduled = null;
    }
  }

  private scheduleDrain() {
    if (this.draining || this.scheduled) return;

    this.scheduled = setTimeout(() => {
      this.scheduled = null;
      void this.drain();
    }, 0);
  }

  private async drain() {
    if (this.draining) return;
    this.draining = true;

    try {
      for (const [name, queue] of this.queues.entries()) {
        const processor = this.processors.get(name);
        if (!processor) continue;

        while (queue.length > 0) {
          const job = queue[0];
          job.status = 'processing';
          job.attempts += 1;
          job.startedAt = new Date().toISOString();

          try {
            await processor(job.payload, job as QueueJob);
            job.status = 'completed';
            job.completedAt = new Date().toISOString();
            queue.shift();
          } catch (error) {
            job.error = error instanceof Error ? error.message : String(error);

            if (job.attempts >= 3) {
              job.status = 'failed';
              job.completedAt = new Date().toISOString();
              queue.shift();
            } else {
              job.status = 'queued';
              break;
            }
          }
        }
      }
    } finally {
      this.draining = false;

      if (Array.from(this.queues.values()).some((queue) => queue.length > 0)) {
        this.scheduleDrain();
      }
    }
  }
}
