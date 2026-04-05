import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { PaginationQueryDto } from './common.dto';

function trimString(value: unknown) {
  return typeof value === 'string' ? value.trim() : value;
}

function emptyStringToUndefined(value: unknown) {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();
  return trimmed === '' ? undefined : trimmed;
}

function emptyStringToNull(value: unknown) {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();
  return trimmed === '' ? null : trimmed;
}

function normalizeUppercase(value: unknown) {
  return typeof value === 'string' ? value.trim().toUpperCase() : value;
}

function toOptionalBoolean(value: unknown) {
  if (value === '' || value === null || value === undefined) {
    return undefined;
  }

  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (['true', '1', 'yes', 'sim'].includes(normalized)) {
      return true;
    }
    if (['false', '0', 'no', 'nao'].includes(normalized)) {
      return false;
    }
  }

  return value;
}

function toOptionalNumber(value: unknown) {
  if (value === '' || value === null || value === undefined) {
    return undefined;
  }

  return Number(value);
}

export class CourseListQueryDto extends PaginationQueryDto {
  @IsOptional()
  @Transform(({ value }) => normalizeUppercase(value))
  status?: string;

  @IsOptional()
  @Transform(({ value }) => normalizeUppercase(value))
  type?: string;

  @IsOptional()
  @Transform(({ value }) => emptyStringToUndefined(value))
  @IsString()
  createdById?: string;
}

export class CourseCreateDto {
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  title!: string;

  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  slug!: string;

  @IsOptional()
  @Transform(({ value }) => emptyStringToUndefined(value))
  @IsString()
  @MaxLength(5000)
  description?: string;

  @IsOptional()
  @Transform(({ value }) => normalizeUppercase(value))
  status?: string;

  @IsOptional()
  @Transform(({ value }) => emptyStringToUndefined(value))
  createdById?: string;

  @IsOptional()
  @Transform(({ value }) => emptyStringToUndefined(value))
  @IsUrl({ require_tld: false })
  bannerUrl?: string;

  @IsOptional()
  @Transform(({ value }) => normalizeUppercase(value))
  type?: string;

  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxEnrollments?: number | null;

  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @Type(() => Number)
  @IsInt()
  @Min(0)
  waitlistLimit?: number;

  @IsOptional()
  @Transform(({ value }) => toOptionalBoolean(value))
  @IsBoolean()
  waitlistEnabled?: boolean;

  @IsOptional()
  @Transform(({ value }) => toOptionalBoolean(value))
  @IsBoolean()
  regionRestrictionEnabled?: boolean;

  @IsOptional()
  @Transform(({ value }) => toOptionalBoolean(value))
  @IsBoolean()
  allowAllRegions?: boolean;

  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @Type(() => Number)
  @IsInt()
  @Min(0)
  defaultRegionLimit?: number | null;

  @IsOptional()
  @Transform(({ value }) => emptyStringToNull(value))
  @IsDateString()
  startDate?: string | null;

  @IsOptional()
  @Transform(({ value }) => emptyStringToNull(value))
  @IsDateString()
  endDate?: string | null;
}

export class CourseUpdateDto {
  @IsOptional()
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  title?: string;

  @IsOptional()
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  slug?: string;

  @IsOptional()
  @Transform(({ value }) => emptyStringToUndefined(value))
  @IsString()
  @MaxLength(5000)
  description?: string;

  @IsOptional()
  @Transform(({ value }) => normalizeUppercase(value))
  status?: string;

  @IsOptional()
  @Transform(({ value }) => emptyStringToUndefined(value))
  @IsUrl({ require_tld: false })
  bannerUrl?: string;

  @IsOptional()
  @Transform(({ value }) => normalizeUppercase(value))
  type?: string;

  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxEnrollments?: number | null;

  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @Type(() => Number)
  @IsInt()
  @Min(0)
  waitlistLimit?: number;

  @IsOptional()
  @Transform(({ value }) => toOptionalBoolean(value))
  @IsBoolean()
  waitlistEnabled?: boolean;

  @IsOptional()
  @Transform(({ value }) => toOptionalBoolean(value))
  @IsBoolean()
  regionRestrictionEnabled?: boolean;

  @IsOptional()
  @Transform(({ value }) => toOptionalBoolean(value))
  @IsBoolean()
  allowAllRegions?: boolean;

  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @Type(() => Number)
  @IsInt()
  @Min(0)
  defaultRegionLimit?: number | null;

  @IsOptional()
  @Transform(({ value }) => emptyStringToNull(value))
  @IsDateString()
  startDate?: string | null;

  @IsOptional()
  @Transform(({ value }) => emptyStringToNull(value))
  @IsDateString()
  endDate?: string | null;
}
