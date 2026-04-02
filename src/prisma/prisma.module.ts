import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { CORE_PRISMA, CHAT_PRISMA } from './prisma.tokens';

@Global()
@Module({
  providers: [
    PrismaService,
    {
      provide: CORE_PRISMA,
      useFactory: (prisma: PrismaService) => prisma.core(),
      inject: [PrismaService],
    },
    {
      provide: CHAT_PRISMA,
      useFactory: (prisma: PrismaService) => prisma.chat(),
      inject: [PrismaService],
    },
  ],
  exports: [PrismaService, CORE_PRISMA, CHAT_PRISMA],
})
export class PrismaModule {}
