import { Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { CoreRepository } from '../../repositories/core.repository';
import { IdentityModule } from '../identity/identity.module';

@Module({
  imports: [IdentityModule],
  controllers: [EventsController],
  providers: [EventsService, CoreRepository],
  exports: [EventsService],
})
export class EventsModule {}
