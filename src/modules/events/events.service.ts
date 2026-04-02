import { Injectable } from '@nestjs/common';
import { CoreRepository } from '../../repositories/core.repository';
import type {
  EventCreateDto,
  EventListQueryDto,
  EventUpdateDto,
} from '../core/dto';

@Injectable()
export class EventsService {
  constructor(private readonly coreRepository: CoreRepository) {}

  list(query: EventListQueryDto = {}) {
    return this.coreRepository.listEvents(query);
  }

  getById(id: string) {
    return this.coreRepository.getEventById(id);
  }

  create(body: EventCreateDto) {
    return this.coreRepository.createEvent(body);
  }

  update(id: string, body: EventUpdateDto) {
    return this.coreRepository.updateEvent(id, body);
  }

  remove(id: string) {
    return this.coreRepository.deleteEvent(id);
  }
}
