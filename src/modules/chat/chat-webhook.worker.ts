import { Injectable, OnModuleInit } from '@nestjs/common';
import { ChatRepository } from '../../repositories/chat.repository';
import { QueueService } from '../platform/queue/queue.service';

@Injectable()
export class ChatWebhookWorker implements OnModuleInit {
  constructor(
    private readonly queueService: QueueService,
    private readonly chatRepository: ChatRepository,
  ) {}

  onModuleInit() {
    this.queueService.registerProcessor(
      'chat.evolution.webhook',
      async (jobPayload: { source?: string; payload?: Record<string, unknown> }) => {
        if (!jobPayload?.payload) {
          return { saved: 0 };
        }

        return this.chatRepository.saveWebhookEvent(jobPayload.payload);
      },
    );
  }
}
