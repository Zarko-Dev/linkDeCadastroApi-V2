import { Module } from '@nestjs/common';
import { AgentsController } from './agents.controller';
import { AgentsService } from './agents.service';
import { IdentityModule } from '../identity/identity.module';
import { CoreRepository } from '../../repositories/core.repository';

@Module({
  imports: [IdentityModule],
  controllers: [AgentsController],
  providers: [AgentsService, CoreRepository],
})
export class AgentsModule {}
