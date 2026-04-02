import type { PaginationQueryDto } from './common.dto';

export type UserListQueryDto = PaginationQueryDto & {
  role?: string;
  participantType?: string;
  state?: string;
  city?: string;
  isActive?: string;
};

export type UserCreateDto = {
  email: string;
  name: string;
  role?: string;
  password?: string;
  fullName?: string;
  phone?: string;
  cpf?: string;
  birthDate?: string | Date | null;
  participantType?: string;
  schoolOrUniversity?: string;
  hectares?: number | null;
  waterArea?: number | null;
  ponds?: number | null;
  state?: string;
  city?: string;
  avatar?: string;
  bio?: string;
  needsProfileCompletion?: boolean;
  isActive?: boolean;
};

export type UserUpdateDto = Partial<UserCreateDto>;
