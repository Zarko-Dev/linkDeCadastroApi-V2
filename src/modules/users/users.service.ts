import { Injectable } from '@nestjs/common';
import { CoreRepository } from '../../repositories/core.repository';
import type {
  UserCreateDto,
  UserListQueryDto,
  UserUpdateDto,
} from '../core/dto';

@Injectable()
export class UsersService {
  constructor(private readonly coreRepository: CoreRepository) {}

  list(query: UserListQueryDto = {}) {
    return this.coreRepository.listUsers(query);
  }

  getMe(email: string) {
    return this.coreRepository.getMe(email);
  }

  getById(id: string) {
    return this.coreRepository.getUserById(id);
  }

  create(body: UserCreateDto) {
    return this.coreRepository.createUser(body);
  }

  update(id: string, body: UserUpdateDto) {
    return this.coreRepository.updateUser(id, body);
  }

  remove(id: string) {
    return this.coreRepository.deleteUser(id);
  }
}
