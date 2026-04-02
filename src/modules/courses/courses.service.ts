import { Injectable } from '@nestjs/common';
import { CoreRepository } from '../../repositories/core.repository';
import type {
  CourseCreateDto,
  CourseListQueryDto,
  CourseUpdateDto,
} from '../core/dto';

@Injectable()
export class CoursesService {
  constructor(private readonly coreRepository: CoreRepository) {}

  list(query: CourseListQueryDto = {}) {
    return this.coreRepository.listCourses(query);
  }

  getById(id: string) {
    return this.coreRepository.getCourseById(id);
  }

  create(body: CourseCreateDto) {
    return this.coreRepository.createCourse(body);
  }

  update(id: string, body: CourseUpdateDto) {
    return this.coreRepository.updateCourse(id, body);
  }

  remove(id: string) {
    return this.coreRepository.deleteCourse(id);
  }
}
