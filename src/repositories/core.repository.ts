import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { CORE_PRISMA } from '../prisma/prisma.tokens';
import type {
  CourseStatus,
  CourseType,
  EventStatus,
  ParticipantType,
  Prisma,
  PrismaClient as CorePrismaClient,
  User as CoreUser,
  UserRole,
} from '../generated/core-client';
import { hashPassword } from '../modules/identity/password-hash';

type ListQuery = {
  page?: number | string;
  pageSize?: number | string;
  search?: string;
};

type UserListQuery = ListQuery & {
  role?: string;
  participantType?: string;
  state?: string;
  city?: string;
  isActive?: boolean | string;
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

  getMe(email?: string) {
    return this.runCore('getMe', async (prisma) => {
      const user = await (
      email
        ? prisma.user.findUnique({
            where: { email: email.trim().toLowerCase() },
          })
        : prisma.user.findFirst({
            orderBy: { updatedAt: 'desc' },
          })
      );

      return user ? this.serializeUser(user) : null;
    });
  }

  findUserByEmail(email: string): Promise<CoreUser | null> {
    const normalizedEmail = email.trim().toLowerCase();

    return this.runCore('findUserByEmail', (prisma) =>
      prisma.user.findUnique({
        where: { email: normalizedEmail },
      }),
    );
  }

  async listUsers(query: UserListQuery = {}) {
    const page = this.normalizePage(query.page);
    const pageSize = this.normalizePageSize(query.pageSize);
    const where = this.buildUserWhere(query);

    return this.runCore('listUsers', async (prisma) => {
      const [items, total] = await Promise.all([
        prisma.user.findMany({
          where,
          orderBy: { updatedAt: 'desc' },
          skip: (page - 1) * pageSize,
          take: pageSize,
        }),
        prisma.user.count({ where }),
      ]);

      return {
        items: items.map((item) => this.serializeUser(item)),
        meta: this.buildMeta(total, page, pageSize),
      };
    });
  }

  createUser(data: {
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

    return this.runCore('createUser', async (prisma) => {
      const created = await prisma.user.create({
        data: {
          email: normalizedEmail,
          name: data.name.trim(),
          passwordHash,
          isActive: data.isActive ?? true,
          role,
          fullName: this.normalizeText(data.fullName),
          phone: this.normalizeText(data.phone),
          cpf: this.normalizeCpf(data.cpf),
          birthDate: this.normalizeDate(data.birthDate),
          participantType: this.normalizeParticipantType(data.participantType),
          schoolOrUniversity: this.normalizeText(data.schoolOrUniversity),
          hectares: data.hectares ?? undefined,
          waterArea: data.waterArea ?? undefined,
          ponds: data.ponds ?? undefined,
          state: this.normalizeText(data.state),
          city: this.normalizeText(data.city),
          avatar: this.normalizeText(data.avatar),
          bio: this.normalizeText(data.bio),
          needsProfileCompletion: data.needsProfileCompletion ?? false,
        },
      });

      return this.serializeUser(created);
    });
  }

  async getUserById(id: string) {
    const user = await this.runCore('getUserById', (prisma) =>
      prisma.user.findUnique({ where: { id } }),
    );

    if (!user) {
      throw new NotFoundException('Usuario nao encontrado.');
    }

    return this.serializeUser(user);
  }

  updateUser(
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
      ...(rest.email
        ? { email: rest.email.trim().toLowerCase() }
        : {}),
      ...(rest.name ? { name: rest.name.trim() } : {}),
      ...(rest.role ? { role: this.normalizeUserRole(rest.role) } : {}),
      ...(rest.isActive !== undefined ? { isActive: rest.isActive } : {}),
      ...(rest.fullName !== undefined
        ? { fullName: this.normalizeText(rest.fullName) }
        : {}),
      ...(rest.phone !== undefined
        ? { phone: this.normalizeText(rest.phone) }
        : {}),
      ...(rest.cpf !== undefined ? { cpf: this.normalizeCpf(rest.cpf) } : {}),
      ...(rest.birthDate !== undefined
        ? { birthDate: this.normalizeDate(rest.birthDate) }
        : {}),
      ...(rest.participantType !== undefined
        ? {
            participantType: this.normalizeParticipantType(
              rest.participantType,
            ),
          }
        : {}),
      ...(rest.schoolOrUniversity !== undefined
        ? {
            schoolOrUniversity: this.normalizeText(rest.schoolOrUniversity),
          }
        : {}),
      ...(rest.hectares !== undefined ? { hectares: rest.hectares } : {}),
      ...(rest.waterArea !== undefined ? { waterArea: rest.waterArea } : {}),
      ...(rest.ponds !== undefined ? { ponds: rest.ponds } : {}),
      ...(rest.state !== undefined
        ? { state: this.normalizeText(rest.state) }
        : {}),
      ...(rest.city !== undefined ? { city: this.normalizeText(rest.city) } : {}),
      ...(rest.avatar !== undefined
        ? { avatar: this.normalizeText(rest.avatar) }
        : {}),
      ...(rest.bio !== undefined ? { bio: this.normalizeText(rest.bio) } : {}),
      ...(rest.needsProfileCompletion !== undefined
        ? {
            needsProfileCompletion: rest.needsProfileCompletion,
          }
        : {}),
      ...(password ? { passwordHash: hashPassword(password) } : {}),
    };

    return this.runCore('updateUser', async (prisma) => {
      const updated = await prisma.user.update({
        where: { id },
        data: normalizedData,
      });

      return this.serializeUser(updated);
    });
  }

  deleteUser(id: string) {
    return this.runCore('deleteUser', async (prisma) => {
      await prisma.user.delete({ where: { id } });
      return { id, deleted: true };
    });
  }

  async listCourses(query: CourseListQuery = {}) {
    const page = this.normalizePage(query.page);
    const pageSize = this.normalizePageSize(query.pageSize);
    const where = this.buildCourseWhere(query);

    return this.runCore('listCourses', async (prisma) => {
      const [items, total] = await Promise.all([
        prisma.course.findMany({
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
        prisma.course.count({ where }),
      ]);

      return {
        items,
        meta: this.buildMeta(total, page, pageSize),
      };
    });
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

    return this.runCore('createCourse', (prisma) =>
      prisma.course.create({
        data: {
          title: data.title.trim(),
          slug: data.slug.trim(),
          description: this.normalizeText(data.description),
          status: this.normalizeCourseStatus(data.status),
          type: this.normalizeCourseType(data.type),
          createdById,
          bannerUrl: this.normalizeText(data.bannerUrl),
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
  }

  async getCourseById(id: string) {
    const course = await this.runCore('getCourseById', (prisma) =>
      prisma.course.findUnique({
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

    if (!course) {
      throw new NotFoundException('Curso nao encontrado.');
    }

    return course;
  }

  updateCourse(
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
      ...(data.title ? { title: data.title.trim() } : {}),
      ...(data.slug ? { slug: data.slug.trim() } : {}),
      ...(data.description !== undefined
        ? { description: this.normalizeText(data.description) ?? undefined }
        : {}),
      ...(data.status
        ? { status: this.normalizeCourseStatus(data.status) }
        : {}),
      ...(data.bannerUrl !== undefined
        ? { bannerUrl: this.normalizeText(data.bannerUrl) }
        : {}),
      ...(data.type ? { type: this.normalizeCourseType(data.type) } : {}),
      ...(data.maxEnrollments !== undefined
        ? { maxEnrollments: data.maxEnrollments }
        : {}),
      ...(data.waitlistLimit !== undefined
        ? { waitlistLimit: data.waitlistLimit }
        : {}),
      ...(data.waitlistEnabled !== undefined
        ? { waitlistEnabled: data.waitlistEnabled }
        : {}),
      ...(data.regionRestrictionEnabled !== undefined
        ? {
            regionRestrictionEnabled: data.regionRestrictionEnabled,
          }
        : {}),
      ...(data.allowAllRegions !== undefined
        ? { allowAllRegions: data.allowAllRegions }
        : {}),
      ...(data.defaultRegionLimit !== undefined
        ? { defaultRegionLimit: data.defaultRegionLimit }
        : {}),
      ...(data.startDate !== undefined
        ? { startDate: this.normalizeDate(data.startDate) }
        : {}),
      ...(data.endDate !== undefined
        ? { endDate: this.normalizeDate(data.endDate) }
        : {}),
    };

    return this.runCore('updateCourse', (prisma) =>
      prisma.course.update({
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
  }

  deleteCourse(id: string) {
    return this.runCore('deleteCourse', (prisma) =>
      prisma.course.delete({ where: { id } }),
    );
  }

  async listEvents(query: EventListQuery = {}) {
    const page = this.normalizePage(query.page);
    const pageSize = this.normalizePageSize(query.pageSize);
    const where = this.buildEventWhere(query);

    return this.runCore('listEvents', async (prisma) => {
      const [items, total] = await Promise.all([
        prisma.event.findMany({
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
        prisma.event.count({ where }),
      ]);

      return {
        items,
        meta: this.buildMeta(total, page, pageSize),
      };
    });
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
    const slug = data.slug.trim();

    return this.runCore('createEvent', (prisma) =>
      prisma.event.create({
        data: {
          title: data.title.trim(),
          slug,
          linkId: this.normalizeText(data.linkId) ?? slug,
          description: this.normalizeText(data.description) ?? data.title.trim(),
          bannerUrl: this.normalizeText(data.bannerUrl),
          status: this.normalizeEventStatus(data.status),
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
  }

  async getEventById(id: string) {
    const event = await this.runCore('getEventById', (prisma) =>
      prisma.event.findUnique({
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

    if (!event) {
      throw new NotFoundException('Evento nao encontrado.');
    }

    return event;
  }

  updateEvent(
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
    const normalizedData: Prisma.EventUpdateInput = {};

    if (data.title) {
      normalizedData.title = data.title.trim();
    }

    if (data.slug) {
      normalizedData.slug = data.slug.trim();
    }

    if (data.description !== undefined) {
      normalizedData.description =
        this.normalizeText(data.description) ?? undefined;
    }

    if (data.status) {
      normalizedData.status = this.normalizeEventStatus(data.status);
    }

    if (data.maxRegistrations !== undefined) {
      normalizedData.maxRegistrations = data.maxRegistrations;
    }

    if (data.bannerUrl !== undefined) {
      normalizedData.bannerUrl = this.normalizeText(data.bannerUrl);
    }

    if (data.linkId !== undefined) {
      normalizedData.linkId = this.normalizeText(data.linkId) ?? undefined;
    }

    return this.runCore('updateEvent', (prisma) =>
      prisma.event.update({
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
  }

  deleteEvent(id: string) {
    return this.runCore('deleteEvent', (prisma) =>
      prisma.event.delete({ where: { id } }),
    );
  }

  async listAgents() {
    return this.runCore('listAgents', async (prisma) => {
      const items = await prisma.agent.findMany({
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          name: true,
          mode: true,
          status: true,
          channel: true,
          description: true,
          slug: true,
        },
      });

      return {
        items: items.map((agent) => ({
          id: agent.id,
          name: agent.name,
          mode: agent.mode,
          status: agent.status,
          domain:
            agent.channel === 'WHATSAPP'
              ? 'chat'
              : agent.channel === 'CRM'
                ? 'crm'
                : agent.channel === 'FORMS'
                  ? 'forms'
                  : 'core',
          queue:
            agent.channel === 'WHATSAPP'
              ? 'chat.evolution.webhook'
              : undefined,
          description: agent.description,
          slug: agent.slug,
        })),
        meta: {
          total: items.length,
        },
      };
    });
  }

  private async runCore<T>(
    action: string,
    operation: (prisma: CorePrismaClient) => Promise<T>,
  ): Promise<T> {
    const prisma = this.requireCore();

    try {
      return await operation(prisma);
    } catch (error) {
      throw this.mapCoreError(action, error);
    }
  }

  private requireCore() {
    if (!this.corePrisma) {
      throw new ServiceUnavailableException(
        'Banco core indisponivel ou nao configurado.',
      );
    }

    return this.corePrisma;
  }

  private mapCoreError(action: string, error: unknown) {
    if (
      error instanceof BadRequestException ||
      error instanceof ConflictException ||
      error instanceof NotFoundException ||
      error instanceof ServiceUnavailableException
    ) {
      return error;
    }

    const code =
      typeof error === 'object' && error && 'code' in error
        ? String((error as { code?: unknown }).code)
        : null;
    const message = error instanceof Error ? error.message : String(error);

    if (code === 'P2002') {
      return new ConflictException(this.getConflictMessage(message));
    }

    if (code === 'P2025') {
      return new NotFoundException(this.getNotFoundMessage(action));
    }

    if (this.isCoreUnavailableError(message)) {
      return new ServiceUnavailableException(
        'Banco core indisponivel no momento.',
      );
    }

    return new InternalServerErrorException(
      'Falha ao processar a operacao no core.',
    );
  }

  private getConflictMessage(message: string) {
    const normalized = message.toLowerCase();

    if (normalized.includes('email')) {
      return 'Ja existe um usuario com este e-mail.';
    }

    if (normalized.includes('cpf')) {
      return 'Ja existe um usuario com este CPF.';
    }

    if (normalized.includes('slug')) {
      return 'Ja existe um registro com este slug.';
    }

    if (normalized.includes('linkid')) {
      return 'Ja existe um evento com este link.';
    }

    return 'Registro duplicado para um campo unico.';
  }

  private getNotFoundMessage(action: string) {
    if (action.includes('User')) {
      return 'Usuario nao encontrado.';
    }

    if (action.includes('Course')) {
      return 'Curso nao encontrado.';
    }

    if (action.includes('Event')) {
      return 'Evento nao encontrado.';
    }

    return 'Registro nao encontrado.';
  }

  private isCoreUnavailableError(message: string) {
    const normalized = message.toLowerCase();

    return [
      "can't reach database server",
      'connection refused',
      'connection terminated',
      'connect timeout',
      'database server',
      'engine is not yet connected',
      'server has closed the connection',
      'timed out',
    ].some((fragment) => normalized.includes(fragment));
  }

  private normalizeUserRole(role?: string): UserRole {
    const normalized = (role || '').trim().toUpperCase();

    if (
      normalized === 'ADMIN' ||
      normalized === 'SUPER_ADMIN' ||
      normalized === 'USER'
    ) {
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

    if (
      normalized === 'ACTIVE' ||
      normalized === 'INACTIVE' ||
      normalized === 'CLOSED'
    ) {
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

    throw new BadRequestException('Tipo de participante invalido.');
  }

  private normalizeDate(value?: string | Date | null): Date | undefined | null {
    if (value === undefined) {
      return undefined;
    }

    if (value === null) {
      return null;
    }

    const parsed = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(parsed.getTime())) {
      throw new BadRequestException('Data invalida.');
    }

    return parsed;
  }

  private normalizeCpf(value?: string | null) {
    if (value === null) {
      return null;
    }

    const normalized = this.normalizeText(value)?.replace(/\D/g, '');
    return normalized ? normalized : undefined;
  }

  private normalizeText(value?: string | null) {
    if (value === null) {
      return null;
    }

    const trimmed = value?.trim();
    return trimmed ? trimmed : undefined;
  }

  private normalizePage(value?: number | string) {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 1;
  }

  private normalizePageSize(value?: number | string) {
    const parsed = Number(value);

    if (!Number.isFinite(parsed) || parsed < 1) {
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

  private buildUserWhere(query: UserListQuery): Prisma.UserWhereInput | undefined {
    const where: Prisma.UserWhereInput = {};

    if (query.role) {
      where.role = this.normalizeUserRole(query.role);
    }

    if (query.participantType) {
      where.participantType = this.normalizeParticipantType(
        query.participantType,
      );
    }

    if (typeof query.isActive === 'boolean') {
      where.isActive = query.isActive;
    } else if (typeof query.isActive === 'string') {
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

  private buildCourseWhere(
    query: CourseListQuery,
  ): Prisma.CourseWhereInput | undefined {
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

  private buildEventWhere(
    query: EventListQuery,
  ): Prisma.EventWhereInput | undefined {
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

  private async resolveCreatorId(explicitId?: string) {
    if (explicitId) {
      return explicitId;
    }

    const creator = await this.runCore('resolveCreatorId', (prisma) =>
      prisma.user.findFirst({
        where: {
          role: {
            in: ['SUPER_ADMIN', 'ADMIN'],
          },
        },
        orderBy: { updatedAt: 'asc' },
        select: { id: true },
      }),
    );

    if (!creator?.id) {
      throw new NotFoundException(
        'Nenhum usuario ADMIN ou SUPER_ADMIN encontrado para createdById.',
      );
    }

    return creator.id;
  }

  private serializeUser(user: CoreUser) {
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  }
}
