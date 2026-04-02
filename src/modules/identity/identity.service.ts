import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import { timingSafeEqual } from 'node:crypto';
import { CoreRepository } from '../../repositories/core.repository';
import { verifyPassword } from './password-hash';
import { TokenService, type SessionUser } from './token.service';

@Injectable()
export class IdentityService {
  constructor(
    private readonly configService: ConfigService,
    private readonly tokenService: TokenService,
    private readonly coreRepository: CoreRepository,
  ) {}

  async login(email: string, password?: string) {
    const admin = this.getConfiguredAdmin();
    const normalizedEmail = email.trim().toLowerCase();
    const providedPassword = password || '';
    const storedUser =
      await this.coreRepository.findUserByEmail(normalizedEmail);

    if (storedUser) {
      if (!storedUser.isActive) {
        throw new UnauthorizedException('Usuário inativo.');
      }

      if (!storedUser.passwordHash) {
        throw new UnauthorizedException('Credenciais inválidas.');
      }

      if (!verifyPassword(providedPassword, storedUser.passwordHash)) {
        throw new UnauthorizedException('Credenciais inválidas.');
      }

      const user = this.toSessionUser(storedUser);

      return {
        accessToken: this.tokenService.issueAccessToken(user),
        refreshToken: this.tokenService.issueRefreshToken(user),
        tokenType: 'Bearer',
        expiresIn: this.tokenService.getAccessTtlSeconds(),
        user,
      };
    }

    if (
      !this.safeEqual(normalizedEmail, admin.email.toLowerCase()) ||
      !this.safeEqual(providedPassword, admin.password)
    ) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    const user = this.toSessionUser(admin);

    return {
      accessToken: this.tokenService.issueAccessToken(user),
      refreshToken: this.tokenService.issueRefreshToken(user),
      tokenType: 'Bearer',
      expiresIn: this.tokenService.getAccessTtlSeconds(),
      user,
    };
  }

  refresh(refreshToken: string) {
    const payload = this.tokenService.verifyRefreshToken(refreshToken);
    const user: SessionUser = {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    };

    return {
      accessToken: this.tokenService.issueAccessToken(user),
      refreshToken: this.tokenService.issueRefreshToken(user),
      tokenType: 'Bearer',
      expiresIn: this.tokenService.getAccessTtlSeconds(),
      user,
    };
  }

  getMe(user: SessionUser) {
    return user;
  }

  extractRefreshTokenFromRequest(request: Request) {
    const cookieHeader = request.headers.cookie;
    if (!cookieHeader) {
      return null;
    }

    const cookies = cookieHeader.split(';').map((entry) => entry.trim());
    const tokenEntry = cookies.find((entry) =>
      entry.startsWith('v2_refresh_token='),
    );

    if (!tokenEntry) {
      return null;
    }

    const [, token] = tokenEntry.split('=');
    return decodeURIComponent(token || '');
  }

  createRefreshCookie(token: string) {
    const isSecure = this.configService.get<string>('NODE_ENV') === 'production';
    return [
      `v2_refresh_token=${encodeURIComponent(token)}`,
      'HttpOnly',
      'Path=/',
      'SameSite=Lax',
      `Max-Age=${this.tokenService.getRefreshTtlSeconds()}`,
      isSecure ? 'Secure' : '',
    ]
      .filter(Boolean)
      .join('; ');
  }

  createExpiredRefreshCookie() {
    const isSecure = this.configService.get<string>('NODE_ENV') === 'production';
    return [
      'v2_refresh_token=',
      'HttpOnly',
      'Path=/',
      'SameSite=Lax',
      'Max-Age=0',
      isSecure ? 'Secure' : '',
    ]
      .filter(Boolean)
      .join('; ');
  }

  private getConfiguredAdmin() {
    return {
      id: 'v2-admin-user',
      email:
        this.configService.get<string>('DEV_ADMIN_EMAIL') ||
        'admin@linkdecadastro.com',
      password:
        this.configService.get<string>('DEV_ADMIN_PASSWORD') || 'admin123456',
      name:
        this.configService.get<string>('DEV_ADMIN_NAME') ||
        'Administrador V2',
      role:
        this.configService.get<string>('DEV_ADMIN_ROLE') || 'SUPER_ADMIN',
    };
  }

  private toSessionUser(user: {
    id: string;
    email: string;
    name: string;
    role: string;
  }): SessionUser {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }

  private safeEqual(left: string, right: string) {
    const leftBuffer = Buffer.from(left);
    const rightBuffer = Buffer.from(right);

    if (leftBuffer.length !== rightBuffer.length) {
      return false;
    }

    return timingSafeEqual(leftBuffer, rightBuffer);
  }
}
