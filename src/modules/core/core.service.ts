import { Injectable } from '@nestjs/common';
import { CoreRepository } from '../../repositories/core.repository';
import type {
  CourseCreateDto,
  CourseListQueryDto,
  CourseUpdateDto,
  EventCreateDto,
  EventListQueryDto,
  EventUpdateDto,
} from './dto';

@Injectable()
export class CoreService {
  constructor(private readonly coreRepository: CoreRepository) {}

  getCurrentUser(user: {
    id: string;
    email: string;
    name: string;
    role: string;
  }) {
    return user;
  }

  listCourses(query: CourseListQueryDto = {}) {
    return this.coreRepository.listCourses(query);
  }

  createCourse(body: CourseCreateDto) {
    return this.coreRepository.createCourse(body);
  }

  updateCourse(id: string, body: CourseUpdateDto) {
    return this.coreRepository.updateCourse(id, body);
  }

  deleteCourse(id: string) {
    return this.coreRepository.deleteCourse(id);
  }

  listEvents(query: EventListQueryDto = {}) {
    return this.coreRepository.listEvents(query);
  }

  createEvent(body: EventCreateDto) {
    return this.coreRepository.createEvent(body);
  }

  updateEvent(id: string, body: EventUpdateDto) {
    return this.coreRepository.updateEvent(id, body);
  }

  deleteEvent(id: string) {
    return this.coreRepository.deleteEvent(id);
  }
}

