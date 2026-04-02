import { Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import { CoreRepository } from '../../repositories/core.repository';
import { IdentityService } from '../identity/identity.service';
import type { SessionUser } from '../identity/token.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly coreRepository: CoreRepository,
    private readonly identityService: IdentityService,
  ) {}

  async login(email: string, password?: string) {
    const session = await this.identityService.login(email, password);
    const persistedUser = await this.coreRepository.getMe(session.user.email);
    const user = this.toSessionUser(persistedUser, session.user);

    return {
      ...session,
      user,
    };
  }

  async refresh(request: Request) {
    const refreshToken =
      this.identityService.extractRefreshTokenFromRequest(request);

    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token ausente.');
    }

    const session = this.identityService.refresh(refreshToken);
    const persistedUser = await this.coreRepository.getMe(session.user.email);
    const user = this.toSessionUser(persistedUser, session.user);

    return {
      ...session,
      user,
    };
  }

  async me(user: SessionUser) {
    const persistedUser = await this.coreRepository.getMe(user.email);
    return this.toSessionUser(persistedUser, user);
  }

  createRefreshCookie(token: string) {
    return this.identityService.createRefreshCookie(token);
  }

  createExpiredRefreshCookie() {
    return this.identityService.createExpiredRefreshCookie();
  }

  private toSessionUser(
    persistedUser: Awaited<ReturnType<CoreRepository['getMe']>> | null,
    fallback: SessionUser,
  ): SessionUser {
    if (!persistedUser) {
      return fallback;
    }

    return {
      id: persistedUser.id,
      email: persistedUser.email,
      name: persistedUser.name,
      role: persistedUser.role,
    };
  }
}
