import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../identity/auth.guard';
import { CurrentUser } from '../identity/current-user.decorator';
import { CoreService } from './core.service';

@Controller('v2/users')
export class UsersController {
  constructor(private readonly coreService: CoreService) {}

  @UseGuards(AuthGuard)
  @Get('me')
  me(
    @CurrentUser()
    user: { id: string; email: string; name: string; role: string },
  ) {
    return this.coreService.getCurrentUser(user);
  }
}
