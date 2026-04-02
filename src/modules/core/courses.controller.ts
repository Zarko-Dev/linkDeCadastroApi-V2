import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../identity/auth.guard';
import { Roles } from '../identity/roles.decorator';
import { RolesGuard } from '../identity/roles.guard';
import { CoreService } from './core.service';
import { CourseCreateDto, CourseListQueryDto, CourseUpdateDto } from './dto';

@Controller('v2/courses')
export class CoursesController {
  constructor(private readonly coreService: CoreService) {}

  @Get()
  listCourses(@Query() query: CourseListQueryDto) {
    return this.coreService.listCourses(query);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @Post()
  createCourse(@Body() body: CourseCreateDto) {
    return this.coreService.createCourse(body);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @Patch(':id')
  updateCourse(@Param('id') id: string, @Body() body: CourseUpdateDto) {
    return this.coreService.updateCourse(id, body);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @Delete(':id')
  deleteCourse(@Param('id') id: string) {
    return this.coreService.deleteCourse(id);
  }
}

