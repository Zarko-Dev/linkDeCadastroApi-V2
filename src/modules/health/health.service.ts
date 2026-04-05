import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { PrismaClient as CorePrismaClient } from '../../generated/core-client';
import { ChatRepository } from '../../repositories/chat.repository';
import { CoreRepository } from '../../repositories/core.repository';
import { CORE_PRISMA } from '../../prisma/prisma.tokens';

type ReadinessCheck = {
  ok: boolean;
  detail?: string;
};

@Injectable()
export class HealthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly coreRepository: CoreRepository,
    private readonly chatRepository: ChatRepository,
    @Inject(CORE_PRISMA) private readonly corePrisma: CorePrismaClient | null,
  ) {}

  getHealth() {
    return {
      status: 'ok',
      service: 'linkdecadastro-api-v2',
      timestamp: new Date().toISOString(),
      databases: {
        core: this.coreRepository.isReady(),
        chat: this.chatRepository.isReady(),
      },
    };
  }

  async getReadiness() {
    const env = this.checkRequiredEnv();
    const coreConnection = await this.checkCoreConnection();
    const coreSchema = await this.checkCoreSchema();
    const ok = env.ok && coreConnection.ok && coreSchema.ok;

    return {
      status: ok ? 'ready' : 'not_ready',
      service: 'linkdecadastro-api-v2',
      timestamp: new Date().toISOString(),
      checks: {
        env,
        coreConnection,
        coreSchema,
      },
    };
  }

  private checkRequiredEnv(): ReadinessCheck & { missing?: string[] } {
    const required = [
      'CORE_DATABASE_URL',
      'JWT_ACCESS_SECRET',
      'JWT_REFRESH_SECRET',
    ];
    const missing = required.filter((key) => {
      const value = this.configService.get<string>(key);
      return !value || !value.trim();
    });
    const frontendOrigin =
      this.configService.get<string>('APP_ORIGIN') ||
      this.configService.get<string>('NEXT_PUBLIC_FRONTEND_URL') ||
      this.configService.get<string>('FRONTEND_URL');

    return {
      ok: missing.length === 0 && Boolean(frontendOrigin),
      ...(missing.length
        ? {
            detail: 'Variaveis obrigatorias ausentes para readiness.',
            missing,
          }
        : !frontendOrigin
          ? {
              detail:
                'Variavel de origem do front ausente. Defina APP_ORIGIN ou NEXT_PUBLIC_FRONTEND_URL.',
            }
        : {}),
    };
  }

  private async checkCoreConnection(): Promise<ReadinessCheck> {
    if (!this.corePrisma) {
      return {
        ok: false,
        detail: 'Core Prisma client indisponivel.',
      };
    }

    try {
      await this.corePrisma.$queryRawUnsafe('SELECT 1');
      return { ok: true };
    } catch (error) {
      return {
        ok: false,
        detail: this.toErrorMessage(error),
      };
    }
  }

  private async checkCoreSchema(): Promise<ReadinessCheck> {
    if (!this.corePrisma?.user?.count) {
      return {
        ok: false,
        detail: 'Modelo user indisponivel no core.',
      };
    }

    try {
      await this.corePrisma.user.count();
      return { ok: true };
    } catch (error) {
      return {
        ok: false,
        detail: this.toErrorMessage(error),
      };
    }
  }

  private toErrorMessage(error: unknown) {
    if (error instanceof Error) {
      return error.message;
    }

    return 'Erro desconhecido';
  }
}
