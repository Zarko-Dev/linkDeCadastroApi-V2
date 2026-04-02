import 'dotenv/config';
import { PrismaClient, type UserRole } from '../generated/core-client';
import { hashPassword } from '../modules/identity/password-hash';

async function main() {
  const prisma = new PrismaClient();
  const adminEmail =
    process.env.DEV_ADMIN_EMAIL?.trim().toLowerCase() ||
    'admin@linkdecadastro.com';
  const adminPassword = process.env.DEV_ADMIN_PASSWORD || 'admin123456';
  const adminName = process.env.DEV_ADMIN_NAME || 'Administrador V2';
  const adminRole = normalizeUserRole(process.env.DEV_ADMIN_ROLE);
  const adminPhone = process.env.DEV_ADMIN_PHONE || '5511999999999';
  const adminCpf =
    process.env.DEV_ADMIN_CPF ||
    (adminEmail === 'admin@linkdecadastro.com' ? '12345678901' : '12345678902');
  const isProduction = process.env.NODE_ENV === 'production';

  if (isProduction && adminPassword === 'admin123456') {
    throw new Error(
      'DEV_ADMIN_PASSWORD precisa ser definido com valor nao padrao para rodar seed em production.',
    );
  }

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      fullName: adminName,
      role: adminRole,
      passwordHash: hashPassword(adminPassword),
      isActive: true,
      phone: adminPhone,
      cpf: adminCpf,
      state: 'SP',
      city: 'Sao Paulo',
    },
    create: {
      email: adminEmail,
      name: adminName,
      fullName: adminName,
      role: adminRole,
      passwordHash: hashPassword(adminPassword),
      isActive: true,
      phone: adminPhone,
      cpf: adminCpf,
      state: 'SP',
      city: 'Sao Paulo',
    },
  });

  const course = await prisma.course.upsert({
    where: { slug: 'boas-praticas-cadastro' },
    update: {
      title: 'Boas praticas de cadastro',
      description: 'Fluxo inicial para inscricao e operacao de eventos.',
      status: 'ACTIVE',
      type: 'ONLINE',
      createdById: adminUser.id,
      bannerUrl: 'https://cdn.linkdecadastro.com/courses/boas-praticas-cadastro/banner.png',
      waitlistEnabled: true,
      regionRestrictionEnabled: true,
      allowAllRegions: false,
      defaultRegionLimit: 30,
    },
    create: {
      title: 'Boas praticas de cadastro',
      slug: 'boas-praticas-cadastro',
      description: 'Fluxo inicial para inscricao e operacao de eventos.',
      status: 'ACTIVE',
      type: 'ONLINE',
      createdById: adminUser.id,
      bannerUrl: 'https://cdn.linkdecadastro.com/courses/boas-praticas-cadastro/banner.png',
      waitlistEnabled: true,
      regionRestrictionEnabled: true,
      allowAllRegions: false,
      defaultRegionLimit: 30,
    },
  });

  await prisma.lesson.upsert({
    where: {
      courseId_order: {
        courseId: course.id,
        order: 1,
      },
    },
    update: {
      title: 'Introducao ao cadastro',
      description: 'Primeiro passo do fluxo principal.',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    },
    create: {
      courseId: course.id,
      order: 1,
      title: 'Introducao ao cadastro',
      description: 'Primeiro passo do fluxo principal.',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    },
  });

  await prisma.courseRegionQuota.upsert({
    where: {
      courseId_state_city: {
        courseId: course.id,
        state: 'SP',
        city: 'Sao Paulo',
      },
    },
    update: {
      limit: 30,
      waitlistLimit: 5,
    },
    create: {
      courseId: course.id,
      state: 'SP',
      city: 'Sao Paulo',
      limit: 30,
      waitlistLimit: 5,
    },
  });

  const event = await prisma.event.upsert({
    where: { slug: 'encontro-regional-produtores' },
    update: {
      title: 'Encontro regional de produtores',
      description: 'Evento de demonstracao da nova V2.',
      status: 'ACTIVE',
      linkId: 'encontro-regional-produtores',
      createdById: adminUser.id,
      maxRegistrations: 200,
      bannerUrl: 'https://cdn.linkdecadastro.com/events/encontro-regional-produtores/banner.png',
    },
    create: {
      title: 'Encontro regional de produtores',
      slug: 'encontro-regional-produtores',
      linkId: 'encontro-regional-produtores',
      description: 'Evento de demonstracao da nova V2.',
      status: 'ACTIVE',
      createdById: adminUser.id,
      maxRegistrations: 200,
      bannerUrl: 'https://cdn.linkdecadastro.com/events/encontro-regional-produtores/banner.png',
    },
  });

  const municipalityLimit = await prisma.municipalityLimit.upsert({
    where: {
      eventId_municipality_state: {
        eventId: event.id,
        municipality: 'Sao Paulo',
        state: 'SP',
      },
    },
    update: {
      defaultLimit: 20,
    },
    create: {
      eventId: event.id,
      municipality: 'Sao Paulo',
      state: 'SP',
      defaultLimit: 20,
    },
  });

  const municipalityClass = await prisma.municipalityClass.upsert({
    where: {
      municipalityLimitId_classNumber: {
        municipalityLimitId: municipalityLimit.id,
        classNumber: 1,
      },
    },
    update: {
      limit: 20,
      status: 'ACTIVE',
    },
    create: {
      municipalityLimitId: municipalityLimit.id,
      classNumber: 1,
      limit: 20,
      status: 'ACTIVE',
    },
  });

  await prisma.registration.upsert({
    where: {
      eventId_cpf: {
        eventId: event.id,
        cpf: '12345678901',
      },
    },
    update: {
      status: 'CONFIRMED',
      municipalityId: municipalityLimit.id,
      municipalityClassId: municipalityClass.id,
    },
    create: {
      eventId: event.id,
      userId: adminUser.id,
      municipalityId: municipalityLimit.id,
      municipalityClassId: municipalityClass.id,
      batchNumber: 1,
      name: 'Joao Silva',
      cpf: '12345678901',
      phone: '5511999999999',
      email: 'joao@example.com',
      cep: '01001000',
      locality: 'Centro',
      city: 'Sao Paulo',
      state: 'SP',
      participantType: 'PRODUTOR',
      otherType: null,
      pondCount: 2,
      waterArea: 12.5,
      status: 'CONFIRMED',
    },
  });

  await prisma.crmContactPipeline.upsert({
    where: {
      ownerUserId_contactKey: {
        ownerUserId: adminUser.id,
        contactKey: adminUser.email,
      },
    },
    update: {
      contactType: 'USER',
      contactUserId: adminUser.id,
      phone: adminUser.phone,
      email: adminUser.email,
      stage: 'CONTATO_INICIAL',
    },
    create: {
      ownerUserId: adminUser.id,
      contactType: 'USER',
      contactUserId: adminUser.id,
      contactKey: adminUser.email,
      phone: adminUser.phone,
      email: adminUser.email,
      stage: 'CONTATO_INICIAL',
    },
  });

  await prisma.$disconnect();
  console.log('Core seed concluido.');
}

main().catch(async (error) => {
  console.error(error);
  process.exitCode = 1;
});

function normalizeUserRole(role?: string): UserRole {
  const normalized = (role || '').trim().toUpperCase();

  if (
    normalized === 'SUPER_ADMIN' ||
    normalized === 'ADMIN' ||
    normalized === 'USER'
  ) {
    return normalized as UserRole;
  }

  return 'SUPER_ADMIN';
}
