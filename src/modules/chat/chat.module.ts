import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { ChatRepository } from '../../repositories/chat.repository';
import { EvolutionService } from './evolution.service';
import { QueueModule } from '../platform/queue/queue.module';
import { ChatWebhookWorker } from './chat-webhook.worker';
import { ChatOutboundWorker } from './chat-outbound.worker';

@Module({
  imports: [QueueModule],
  controllers: [ChatController],
  providers: [ChatService, ChatRepository, EvolutionService, ChatWebhookWorker, ChatOutboundWorker],
})
export class ChatModule {}
