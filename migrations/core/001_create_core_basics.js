/**
 * @param {import('knex').Knex} knex
 */
exports.up = async function up(knex) {
  await knex.raw('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');

  await knex.schema
    .createTable('users', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('email').notNullable().unique();
      table.string('passwordHash');
      table.string('name').notNullable();
      table.string('fullName');
      table.string('phone');
      table.string('cpf').unique();
      table.timestamp('birthDate', { useTz: true });
      table
        .enu(
          'participantType',
          ['ESTUDANTE', 'PROFESSOR', 'PESQUISADOR', 'PRODUTOR'],
          {
            useNative: true,
            enumName: 'participant_type',
          },
        )
        .nullable();
      table.string('schoolOrUniversity');
      table.float('hectares');
      table.float('waterArea');
      table.integer('ponds');
      table.string('state');
      table.string('city');
      table
        .enu('role', ['SUPER_ADMIN', 'ADMIN', 'USER'], {
          useNative: true,
          enumName: 'user_role',
        })
        .notNullable()
        .defaultTo('USER');
      table.string('avatar');
      table.text('bio');
      table.boolean('needsProfileCompletion').notNullable().defaultTo(false);
      table.boolean('isActive').notNullable().defaultTo(true);
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.index(['role']);
      table.index(['state', 'city']);
      table.index(['participantType']);
    })
    .createTable('events', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('title').notNullable();
      table.text('description').notNullable();
      table.string('bannerUrl');
      table.string('linkId').notNullable().unique();
      table.string('slug').unique();
      table
        .enu('status', ['ACTIVE', 'INACTIVE', 'CLOSED'], {
          useNative: true,
          enumName: 'event_status',
        })
        .notNullable()
        .defaultTo('ACTIVE');
      table.integer('maxRegistrations');
      table.uuid('createdById').notNullable();
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('createdById').references('users.id').onDelete('RESTRICT');
      table.index(['createdById', 'status']);
      table.index(['status', 'createdAt']);
    })
    .createTable('municipality_limits', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('eventId').notNullable();
      table.string('municipality').notNullable();
      table.string('state').notNullable();
      table.integer('defaultLimit').notNullable().defaultTo(20);
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('eventId').references('events.id').onDelete('CASCADE');
      table.unique(['eventId', 'municipality', 'state']);
      table.index(['state', 'municipality']);
    })
    .createTable('municipality_classes', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('municipalityLimitId').notNullable();
      table.integer('classNumber').notNullable();
      table.integer('limit').notNullable();
      table.integer('currentCount').notNullable().defaultTo(0);
      table
        .enu('status', ['ACTIVE', 'CLOSED'], {
          useNative: true,
          enumName: 'municipality_class_status',
        })
        .notNullable()
        .defaultTo('ACTIVE');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.timestamp('closedAt', { useTz: true });
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .foreign('municipalityLimitId')
        .references('municipality_limits.id')
        .onDelete('CASCADE');
      table.unique(['municipalityLimitId', 'classNumber']);
      table.index(['status', 'createdAt']);
    })
    .createTable('courses', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('title').notNullable();
      table.text('description');
      table.string('bannerUrl');
      table
        .enu('status', ['DRAFT', 'ACTIVE', 'INACTIVE', 'ARCHIVED'], {
          useNative: true,
          enumName: 'course_status',
        })
        .notNullable()
        .defaultTo('DRAFT');
      table
        .enu('type', ['PRESENCIAL', 'ONLINE'], {
          useNative: true,
          enumName: 'course_type',
        })
        .notNullable()
        .defaultTo('ONLINE');
      table.integer('maxEnrollments');
      table.integer('waitlistLimit').notNullable().defaultTo(0);
      table.boolean('waitlistEnabled').notNullable().defaultTo(false);
      table.boolean('regionRestrictionEnabled').notNullable().defaultTo(false);
      table.boolean('allowAllRegions').notNullable().defaultTo(true);
      table.integer('defaultRegionLimit');
      table.timestamp('startDate', { useTz: true });
      table.timestamp('endDate', { useTz: true });
      table.string('slug').unique();
      table.uuid('createdById').notNullable();
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('createdById').references('users.id').onDelete('RESTRICT');
      table.index(['createdById', 'status']);
      table.index(['status', 'startDate', 'endDate']);
    })
    .createTable('course_region_quotas', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('courseId').notNullable();
      table.string('state').notNullable();
      table.string('city');
      table.integer('limit').notNullable();
      table.integer('waitlistLimit').notNullable().defaultTo(0);
      table.integer('currentCount').notNullable().defaultTo(0);
      table.integer('waitlistCount').notNullable().defaultTo(0);
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('courseId').references('courses.id').onDelete('CASCADE');
      table.unique(['courseId', 'state', 'city']);
      table.index(['state', 'city']);
    })
    .createTable('course_classes', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('courseId').notNullable();
      table.integer('classNumber').notNullable();
      table.integer('limit').notNullable();
      table.integer('currentCount').notNullable().defaultTo(0);
      table
        .enu('status', ['ACTIVE', 'CLOSED'], {
          useNative: true,
          enumName: 'course_class_status',
        })
        .notNullable()
        .defaultTo('ACTIVE');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.timestamp('closedAt', { useTz: true });
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('courseId').references('courses.id').onDelete('CASCADE');
      table.unique(['courseId', 'classNumber']);
      table.index(['status', 'createdAt']);
    })
    .createTable('lessons', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('courseId').notNullable();
      table.string('title').notNullable();
      table.text('description');
      table.string('videoUrl');
      table.string('bannerUrl');
      table.string('duration');
      table.integer('order').notNullable();
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('courseId').references('courses.id').onDelete('CASCADE');
      table.unique(['courseId', 'order']);
      table.index(['courseId', 'createdAt']);
    })
    .createTable('registrations', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('eventId').notNullable();
      table.uuid('userId');
      table.uuid('municipalityId');
      table.uuid('municipalityClassId');
      table.integer('batchNumber').notNullable().defaultTo(1);
      table.string('name').notNullable();
      table.string('cpf').notNullable();
      table.string('phone').notNullable();
      table.string('email').notNullable();
      table.string('cep').notNullable();
      table.string('locality').notNullable();
      table.string('city').notNullable();
      table.string('state').notNullable();
      table
        .enu(
          'participantType',
          ['ESTUDANTE', 'PROFESSOR', 'PESQUISADOR', 'PRODUTOR'],
          {
            useNative: true,
            enumName: 'participant_type',
            existingType: true,
          },
        )
        .notNullable();
      table.string('otherType');
      table.integer('pondCount');
      table.float('waterArea');
      table
        .enu('status', ['PENDING', 'CONFIRMED', 'CANCELLED'], {
          useNative: true,
          enumName: 'registration_status',
        })
        .notNullable()
        .defaultTo('PENDING');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('eventId').references('events.id').onDelete('CASCADE');
      table.foreign('userId').references('users.id').onDelete('SET NULL');
      table
        .foreign('municipalityId')
        .references('municipality_limits.id')
        .onDelete('SET NULL');
      table
        .foreign('municipalityClassId')
        .references('municipality_classes.id')
        .onDelete('SET NULL');
      table.unique(['eventId', 'cpf']);
      table.index(['eventId', 'createdAt']);
      table.index(['state', 'city']);
      table.index(['status']);
    })
    .createTable('enrollments', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('userId').notNullable();
      table.uuid('courseId').notNullable();
      table.uuid('courseClassId');
      table.integer('progress').notNullable().defaultTo(0);
      table.timestamp('completedAt', { useTz: true });
      table
        .enu('status', ['CONFIRMED', 'WAITLIST', 'PENDING_REGION', 'REJECTED'], {
          useNative: true,
          enumName: 'enrollment_status',
        })
        .notNullable()
        .defaultTo('CONFIRMED');
      table.integer('waitlistPosition');
      table.uuid('regionQuotaId');
      table.text('eligibilityReason');
      table.string('whatsappNumber');
      table.string('cpf');
      table.timestamp('birthDate', { useTz: true });
      table
        .enu(
          'participantType',
          ['ESTUDANTE', 'PROFESSOR', 'PESQUISADOR', 'PRODUTOR'],
          {
            useNative: true,
            enumName: 'participant_type',
            existingType: true,
          },
        )
        .nullable();
      table.string('schoolOrUniversity');
      table.float('hectares');
      table.float('waterArea');
      table.integer('ponds');
      table.string('state');
      table.string('city');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('userId').references('users.id').onDelete('CASCADE');
      table.foreign('courseId').references('courses.id').onDelete('CASCADE');
      table
        .foreign('courseClassId')
        .references('course_classes.id')
        .onDelete('SET NULL');
      table
        .foreign('regionQuotaId')
        .references('course_region_quotas.id')
        .onDelete('SET NULL');
      table.unique(['userId', 'courseId']);
      table.index(['courseId', 'status']);
      table.index(['courseClassId']);
      table.index(['regionQuotaId']);
      table.index(['state', 'city']);
    })
    .createTable('lesson_progress', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('userId').notNullable();
      table.uuid('lessonId').notNullable();
      table.boolean('completed').notNullable().defaultTo(false);
      table.integer('watchedTime').notNullable().defaultTo(0);
      table.timestamp('completedAt', { useTz: true });
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('userId').references('users.id').onDelete('CASCADE');
      table.foreign('lessonId').references('lessons.id').onDelete('CASCADE');
      table.unique(['userId', 'lessonId']);
      table.index(['lessonId']);
    })
    .createTable('comments', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('userId').notNullable();
      table.uuid('lessonId').notNullable();
      table.text('content').notNullable();
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('userId').references('users.id').onDelete('CASCADE');
      table.foreign('lessonId').references('lessons.id').onDelete('CASCADE');
      table.index(['lessonId', 'createdAt']);
    })
    .createTable('notifications', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('userId').notNullable();
      table
        .enu(
          'type',
          [
            'COURSE_ENROLLED',
            'LESSON_COMPLETED',
            'NEW_COMMENT',
            'COURSE_UPDATED',
            'SYSTEM',
          ],
          {
            useNative: true,
            enumName: 'notification_type',
          },
        )
        .notNullable();
      table.string('title').notNullable();
      table.text('message').notNullable();
      table.string('link');
      table
        .enu('status', ['UNREAD', 'READ'], {
          useNative: true,
          enumName: 'notification_status',
        })
        .notNullable()
        .defaultTo('UNREAD');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('userId').references('users.id').onDelete('CASCADE');
      table.index(['userId', 'status', 'createdAt']);
    })
    .createTable('crm_contact_pipelines', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('ownerUserId').notNullable();
      table.uuid('contactUserId');
      table.uuid('guestRegistrationId');
      table
        .enu('contactType', ['USER', 'GUEST'], {
          useNative: true,
          enumName: 'crm_contact_type',
        })
        .notNullable();
      table.string('contactKey').notNullable();
      table.string('email');
      table.string('phone');
      table
        .enu(
          'stage',
          [
            'NOVO_LEAD',
            'CONTATO_INICIAL',
            'QUALIFICACAO',
            'PROPOSTA',
            'NEGOCIACAO',
            'FECHADO',
            'PERDIDO',
          ],
          {
            useNative: true,
            enumName: 'crm_stage',
          },
        )
        .notNullable()
        .defaultTo('NOVO_LEAD');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('ownerUserId').references('users.id').onDelete('CASCADE');
      table
        .foreign('contactUserId')
        .references('users.id')
        .onDelete('SET NULL');
      table
        .foreign('guestRegistrationId')
        .references('registrations.id')
        .onDelete('SET NULL');
      table.unique(['ownerUserId', 'contactKey']);
      table.index(['ownerUserId', 'stage']);
      table.index(['contactType', 'updatedAt']);
    });
};

/**
 * @param {import('knex').Knex} knex
 */
exports.down = async function down(knex) {
  await knex.schema
    .dropTableIfExists('crm_contact_pipelines')
    .dropTableIfExists('notifications')
    .dropTableIfExists('comments')
    .dropTableIfExists('lesson_progress')
    .dropTableIfExists('enrollments')
    .dropTableIfExists('registrations')
    .dropTableIfExists('lessons')
    .dropTableIfExists('course_classes')
    .dropTableIfExists('course_region_quotas')
    .dropTableIfExists('courses')
    .dropTableIfExists('municipality_classes')
    .dropTableIfExists('municipality_limits')
    .dropTableIfExists('events')
    .dropTableIfExists('users');

  await knex.raw('DROP TYPE IF EXISTS crm_stage');
  await knex.raw('DROP TYPE IF EXISTS crm_contact_type');
  await knex.raw('DROP TYPE IF EXISTS notification_status');
  await knex.raw('DROP TYPE IF EXISTS notification_type');
  await knex.raw('DROP TYPE IF EXISTS enrollment_status');
  await knex.raw('DROP TYPE IF EXISTS course_class_status');
  await knex.raw('DROP TYPE IF EXISTS course_status');
  await knex.raw('DROP TYPE IF EXISTS course_type');
  await knex.raw('DROP TYPE IF EXISTS registration_status');
  await knex.raw('DROP TYPE IF EXISTS municipality_class_status');
  await knex.raw('DROP TYPE IF EXISTS event_status');
  await knex.raw('DROP TYPE IF EXISTS participant_type');
  await knex.raw('DROP TYPE IF EXISTS user_role');
};
