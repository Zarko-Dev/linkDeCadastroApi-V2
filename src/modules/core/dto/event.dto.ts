import type { PaginationQueryDto } from './common.dto';

export type EventListQueryDto = PaginationQueryDto & {
  status?: string;
  createdById?: string;
};

export type EventCreateDto = {
  title: string;
  slug: string;
  description?: string;
  status?: string;
  maxRegistrations?: number | null;
  bannerUrl?: string;
  linkId?: string;
  createdById?: string;
};

export type EventUpdateDto = Partial<EventCreateDto>;
