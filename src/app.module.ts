import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './modules/health/health.module';
import { IdentityModule } from './modules/identity/identity.module';
import { UsersModule } from './modules/users/users.module';
import { CoursesModule } from './modules/courses/courses.module';
import { EventsModule } from './modules/events/events.module';
import { ChatModule } from './modules/chat/chat.module';
import { MediaModule } from './modules/media/media.module';
import { AgentsModule } from './modules/agents/agents.module';
import { QueueModule } from './modules/platform/queue/queue.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    HealthModule,
    IdentityModule,
    UsersModule,
    CoursesModule,
    EventsModule,
    ChatModule,
    MediaModule,
    AgentsModule,
    QueueModule,
    PrismaModule,
  ],
})
export class AppModule {}
