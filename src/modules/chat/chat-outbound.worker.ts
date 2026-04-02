import { Injectable, OnModuleInit } from '@nestjs/common';
import { ChatRepository } from '../../repositories/chat.repository';
import { QueueService } from '../platform/queue/queue.service';
import { EvolutionService } from './evolution.service';

const DEFAULT_WORKSPACE_ID = '000000000000000000000000';
const DEFAULT_CHANNEL_ID = '000000000000000000000000';

@Injectable()
export class ChatOutboundWorker implements OnModuleInit {
  constructor(
    private readonly queueService: QueueService,
    private readonly chatRepository: ChatRepository,
    private readonly evolutionService: EvolutionService,
  ) {}

  onModuleInit() {
    this.queueService.registerProcessor(
      'chat.evolution.send-text',
      async (jobPayload: { source?: string; payload?: { instance?: string; number: string; text: string; delay?: number; linkPreview?: boolean } }) => {
        const payload = jobPayload.payload;
        if (!payload) {
          return { skipped: true };
        }

        const result = await this.evolutionService.sendText({
          instance: payload.instance,
          number: payload.number,
          text: payload.text,
          delay: payload.delay,
          linkPreview: payload.linkPreview,
        });

        const conversation = await this.chatRepository.saveConversation({
          workspaceId: DEFAULT_WORKSPACE_ID,
          channelId: DEFAULT_CHANNEL_ID,
          externalThreadId: result.remoteJid ?? payload.number,
          contactNumber: payload.number,
          contactName: payload.number,
          status: 'OPEN',
        });

      await this.chatRepository.saveMessage({
        workspaceId: DEFAULT_WORKSPACE_ID,
        channelId: DEFAULT_CHANNEL_ID,
        conversationId: conversation.id,
        providerMsgId: result.messageId,
        direction: 'OUTBOUND',
        kind: 'TEXT',
        body: payload.text,
      });

        return result;
      },
    );

    this.queueService.registerProcessor(
      'chat.evolution.campaign',
      async (jobPayload: {
        source?: string;
        payload?: {
          instance?: string;
          text: string;
          recipients: Array<{
            number: string;
            name?: string;
          }>;
          delay?: number;
          linkPreview?: boolean;
        };
      }) => {
        const payload = jobPayload.payload;
        if (!payload?.recipients?.length) {
          return { sent: 0 };
        }

        const results = [];

        for (const recipient of payload.recipients) {
          const result = await this.evolutionService.sendText({
            instance: payload.instance,
            number: recipient.number,
            text: payload.text,
            delay: payload.delay,
            linkPreview: payload.linkPreview,
          });

          const conversation = await this.chatRepository.saveConversation({
            workspaceId: DEFAULT_WORKSPACE_ID,
            channelId: DEFAULT_CHANNEL_ID,
            externalThreadId: result.remoteJid ?? recipient.number,
            contactNumber: recipient.number,
            contactName: recipient.name ?? recipient.number,
            status: 'OPEN',
          });

          await this.chatRepository.saveMessage({
            workspaceId: DEFAULT_WORKSPACE_ID,
            channelId: DEFAULT_CHANNEL_ID,
            conversationId: conversation.id,
            providerMsgId: result.messageId,
            direction: 'OUTBOUND',
            kind: 'TEXT',
            body: payload.text,
          });

          results.push({
            number: recipient.number,
            messageId: result.messageId,
            status: result.status,
          });
        }

        return {
          sent: results.length,
          results,
        };
      },
    );
  }
}
