import { Injectable } from '@nestjs/common';
import { ChatRepository } from '../../repositories/chat.repository';
import { EvolutionService } from './evolution.service';
import { QueueService } from '../platform/queue/queue.service';

@Injectable()
export class ChatService {
  constructor(
    private readonly chatRepository: ChatRepository,
    private readonly evolutionService: EvolutionService,
    private readonly queueService: QueueService,
  ) {}

  listConversations() {
    return this.chatRepository.listConversations();
  }

  async sendText(body: {
    instance?: string;
    number: string;
    text: string;
    delay?: number;
    linkPreview?: boolean;
  }) {
    const job = await this.queueService.enqueue('chat.evolution.send-text', {
      source: 'EVOLUTION',
      payload: body,
    });

    return {
      accepted: true,
      ...job,
    };
  }

  async configureEvolutionWebhook(body: {
    instance?: string;
    webhookUrl?: string;
    webhookByEvents?: boolean;
  }) {
    return this.evolutionService.configureWebhook({
      instance: body.instance,
      webhookUrl: body.webhookUrl,
      webhookByEvents: body.webhookByEvents,
    });
  }

  createEvolutionInstance(body: { instanceName: string; token?: string; number?: string }) {
    return this.evolutionService.createInstance({
      instanceName: body.instanceName,
      token: body.token,
      number: body.number,
    });
  }

  async sendCampaign(body: {
    instance?: string;
    text: string;
    recipients: Array<{
      number: string;
      name?: string;
    }>;
    delay?: number;
    linkPreview?: boolean;
  }) {
    const job = await this.queueService.enqueue('chat.evolution.campaign', {
      source: 'EVOLUTION',
      payload: body,
    });

    return {
      accepted: true,
      ...job,
    };
  }

  async handleEvolutionWebhook(body: Record<string, unknown>) {
    const job = await this.queueService.enqueue('chat.evolution.webhook', {
      source: 'EVOLUTION',
      payload: body,
    });

    return {
      accepted: true,
      ...job,
    };
  }
}
