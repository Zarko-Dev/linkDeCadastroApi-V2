export type QueueJobStatus = 'queued' | 'processing' | 'completed' | 'failed';

export type QueueJob<TPayload = unknown> = {
  id: string;
  name: string;
  payload: TPayload;
  status: QueueJobStatus;
  attempts: number;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  error?: string;
};

export type QueueProcessor<TPayload = unknown, TResult = unknown> = (
  payload: TPayload,
  job: QueueJob<TPayload>,
) => Promise<TResult> | TResult;
