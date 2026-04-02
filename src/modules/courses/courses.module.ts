import { Module } from '@nestjs/common';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';
import { CoreRepository } from '../../repositories/core.repository';
import { IdentityModule } from '../identity/identity.module';

@Module({
  imports: [IdentityModule],
  controllers: [CoursesController],
  providers: [CoursesService, CoreRepository],
  exports: [CoursesService],
})
export class CoursesModule {}
