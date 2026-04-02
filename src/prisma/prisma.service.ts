import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { existsSync } from 'fs';
import { join } from 'path';

type PrismaLikeClient = {
  $disconnect: () => Promise<void>;
  [key: string]: any;
};

function loadClient(modulePath: string): PrismaLikeClient | null {
  const candidates = [
    join(process.cwd(), modulePath),
    join(process.cwd(), `${modulePath}.js`),
    join(process.cwd(), `${modulePath}.ts`),
  ];

  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) return null;

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const imported = require(found);
  const ClientClass = imported.PrismaClient || imported.default?.PrismaClient;

  if (!ClientClass) return null;

  return new ClientClass();
}

@Injectable()
export class PrismaService implements OnModuleDestroy {
  private readonly coreClient = loadClient('src/generated/core-client');
  private readonly chatClient = loadClient('src/generated/chat-client');

  core() {
    return this.coreClient;
  }

  chat() {
    return this.chatClient;
  }

  async onModuleDestroy() {
    await Promise.all([
      this.coreClient?.$disconnect?.(),
      this.chatClient?.$disconnect?.(),
    ]);
  }
}
