import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { CurrentUser } from '../identity/current-user.decorator';
import { AuthGuard } from '../identity/auth.guard';
import type { SessionUser } from '../identity/token.service';

@Controller('v2/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(
    @Body() body: { email: string; password?: string },
    @Res({ passthrough: true }) response: Response,
  ) {
    const session = await this.authService.login(body.email, body.password);
    response.setHeader(
      'Set-Cookie',
      this.authService.createRefreshCookie(session.refreshToken),
    );
    return session;
  }

  @Post('refresh')
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const session = await this.authService.refresh(request);
    response.setHeader(
      'Set-Cookie',
      this.authService.createRefreshCookie(session.refreshToken),
    );
    return session;
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) response: Response) {
    response.setHeader(
      'Set-Cookie',
      this.authService.createExpiredRefreshCookie(),
    );
    return { success: true };
  }

  @UseGuards(AuthGuard)
  @Get('me')
  me(@CurrentUser() user: SessionUser) {
    return this.authService.me(user);
  }
}
