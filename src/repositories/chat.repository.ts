import {
  Inject,
  Injectable,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { CHAT_PRISMA } from '../prisma/prisma.tokens';
import type {
  ConversationStatus,
  MessageDirection,
  MessageStatus,
  PrismaClient as ChatPrismaClient,
} from '../generated/chat-client';

const DEFAULT_WORKSPACE_ID = '000000000000000000000000';
const DEFAULT_CHANNEL_ID = '000000000000000000000000';

type WebhookMessage = {
  id?: string;
  remoteJid?: string;
  sender?: string;
  number?: string;
  pushName?: string;
  fromMe: boolean;
  contentType: string;
  text?: string | null;
  caption?: string | null;
};

@Injectable()
export class ChatRepository {
  constructor(
    @Inject(CHAT_PRISMA) private readonly chatPrisma: ChatPrismaClient | null,
  ) {}

  isReady() {
    return Boolean(this.chatPrisma);
  }

  async listConversations() {
    return this.runChat('listConversations', async (prisma) => {
      const [items, total] = await Promise.all([
        prisma.whatsAppConversation.findMany({
          orderBy: { updatedAt: 'desc' },
        }),
        prisma.whatsAppConversation.count(),
      ]);

      return { items, meta: { total } };
    });
  }

  async saveConversation(input: {
    workspaceId: string;
    channelId: string;
    externalThreadId: string;
    contactName?: string;
    contactNumber?: string;
    status?: ConversationStatus;
  }) {
    return this.runChat('saveConversation', async (prisma) => {
      const existing = await prisma.whatsAppConversation.findFirst({
        where: { externalThreadId: input.externalThreadId },
      });

      if (existing) {
        return prisma.whatsAppConversation.update({
          where: { id: existing.id },
          data: {
            status: input.status ?? existing.status,
          },
        });
      }

      return prisma.whatsAppConversation.create({
        data: {
          workspaceId: input.workspaceId,
          channelId: input.channelId,
          externalThreadId: input.externalThreadId,
          status: input.status ?? 'OPEN',
        },
      });
    });
  }

  async saveMessage(input: {
    workspaceId: string;
    channelId: string;
    conversationId: string;
    contactId?: string;
    providerMsgId: string;
    direction: MessageDirection;
    kind: 'TEXT' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT' | 'TEMPLATE';
    status?: string;
    body?: string | null;
    mediaUrl?: string | null;
  }) {
    return this.runChat('saveMessage', (prisma) =>
      prisma.whatsAppMessage.create({
        data: {
          workspaceId: input.workspaceId,
          channelId: input.channelId,
          conversationId: input.conversationId,
          contactId: input.contactId,
          providerMessageId: input.providerMsgId,
          direction: input.direction,
          kind: input.kind,
          status: (input.status as MessageStatus) ?? 'RECEIVED',
          body: input.body ?? null,
          mediaUrl: input.mediaUrl ?? null,
        },
      }),
    );
  }

  async saveWebhookEvent(payload: Record<string, unknown>) {
    const eventName = String(payload.event ?? payload.type ?? 'UNKNOWN');
    const rawMessages = this.extractMessages(payload);

    if (!rawMessages.length) {
      return {
        event: eventName,
        saved: 0,
      };
    }

    let saved = 0;

    for (const message of rawMessages) {
      const providerUid =
        message.remoteJid ?? message.sender ?? message.number ?? 'unknown';
      const contactNumber = this.normalizePhone(providerUid);
      const kind = this.mapKind(message.contentType ?? 'text');
      const direction = message.fromMe ? 'OUTBOUND' : 'INBOUND';

      const conversation = await this.saveConversation({
        workspaceId: DEFAULT_WORKSPACE_ID,
        channelId: DEFAULT_CHANNEL_ID,
        externalThreadId: providerUid,
        contactName: message.pushName,
        contactNumber,
        status: 'OPEN',
      });

      await this.saveMessage({
        workspaceId: DEFAULT_WORKSPACE_ID,
        channelId: DEFAULT_CHANNEL_ID,
        conversationId: conversation.id,
        contactId: this.extractContactId(conversation),
        providerMsgId: message.id ?? `${providerUid}-${Date.now()}`,
        direction,
        kind,
        status: 'RECEIVED',
        body: message.text ?? message.caption ?? null,
        mediaUrl: kind !== 'TEXT' ? message.caption ?? null : undefined,
      });

      saved += 1;
    }

    return {
      event: eventName,
      saved,
    };
  }

  private async runChat<T>(
    action: string,
    operation: (prisma: ChatPrismaClient) => Promise<T>,
  ): Promise<T> {
    const prisma = this.requireChat();

    try {
      return await operation(prisma);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);

      if (
        [
          "can't reach database server",
          'connection refused',
          'connection terminated',
          'server selection timeout',
          'timed out',
        ].some((fragment) => message.toLowerCase().includes(fragment))
      ) {
        throw new ServiceUnavailableException(
          'Banco de chat indisponivel no momento.',
        );
      }

      throw new InternalServerErrorException(
        `Falha ao processar ${action} no dominio de chat.`,
      );
    }
  }

  private requireChat() {
    if (!this.chatPrisma) {
      throw new ServiceUnavailableException(
        'Banco de chat indisponivel ou nao configurado.',
      );
    }

    return this.chatPrisma;
  }

  private extractMessages(payload: Record<string, unknown>) {
    const candidates: unknown[] = [];

    candidates.push(payload);

    const direct = payload.message;
    if (direct && typeof direct === 'object') candidates.push(direct);

    const data = payload.data;
    if (data && typeof data === 'object') {
      const nested = data as Record<string, unknown>;
      if (nested.message && typeof nested.message === 'object') {
        candidates.push(nested.message);
      }
      if (Array.isArray(nested.messages)) {
        candidates.push(...nested.messages);
      }
    }

    if (Array.isArray(payload.messages)) {
      candidates.push(...payload.messages);
    }

    return candidates
      .map((item) => this.toWebhookMessage(item))
      .filter((item): item is WebhookMessage => item !== null);
  }

  private toWebhookMessage(item: unknown): WebhookMessage | null {
    if (!item || typeof item !== 'object') return null;

    const message = item as Record<string, unknown>;
    const key = (message.key as Record<string, unknown>) ?? {};
    const isEnvelope =
      Boolean(message.key) ||
      Boolean(message.messageType) ||
      Boolean(message.pushName) ||
      Boolean(message.numberId);

    const content = isEnvelope
      ? ((message.message as Record<string, unknown>) ?? {})
      : message;

    const text =
      (content.conversation as string | undefined) ??
      (
        (content.extendedTextMessage as Record<string, unknown> | undefined)
          ?.text as string | undefined
      ) ??
      (
        (content.imageMessage as Record<string, unknown> | undefined)
          ?.caption as string | undefined
      ) ??
      (
        (content.videoMessage as Record<string, unknown> | undefined)
          ?.caption as string | undefined
      ) ??
      null;

    const contentType = this.detectContentType(content);
    const remoteJid =
      (key.remoteJid as string | undefined) ??
      (message.remoteJid as string | undefined) ??
      (message.from as string | undefined) ??
      (message.numberId as string | undefined) ??
      (message.number as string | undefined) ??
      undefined;

    return {
      id:
        (key.id as string | undefined) ??
        (message.id as string | undefined) ??
        undefined,
      remoteJid,
      sender: (message.sender as string | undefined) ?? undefined,
      number: (message.number as string | undefined) ?? undefined,
      pushName:
        (message.pushName as string | undefined) ??
        (message.name as string | undefined) ??
        undefined,
      fromMe: Boolean(key.fromMe ?? message.fromMe),
      contentType,
      text,
      caption: text,
    };
  }

  private detectContentType(content: Record<string, unknown>) {
    if (content.conversation || content.extendedTextMessage) return 'text';
    if (content.imageMessage) return 'image';
    if (content.videoMessage) return 'video';
    if (content.audioMessage) return 'audio';
    if (content.documentMessage) return 'document';
    return 'text';
  }

  private mapKind(contentType: string) {
    if (contentType.includes('image')) return 'IMAGE';
    if (contentType.includes('video')) return 'VIDEO';
    if (contentType.includes('audio')) return 'AUDIO';
    if (contentType.includes('document')) return 'DOCUMENT';
    return 'TEXT';
  }

  private normalizePhone(value: string) {
    return value.replace(/[^0-9]/g, '');
  }

  private extractContactId(conversation: { [key: string]: unknown }) {
    if ('contactId' in conversation) {
      const contactId = conversation.contactId as string | null | undefined;
      return contactId ? contactId : undefined;
    }
    return undefined;
  }
}
