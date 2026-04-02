import { Body, Controller, Get, Post } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('v2/chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('conversations')
  listConversations() {
    return this.chatService.listConversations();
  }

  @Post('send-text')
  sendText(
    @Body()
    body: {
      instance?: string;
      number: string;
      text: string;
      delay?: number;
      linkPreview?: boolean;
    },
  ) {
    return this.chatService.sendText(body);
  }

  @Post('campaigns/send')
  sendCampaign(
    @Body()
    body: {
      instance?: string;
      text: string;
      recipients: Array<{
        number: string;
        name?: string;
      }>;
      delay?: number;
      linkPreview?: boolean;
    },
  ) {
    return this.chatService.sendCampaign(body);
  }

  @Post('webhook/evolution')
  handleEvolutionWebhook(@Body() body: Record<string, unknown>) {
    return this.chatService.handleEvolutionWebhook(body);
  }

  @Post('evolution/configure-webhook')
  configureEvolutionWebhook(
    @Body()
    body: {
      instance?: string;
      webhookUrl?: string;
      webhookByEvents?: boolean;
    },
  ) {
    return this.chatService.configureEvolutionWebhook(body);
  }

  @Post('evolution/create-instance')
  createEvolutionInstance(
    @Body()
    body: {
      instanceName: string;
      token?: string;
      number?: string;
    },
  ) {
    return this.chatService.createEvolutionInstance(body);
  }
}
