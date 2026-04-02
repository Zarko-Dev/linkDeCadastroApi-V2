import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';
import { CoreRepository } from '../../repositories/core.repository';
import { ChatRepository } from '../../repositories/chat.repository';

@Module({
  imports: [ConfigModule],
  controllers: [HealthController],
  providers: [HealthService, CoreRepository, ChatRepository],
})
export class HealthModule {}
