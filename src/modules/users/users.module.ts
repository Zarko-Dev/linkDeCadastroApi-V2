import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CoreRepository } from '../../repositories/core.repository';
import { IdentityModule } from '../identity/identity.module';

@Module({
  imports: [IdentityModule],
  controllers: [UsersController],
  providers: [UsersService, CoreRepository],
  exports: [UsersService],
})
export class UsersModule {}
