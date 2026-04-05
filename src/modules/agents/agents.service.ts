import { Injectable } from '@nestjs/common';
import { CoreRepository } from '../../repositories/core.repository';

@Injectable()
export class AgentsService {
  constructor(private readonly coreRepository: CoreRepository) {}

  listAgents() {
    return this.coreRepository.listAgents();
  }
}
