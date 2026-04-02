import { Inject, Injectable } from '@nestjs/common';
import { CHAT_PRISMA } from '../prisma/prisma.tokens';
import type {
  PrismaClient as ChatPrismaClient,
  ConversationStatus,
  MessageDirection,
  MessageStatus,
} from '../generated/chat-client';
import { mockConversations } from '../modules/shared/v2-data';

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
    if (this.chatPrisma?.whatsAppConversation?.findMany) {
      const [items, total] = await Promise.all([
        this.chatPrisma.whatsAppConversation.findMany({
          orderBy: { updatedAt: 'desc' },
        }),
        this.chatPrisma.whatsAppConversation.count(),
      ]);
      return { items, meta: { total } };
    }

    return {
      items: mockConversations,
      meta: { total: mockConversations.length },
    };
  }

  async saveConversation(input: {
    workspaceId: string;
    channelId: string;
    externalThreadId: string;
    contactName?: string;
    contactNumber?: string;
    status?: ConversationStatus;
  }) {
    if (this.chatPrisma?.whatsAppConversation?.create) {
      const existing = await this.chatPrisma.whatsAppConversation.findFirst({
        where: { externalThreadId: input.externalThreadId },
      });

      if (existing) {
        return this.chatPrisma.whatsAppConversation.update({
          where: { id: existing.id },
          data: {
            status: input.status ?? existing.status,
          },
        });
      }

      return this.chatPrisma.whatsAppConversation.create({
        data: {
          workspaceId: input.workspaceId,
          channelId: input.channelId,
          externalThreadId: input.externalThreadId,
          status: input.status ?? 'OPEN',
        },
      });
    }

    return {
      id: `conv_${Date.now()}`,
      workspaceId: input.workspaceId,
      channelId: input.channelId,
      externalThreadId: input.externalThreadId,
      status: input.status ?? 'OPEN',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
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
    if (this.chatPrisma?.whatsAppMessage?.create) {
      return this.chatPrisma.whatsAppMessage.create({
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
      });
    }

    return {
      id: `msg_${Date.now()}`,
      ...input,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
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
      const providerUid = message.remoteJid ?? message.sender ?? message.number ?? 'unknown';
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
      ((content.extendedTextMessage as Record<string, unknown> | undefined)?.text as string | undefined) ??
      ((content.imageMessage as Record<string, unknown> | undefined)?.caption as string | undefined) ??
      ((content.videoMessage as Record<string, unknown> | undefined)?.caption as string | undefined) ??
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
      id: (key.id as string | undefined) ?? (message.id as string | undefined) ?? undefined,
      remoteJid,
      sender: (message.sender as string | undefined) ?? undefined,
      number: (message.number as string | undefined) ?? undefined,
      pushName: (message.pushName as string | undefined) ?? (message.name as string | undefined) ?? undefined,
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
