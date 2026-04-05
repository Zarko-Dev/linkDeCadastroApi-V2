import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthGuard } from './auth.guard';
import { CurrentUser } from './current-user.decorator';
import { IdentityService } from './identity.service';
import { LoginDto } from './dto/login.dto';

@Controller('v2/auth')
export class IdentityController {
  constructor(private readonly identityService: IdentityService) {}

  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const session = await this.identityService.login(body.email, body.password);
    response.setHeader(
      'Set-Cookie',
      this.identityService.createRefreshCookie(session.refreshToken),
    );
    return session;
  }

  @Post('refresh')
  refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const refreshToken =
      this.identityService.extractRefreshTokenFromRequest(request);

    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token ausente.');
    }

    const session = this.identityService.refresh(refreshToken);
    response.setHeader(
      'Set-Cookie',
      this.identityService.createRefreshCookie(session.refreshToken),
    );
    return session;
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) response: Response) {
    response.setHeader(
      'Set-Cookie',
      this.identityService.createExpiredRefreshCookie(),
    );
    return { success: true };
  }

  @UseGuards(AuthGuard)
  @Get('me')
  me(
    @CurrentUser()
    user: { id: string; email: string; name: string; role: string },
  ) {
    return this.identityService.getMe(user);
  }
}
