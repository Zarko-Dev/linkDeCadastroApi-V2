import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../identity/auth.guard';
import { Roles } from '../identity/roles.decorator';
import { RolesGuard } from '../identity/roles.guard';
import { CoreService } from './core.service';
import { EventCreateDto, EventListQueryDto, EventUpdateDto } from './dto';

@Controller('v2/events')
export class EventsController {
  constructor(private readonly coreService: CoreService) {}

  @Get()
  listEvents(@Query() query: EventListQueryDto) {
    return this.coreService.listEvents(query);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @Post()
  createEvent(@Body() body: EventCreateDto) {
    return this.coreService.createEvent(body);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @Patch(':id')
  updateEvent(@Param('id') id: string, @Body() body: EventUpdateDto) {
    return this.coreService.updateEvent(id, body);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @Delete(':id')
  deleteEvent(@Param('id') id: string) {
    return this.coreService.deleteEvent(id);
  }
}

