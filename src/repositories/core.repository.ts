import { Inject, Injectable } from '@nestjs/common';
import { CORE_PRISMA } from '../prisma/prisma.tokens';
import type {
  CourseStatus,
  CourseType,
  EventStatus,
  Prisma,
  PrismaClient as CorePrismaClient,
  User as CoreUser,
  ParticipantType,
  UserRole,
} from '../generated/core-client';
import { hashPassword } from '../modules/identity/password-hash';
import { mockCourses, mockEvents, mockUser } from '../modules/shared/v2-data';

type ListQuery = {
  page?: string;
  pageSize?: string;
  search?: string;
};

type UserListQuery = ListQuery & {
  role?: string;
  participantType?: string;
  state?: string;
  city?: string;
  isActive?: string;
};

type CourseListQuery = ListQuery & {
  status?: string;
  type?: string;
  createdById?: string;
};

type EventListQuery = ListQuery & {
  status?: string;
  createdById?: string;
};

@Injectable()
export class CoreRepository {
  constructor(
    @Inject(CORE_PRISMA) private readonly corePrisma: CorePrismaClient | null,
  ) {}

  isReady() {
    return Boolean(this.corePrisma);
  }

  async getMe(email?: string) {
    const user = await this.runCore('getMe', () =>
      email
        ? this.corePrisma!.user.findUnique({
            where: { email: email.trim().toLowerCase() },
          })
        : this.corePrisma!.user.findFirst({
            orderBy: { updatedAt: 'desc' },
          }),
    );

    if (user) return user;

    return {
      ...mockUser,
      phone: '5511999999999',
      state: 'SP',
      city: 'Sao Paulo',
    };
  }

  async findUserByEmail(email: string): Promise<CoreUser | null> {
    const normalizedEmail = email.trim().toLowerCase();

    return this.runCore('findUserByEmail', () =>
      this.corePrisma!.user.findUnique({
        where: { email: normalizedEmail },
      }),
    );
  }

  async listUsers(query: UserListQuery = {}) {
    const page = this.normalizePage(query.page);
    const pageSize = this.normalizePageSize(query.pageSize);
    const where = this.buildUserWhere(query);

    const result = await this.runCore('listUsers', () =>
      Promise.all([
        this.corePrisma!.user.findMany({
          where,
          orderBy: { updatedAt: 'desc' },
          skip: (page - 1) * pageSize,
          take: pageSize,
        }),
        this.corePrisma!.user.count({ where }),
      ]).then(([items, total]) => ({
        items,
        meta: this.buildMeta(total, page, pageSize),
      })),
    );

    if (result) return result;

    const items = this.filterMockUsers(query);
    return {
      items: this.paginateArray(items, page, pageSize),
      meta: this.buildMeta(items.length, page, pageSize),
    };
  }

  async createUser(data: {
    email: string;
    name: string;
    role?: string;
    password?: string;
    isActive?: boolean;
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
  }) {
    const normalizedEmail = data.email.trim().toLowerCase();
    const passwordHash = hashPassword(
      data.password || process.env.DEV_NEW_USER_PASSWORD || 'ChangeMe123!',
    );
    const role = this.normalizeUserRole(data.role);

    const created = await this.runCore('createUser', () =>
      this.corePrisma!.user.create({
        data: {
          email: normalizedEmail,
          name: data.name,
          passwordHash,
          isActive: data.isActive ?? true,
          role,
          fullName: data.fullName,
          phone: data.phone,
          cpf: this.normalizeCpf(data.cpf),
          birthDate: this.normalizeDate(data.birthDate),
          participantType: this.normalizeParticipantType(data.participantType),
          schoolOrUniversity: data.schoolOrUniversity,
          hectares: data.hectares ?? undefined,
          waterArea: data.waterArea ?? undefined,
          ponds: data.ponds ?? undefined,
          state: data.state,
          city: data.city,
          avatar: data.avatar,
          bio: data.bio,
          needsProfileCompletion: data.needsProfileCompletion ?? false,
        },
      }),
    );

    if (created) return created;

    return {
      ...mockUser,
      ...data,
      email: normalizedEmail,
      id: `user_${Date.now()}`,
      passwordHash,
      isActive: data.isActive ?? true,
      role,
      fullName: data.fullName,
      phone: data.phone,
      cpf: this.normalizeCpf(data.cpf),
      birthDate: this.normalizeDate(data.birthDate),
      participantType: this.normalizeParticipantType(data.participantType),
      schoolOrUniversity: data.schoolOrUniversity,
      hectares: data.hectares ?? undefined,
      waterArea: data.waterArea ?? undefined,
      ponds: data.ponds ?? undefined,
      state: data.state,
      city: data.city,
      avatar: data.avatar,
      bio: data.bio,
      needsProfileCompletion: data.needsProfileCompletion ?? false,
    };
  }

  async getUserById(id: string) {
    const user = await this.runCore('getUserById', () =>
      this.corePrisma!.user.findUnique({ where: { id } }),
    );

    if (user) return user;

    return { ...mockUser, id };
  }

  async updateUser(
    id: string,
    data: {
      email?: string;
      name?: string;
      role?: string;
      password?: string;
      isActive?: boolean;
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
    },
  ) {
    const { password, ...rest } = data;
    const normalizedData: Prisma.UserUpdateInput = {
      ...rest,
      email: rest.email?.trim().toLowerCase(),
      role: rest.role ? this.normalizeUserRole(rest.role) : undefined,
      cpf: rest.cpf ? this.normalizeCpf(rest.cpf) : undefined,
      birthDate: this.normalizeDate(rest.birthDate),
      participantType: rest.participantType
        ? this.normalizeParticipantType(rest.participantType)
        : undefined,
      ...(password
        ? {
            passwordHash: hashPassword(password),
          }
        : {}),
    };

    const updated = await this.runCore('updateUser', () =>
      this.corePrisma!.user.update({
        where: { id },
        data: normalizedData,
      }),
    );

    if (updated) return updated;

    return { ...mockUser, id, ...normalizedData };
  }

  async deleteUser(id: string) {
    const deleted = await this.runCore('deleteUser', () =>
      this.corePrisma!.user.delete({ where: { id } }),
    );

    if (deleted) return deleted;

    return { id, deleted: true };
  }

  async listCourses(query: CourseListQuery = {}) {
    const page = this.normalizePage(query.page);
    const pageSize = this.normalizePageSize(query.pageSize);
    const where = this.buildCourseWhere(query);

    const result = await this.runCore('listCourses', () =>
      Promise.all([
        this.corePrisma!.course.findMany({
          where,
          orderBy: { updatedAt: 'desc' },
          include: {
            creator: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true,
              },
            },
          },
          skip: (page - 1) * pageSize,
          take: pageSize,
        }),
        this.corePrisma!.course.count({ where }),
      ]).then(([items, total]) => ({ items, meta: this.buildMeta(total, page, pageSize) })),
    );

    if (result) return result;

    const items = this.filterMockCourses(query);
    return {
      items: this.paginateArray(items, page, pageSize),
      meta: this.buildMeta(items.length, page, pageSize),
    };
  }

  async createCourse(data: {
    title: string;
    slug: string;
    description?: string;
    status?: string;
    createdById?: string;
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
  }) {
    const createdById = await this.resolveCreatorId(data.createdById);
    const status = this.normalizeCourseStatus(data.status);
    const type = this.normalizeCourseType(data.type);

    const created = await this.runCore('createCourse', () =>
      this.corePrisma!.course.create({
        data: {
          title: data.title,
          slug: data.slug,
          description: data.description,
          status,
          type,
          createdById,
          bannerUrl: data.bannerUrl,
          maxEnrollments: data.maxEnrollments ?? undefined,
          waitlistLimit: data.waitlistLimit ?? undefined,
          waitlistEnabled: data.waitlistEnabled,
          regionRestrictionEnabled: data.regionRestrictionEnabled,
          allowAllRegions: data.allowAllRegions,
          defaultRegionLimit: data.defaultRegionLimit ?? undefined,
          startDate: this.normalizeDate(data.startDate),
          endDate: this.normalizeDate(data.endDate),
        },
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    );

    if (created) return created;

    return {
      id: `course_${Date.now()}`,
      ...data,
      status,
      type,
      createdById,
      bannerUrl: data.bannerUrl,
      maxEnrollments: data.maxEnrollments ?? undefined,
      waitlistLimit: data.waitlistLimit ?? undefined,
      waitlistEnabled: data.waitlistEnabled,
      regionRestrictionEnabled: data.regionRestrictionEnabled,
      allowAllRegions: data.allowAllRegions,
      defaultRegionLimit: data.defaultRegionLimit ?? undefined,
      startDate: this.normalizeDate(data.startDate),
      endDate: this.normalizeDate(data.endDate),
    };
  }

  async getCourseById(id: string) {
    const course = await this.runCore('getCourseById', () =>
      this.corePrisma!.course.findUnique({
        where: { id },
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    );

    if (course) return course;

    return { ...mockCourses[0], id };
  }

  async updateCourse(
    id: string,
    data: {
      title?: string;
      slug?: string;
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
    },
  ) {
    const normalizedData: Prisma.CourseUpdateInput = {
      ...data,
      status: data.status ? this.normalizeCourseStatus(data.status) : undefined,
      type: data.type ? this.normalizeCourseType(data.type) : undefined,
      bannerUrl: data.bannerUrl,
      maxEnrollments: data.maxEnrollments ?? undefined,
      waitlistLimit: data.waitlistLimit,
      waitlistEnabled: data.waitlistEnabled,
      regionRestrictionEnabled: data.regionRestrictionEnabled,
      allowAllRegions: data.allowAllRegions,
      defaultRegionLimit: data.defaultRegionLimit ?? undefined,
      startDate: this.normalizeDate(data.startDate),
      endDate: this.normalizeDate(data.endDate),
    };

    const updated = await this.runCore('updateCourse', () =>
      this.corePrisma!.course.update({
        where: { id },
        data: normalizedData,
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    );

    if (updated) return updated;

    return {
      ...mockCourses[0],
      id,
      ...data,
      status: data.status ? this.normalizeCourseStatus(data.status) : mockCourses[0].status,
    };
  }

  async deleteCourse(id: string) {
    const deleted = await this.runCore('deleteCourse', () =>
      this.corePrisma!.course.delete({ where: { id } }),
    );

    if (deleted) return deleted;

    return { id, deleted: true };
  }

  async listEvents(query: EventListQuery = {}) {
    const page = this.normalizePage(query.page);
    const pageSize = this.normalizePageSize(query.pageSize);
    const where = this.buildEventWhere(query);

    const result = await this.runCore('listEvents', () =>
      Promise.all([
        this.corePrisma!.event.findMany({
          where,
          orderBy: { updatedAt: 'desc' },
          include: {
            creator: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true,
              },
            },
          },
          skip: (page - 1) * pageSize,
          take: pageSize,
        }),
        this.corePrisma!.event.count({ where }),
      ]).then(([items, total]) => ({ items, meta: this.buildMeta(total, page, pageSize) })),
    );

    if (result) return result;

    const items = this.filterMockEvents(query);
    return {
      items: this.paginateArray(items, page, pageSize),
      meta: this.buildMeta(items.length, page, pageSize),
    };
  }

  async createEvent(data: {
    title: string;
    slug: string;
    description?: string;
    status?: string;
    maxRegistrations?: number | null;
    createdById?: string;
    bannerUrl?: string;
    linkId?: string;
  }) {
    const createdById = await this.resolveCreatorId(data.createdById);
    const status = this.normalizeEventStatus(data.status);
    const description = data.description || data.title;
    const linkId = (data.linkId || data.slug).trim();

    const created = await this.runCore('createEvent', () =>
      this.corePrisma!.event.create({
        data: {
          title: data.title,
          slug: data.slug,
          linkId,
          description,
          bannerUrl: data.bannerUrl,
          status,
          maxRegistrations: data.maxRegistrations ?? null,
          createdById,
        },
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    );

    if (created) return created;

    return {
      id: `event_${Date.now()}`,
      ...data,
      linkId,
      description,
      bannerUrl: data.bannerUrl,
      status,
      createdById,
    };
  }

  async getEventById(id: string) {
    const event = await this.runCore('getEventById', () =>
      this.corePrisma!.event.findUnique({
        where: { id },
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    );

    if (event) return event;

    return { ...mockEvents[0], id };
  }

  async updateEvent(
    id: string,
    data: {
      title?: string;
      slug?: string;
      description?: string;
      status?: string;
      maxRegistrations?: number | null;
      bannerUrl?: string;
      linkId?: string;
    },
  ) {
    const linkId = data.linkId || data.slug;
    const normalizedData: Prisma.EventUpdateInput = {
      ...data,
      status: data.status ? this.normalizeEventStatus(data.status) : undefined,
      linkId,
      bannerUrl: data.bannerUrl,
    };

    const updated = await this.runCore('updateEvent', () =>
      this.corePrisma!.event.update({
        where: { id },
        data: normalizedData,
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
    );

    if (updated) return updated;

    return {
      ...mockEvents[0],
      id,
      ...data,
      status: data.status ? this.normalizeEventStatus(data.status) : mockEvents[0].status,
    };
  }

  async deleteEvent(id: string) {
    const deleted = await this.runCore('deleteEvent', () =>
      this.corePrisma!.event.delete({ where: { id } }),
    );

    if (deleted) return deleted;

    return { id, deleted: true };
  }

  private async runCore<T>(
    action: string,
    operation: () => Promise<T>,
  ): Promise<T | null> {
    if (!this.corePrisma) {
      return null;
    }

    try {
      return await operation();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[CoreRepository] Falling back for ${action}: ${message}`);
      return null;
    }
  }

  private normalizeUserRole(role?: string): UserRole {
    const normalized = (role || '').trim().toUpperCase();

    if (normalized === 'ADMIN' || normalized === 'SUPER_ADMIN' || normalized === 'USER') {
      return normalized as UserRole;
    }

    return 'USER';
  }

  private normalizeCourseType(type?: string): CourseType {
    const normalized = (type || '').trim().toUpperCase();

    if (normalized === 'PRESENCIAL' || normalized === 'ONLINE') {
      return normalized as CourseType;
    }

    return 'ONLINE';
  }

  private normalizeCourseStatus(status?: string): CourseStatus {
    const normalized = (status || '').trim().toUpperCase();

    if (
      normalized === 'ACTIVE' ||
      normalized === 'INACTIVE' ||
      normalized === 'ARCHIVED' ||
      normalized === 'DRAFT'
    ) {
      return normalized as CourseStatus;
    }

    if (normalized === 'PUBLISHED') {
      return 'ACTIVE';
    }

    return 'DRAFT';
  }

  private normalizeEventStatus(status?: string): EventStatus {
    const normalized = (status || '').trim().toUpperCase();

    if (normalized === 'ACTIVE' || normalized === 'INACTIVE' || normalized === 'CLOSED') {
      return normalized as EventStatus;
    }

    if (normalized === 'PUBLISHED') {
      return 'ACTIVE';
    }

    return 'ACTIVE';
  }

  private normalizeParticipantType(type?: string): ParticipantType | undefined {
    if (!type) {
      return undefined;
    }

    const normalized = type.trim().toUpperCase();

    if (
      normalized === 'ESTUDANTE' ||
      normalized === 'PROFESSOR' ||
      normalized === 'PESQUISADOR' ||
      normalized === 'PRODUTOR'
    ) {
      return normalized as ParticipantType;
    }

    return undefined;
  }

  private normalizeDate(value?: string | Date | null): Date | undefined | null {
    if (value === undefined) {
      return undefined;
    }

    if (value === null) {
      return null;
    }

    return value instanceof Date ? value : new Date(value);
  }

  private normalizeCpf(value?: string | null) {
    const normalized = value?.trim();
    return normalized ? normalized : undefined;
  }

  private normalizePage(value?: string) {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 1;
  }

  private normalizePageSize(value?: string) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || !parsed || parsed < 1) {
      return 20;
    }

    return Math.min(Math.floor(parsed), 100);
  }

  private buildMeta(total: number, page: number, pageSize: number) {
    const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize);
    return {
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  private paginateArray<T>(items: T[], page: number, pageSize: number) {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }

  private buildUserWhere(query: UserListQuery): Prisma.UserWhereInput | undefined {
    const where: Prisma.UserWhereInput = {};

    if (query.role) {
      where.role = this.normalizeUserRole(query.role);
    }

    if (query.participantType) {
      const participantType = this.normalizeParticipantType(query.participantType);
      if (participantType) {
        where.participantType = participantType;
      }
    }

    if (typeof query.isActive === 'string') {
      const normalized = query.isActive.trim().toLowerCase();
      if (normalized === 'true' || normalized === '1') {
        where.isActive = true;
      } else if (normalized === 'false' || normalized === '0') {
        where.isActive = false;
      }
    }

    if (query.state) {
      where.state = { equals: query.state.trim(), mode: 'insensitive' };
    }

    if (query.city) {
      where.city = { equals: query.city.trim(), mode: 'insensitive' };
    }

    if (query.search) {
      const search = query.search.trim();
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { fullName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { cpf: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } },
        { state: { contains: search, mode: 'insensitive' } },
      ];
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }

  private buildCourseWhere(query: CourseListQuery): Prisma.CourseWhereInput | undefined {
    const where: Prisma.CourseWhereInput = {};

    if (query.status) {
      where.status = this.normalizeCourseStatus(query.status);
    }

    if (query.type) {
      where.type = this.normalizeCourseType(query.type);
    }

    if (query.createdById) {
      where.createdById = query.createdById;
    }

    if (query.search) {
      const search = query.search.trim();
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { slug: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }

  private buildEventWhere(query: EventListQuery): Prisma.EventWhereInput | undefined {
    const where: Prisma.EventWhereInput = {};

    if (query.status) {
      where.status = this.normalizeEventStatus(query.status);
    }

    if (query.createdById) {
      where.createdById = query.createdById;
    }

    if (query.search) {
      const search = query.search.trim();
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { slug: { contains: search, mode: 'insensitive' } },
        { linkId: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }

  private filterMockUsers(query: UserListQuery) {
    return [mockUser].filter((item) => {
      if (query.role && item.role !== this.normalizeUserRole(query.role)) {
        return false;
      }
      if (query.search) {
        const search = query.search.trim().toLowerCase();
        const haystack = [item.name, item.email, item.role]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    });
  }

  private filterMockCourses(query: CourseListQuery) {
    return mockCourses.filter((item) => {
      if (query.status && item.status !== this.normalizeCourseStatus(query.status)) {
        return false;
      }
      if (query.type && (!('type' in item) || item.type !== this.normalizeCourseType(query.type))) {
        return false;
      }
      if (query.search) {
        const search = query.search.trim().toLowerCase();
        const haystack = [item.title, item.slug, item.description]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    });
  }

  private filterMockEvents(query: EventListQuery) {
    return mockEvents.filter((item) => {
      if (query.status && item.status !== this.normalizeEventStatus(query.status)) {
        return false;
      }
      if (query.search) {
        const search = query.search.trim().toLowerCase();
        const haystack = [item.title, item.slug, item.linkId, item.description]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    });
  }

  private async resolveCreatorId(explicitId?: string) {
    if (explicitId) {
      return explicitId;
    }

    if (!this.corePrisma) {
      return mockUser.id;
    }

    const creator = await this.runCore('resolveCreatorId', () =>
      this.corePrisma!.user.findFirst({
        where: {
          role: {
            in: ['SUPER_ADMIN', 'ADMIN'],
          },
        },
        orderBy: { updatedAt: 'asc' },
        select: { id: true },
      }),
    );

    if (creator?.id) {
      return creator.id;
    }

    throw new Error('Nenhum usuario ADMIN/SUPER_ADMIN encontrado para createdById.');
  }
}
