import type { PaginationQueryDto } from './common.dto';

export type CourseListQueryDto = PaginationQueryDto & {
  status?: string;
  type?: string;
  createdById?: string;
};

export type CourseCreateDto = {
  title: string;
  slug: string;
  description?: string;
  status?: string;
  bannerUrl?: string;
  type?: string;
  maxEnrollments?: number | null;
  waitlistLimit?: number;
  waitlistEnabled?: boolean;
  regionRestrictionEnabled?: boolean;
  allowAllRegions?: boolean;
  defaultRegionLimit?: number | null;
  startDate?: string | Date | null;
  endDate?: string | Date | null;
  createdById?: string;
};

export type CourseUpdateDto = Partial<CourseCreateDto>;
