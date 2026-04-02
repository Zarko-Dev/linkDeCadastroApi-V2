import { Injectable } from '@nestjs/common';

@Injectable()
export class AgentsService {
  listAgents() {
    return {
      items: [
        {
          id: 'agent_1',
          name: 'Copilot Atendimento',
          mode: 'COPILOT',
          status: 'ACTIVE',
          domain: 'chat',
          queue: 'chat.evolution.webhook',
          description: 'Lê inbox, sugere respostas e prioriza atendimento humano quando necessário.',
        },
        {
          id: 'agent_2',
          name: 'Autonomous Campaigns',
          mode: 'AUTONOMOUS',
          status: 'ACTIVE',
          domain: 'chat',
          queue: 'chat.evolution.campaign',
          description: 'Distribui campanhas em lote com fila e retries, sem bloquear a API.',
        },
        {
          id: 'agent_3',
          name: 'Core Support',
          mode: 'HUMAN',
          status: 'PAUSED',
          domain: 'core',
          queue: 'core.notifications',
          description: 'Suporte operacional para usuários, cursos e eventos com intervenção humana.',
        },
      ],
      meta: {
        total: 3,
      },
    };
  }
}
