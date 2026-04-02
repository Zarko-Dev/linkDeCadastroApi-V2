import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { CoreRepository } from '../../repositories/core.repository';
import { AuthGuard } from '../identity/auth.guard';
import { IdentityService } from '../identity/identity.service';
import { RolesGuard } from '../identity/roles.guard';
import { TokenService } from '../identity/token.service';

@Module({
  imports: [ConfigModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    CoreRepository,
    IdentityService,
    TokenService,
    AuthGuard,
    RolesGuard,
  ],
  exports: [AuthService, IdentityService, TokenService, AuthGuard, RolesGuard],
})
export class AuthModule {}
