import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { CoursesController } from './courses.controller';
import { EventsController } from './events.controller';
import { CoreService } from './core.service';
import { CoreRepository } from '../../repositories/core.repository';

@Module({
  controllers: [UsersController, CoursesController, EventsController],
  providers: [CoreService, CoreRepository],
})
export class CoreModule {}
