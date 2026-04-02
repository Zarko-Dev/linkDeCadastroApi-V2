import { Module } from '@nestjs/common';
import { CoreRepository } from '../../repositories/core.repository';
import { AuthGuard } from './auth.guard';
import { IdentityController } from './identity.controller';
import { IdentityService } from './identity.service';
import { RolesGuard } from './roles.guard';
import { TokenService } from './token.service';

@Module({
  imports: [],
  controllers: [IdentityController],
  providers: [
    IdentityService,
    TokenService,
    AuthGuard,
    RolesGuard,
    CoreRepository,
  ],
  exports: [IdentityService, TokenService, AuthGuard, RolesGuard],
})
export class IdentityModule {}
