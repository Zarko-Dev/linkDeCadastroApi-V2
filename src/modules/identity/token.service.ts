import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: string;
};

type TokenPayload = {
  sub: string;
  email: string;
  name: string;
  role: string;
  type: 'access' | 'refresh';
  iat: number;
  exp: number;
  jti: string;
};

@Injectable()
export class TokenService {
  constructor(private readonly configService: ConfigService) {}

  issueAccessToken(user: SessionUser) {
    return this.signToken(user, 'access', this.getAccessTtlSeconds());
  }

  issueRefreshToken(user: SessionUser) {
    return this.signToken(user, 'refresh', this.getRefreshTtlSeconds());
  }

  verifyAccessToken(token: string) {
    return this.verifyToken(token, 'access');
  }

  verifyRefreshToken(token: string) {
    return this.verifyToken(token, 'refresh');
  }

  getAccessTtlSeconds() {
    return 15 * 60;
  }

  getRefreshTtlSeconds() {
    return 7 * 24 * 60 * 60;
  }

  private signToken(
    user: SessionUser,
    type: 'access' | 'refresh',
    ttlSeconds: number,
  ) {
    const now = Math.floor(Date.now() / 1000);
    const payload: TokenPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      type,
      iat: now,
      exp: now + ttlSeconds,
      jti: randomUUID(),
    };

    const encodedPayload = Buffer.from(
      JSON.stringify(payload),
      'utf8',
    ).toString('base64url');
    const signature = createHmac('sha256', this.getSecret(type))
      .update(encodedPayload)
      .digest('base64url');

    return `${encodedPayload}.${signature}`;
  }

  private verifyToken(token: string, expectedType: 'access' | 'refresh') {
    const [encodedPayload, signature] = token.split('.');
    if (!encodedPayload || !signature) {
      throw new UnauthorizedException('Token malformado.');
    }

    const expectedSignature = createHmac('sha256', this.getSecret(expectedType))
      .update(encodedPayload)
      .digest('base64url');

    const providedBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);

    if (
      providedBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(providedBuffer, expectedBuffer)
    ) {
      throw new UnauthorizedException('Assinatura de token inválida.');
    }

    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as TokenPayload;

    if (payload.type !== expectedType) {
      throw new UnauthorizedException('Tipo de token inválido.');
    }

    if (payload.exp <= Math.floor(Date.now() / 1000)) {
      throw new UnauthorizedException('Token expirado.');
    }

    return payload;
  }

  private getSecret(type: 'access' | 'refresh') {
    const envKey =
      type === 'access' ? 'JWT_ACCESS_SECRET' : 'JWT_REFRESH_SECRET';
    const secret = this.configService.get<string>(envKey);

    if (!secret) {
      throw new Error(`Secret ${envKey} não configurado.`);
    }

    return secret;
  }
}
