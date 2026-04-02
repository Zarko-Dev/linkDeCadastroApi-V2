import { Module } from '@nestjs/common';
import { MediaController } from './media.controller';
import { MediaService } from './media.service';
import { ConfigModule } from '@nestjs/config';
import { IdentityModule } from '../identity/identity.module';

@Module({
  imports: [IdentityModule, ConfigModule],
  controllers: [MediaController],
  providers: [MediaService],
})
export class MediaModule {}

