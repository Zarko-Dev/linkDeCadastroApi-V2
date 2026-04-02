import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../identity/auth.guard';
import { Roles } from '../identity/roles.decorator';
import { RolesGuard } from '../identity/roles.guard';
import { AgentsService } from './agents.service';

@Controller('v2/admin/agents')
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @Get()
  listAgents() {
    return this.agentsService.listAgents();
  }
}
