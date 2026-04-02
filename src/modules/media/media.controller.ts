import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../identity/auth.guard';
import { Roles } from '../identity/roles.decorator';
import { RolesGuard } from '../identity/roles.guard';
import { MediaService } from './media.service';

@Controller('v2/media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @Post('presign')
  createPresign(
    @Body()
    body: { filename: string; contentType: string; contentLength?: number },
  ) {
    return this.mediaService.createPresign(
      body.filename,
      body.contentType,
      body.contentLength,
    );
  }
}
