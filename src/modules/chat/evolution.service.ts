import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

type SendTextInput = {
  instance?: string;
  number: string;
  text: string;
  delay?: number;
  linkPreview?: boolean;
};

type ConfigureWebhookInput = {
  instance?: string;
  webhookUrl?: string;
  webhookByEvents?: boolean;
};

type CreateInstanceInput = {
  instanceName: string;
  token?: string;
  number?: string;
};

type EvolutionSendTextResponse = {
  key?: {
    remoteJid?: string;
    id?: string;
  };
  status?: string;
  messageTimestamp?: string;
};

@Injectable()
export class EvolutionService {
  constructor(private readonly configService: ConfigService) {}

  getBaseUrl() {
    const value = this.configService.get<string>('EVOLUTION_API_URL');
    if (!value) {
      throw new Error('EVOLUTION_API_URL is not configured');
    }
    return value.replace(/\/+$/, '');
  }

  getApiKey() {
    const value = this.configService.get<string>('EVOLUTION_API_KEY');
    if (!value) {
      throw new Error('EVOLUTION_API_KEY is not configured');
    }
    return value;
  }

  getDefaultInstance() {
    return this.configService.get<string>('EVOLUTION_DEFAULT_INSTANCE') ?? 'linkdecadastro-v2';
  }

  getDefaultWebhookUrl() {
    return this.configService.get<string>('EVOLUTION_WEBHOOK_URL') ?? 'http://localhost:4000/v2/chat/webhook/evolution';
  }

  async createInstance(input: CreateInstanceInput) {
    const response = await fetch(`${this.getBaseUrl()}/instance/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: this.getApiKey(),
      },
      body: JSON.stringify({
        instanceName: input.instanceName,
        token: input.token,
        number: input.number,
        qrcode: false,
        integration: 'EVOLUTION',
      }),
    });

    if (!response.ok) {
      const payload = await response.text();
      throw new Error(`Evolution createInstance failed (${response.status}): ${payload}`);
    }

    return response.json();
  }

  async sendText(input: SendTextInput) {
    const instance = input.instance ?? this.getDefaultInstance();
    const response = await fetch(
      `${this.getBaseUrl()}/message/sendText/${encodeURIComponent(instance)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: this.getApiKey(),
        },
        body: JSON.stringify({
          number: input.number,
          text: input.text,
          delay: input.delay,
          linkPreview: input.linkPreview ?? true,
        }),
      },
    );

    if (!response.ok) {
      const payload = await response.text();
      throw new Error(`Evolution sendText failed (${response.status}): ${payload}`);
    }

    const data = (await response.json()) as EvolutionSendTextResponse;

    return {
      remoteJid: data.key?.remoteJid ?? `${input.number}@s.whatsapp.net`,
      messageId: data.key?.id ?? `local-${Date.now()}`,
      status: data.status ?? 'PENDING',
      timestamp: data.messageTimestamp ?? new Date().toISOString(),
    };
  }

  async configureWebhook(input: ConfigureWebhookInput) {
    const instance = input.instance ?? this.getDefaultInstance();
    const response = await fetch(
      `${this.getBaseUrl()}/webhook/instance/${encodeURIComponent(instance)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: this.getApiKey(),
        },
        body: JSON.stringify({
          enabled: true,
          url: input.webhookUrl ?? this.getDefaultWebhookUrl(),
          events: [
            'MESSAGES_UPSERT',
            'MESSAGES_UPDATE',
            'SEND_MESSAGE',
            'CONNECTION_UPDATE',
          ],
          webhook_by_events: input.webhookByEvents ?? true,
          webhook_base64: false,
        }),
      },
    );

    if (!response.ok) {
      const payload = await response.text();
      throw new Error(`Evolution webhook configuration failed (${response.status}): ${payload}`);
    }

    return response.json();
  }
}
