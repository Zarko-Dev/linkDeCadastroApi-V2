/**
 * @param {import('knex').Knex} knex
 */
exports.up = async function up(knex) {
  await knex.schema
    .createTable('service_catalogs', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('ownerUserId').notNullable();
      table.string('name').notNullable();
      table.text('description');
      table.string('timezone').notNullable().defaultTo('America/Sao_Paulo');
      table
        .enu('status', ['ACTIVE', 'INACTIVE'], {
          useNative: true,
          enumName: 'ServiceCatalogStatus',
        })
        .notNullable()
        .defaultTo('ACTIVE');
      table.jsonb('settings');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('ownerUserId').references('users.id').onDelete('CASCADE');
      table.index(['ownerUserId', 'status']);
    })
    .createTable('forms', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('ownerUserId').notNullable();
      table.uuid('eventId');
      table.uuid('serviceCatalogId');
      table.string('name').notNullable();
      table.string('slug').unique();
      table.string('title').notNullable();
      table.text('description');
      table
        .enu('status', ['DRAFT', 'ACTIVE', 'ARCHIVED'], {
          useNative: true,
          enumName: 'FormStatus',
        })
        .notNullable()
        .defaultTo('DRAFT');
      table
        .enu('category', ['EVENT', 'SERVICE_BOOKING', 'LEAD_CAPTURE', 'GENERIC'], {
          useNative: true,
          enumName: 'FormCategory',
        })
        .notNullable()
        .defaultTo('GENERIC');
      table
        .enu(
          'submissionMode',
          ['EVENT_REGISTRATION', 'SERVICE_BOOKING', 'LEAD_CAPTURE', 'GENERIC'],
          {
            useNative: true,
            enumName: 'FormSubmissionMode',
          },
        )
        .notNullable()
        .defaultTo('GENERIC');
      table.integer('schemaVersion').notNullable().defaultTo(1);
      table.jsonb('builderSchema').notNullable();
      table.jsonb('settings');
      table.text('successMessage');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('ownerUserId').references('users.id').onDelete('CASCADE');
      table.foreign('eventId').references('events.id').onDelete('SET NULL');
      table
        .foreign('serviceCatalogId')
        .references('service_catalogs.id')
        .onDelete('SET NULL');
      table.index(['ownerUserId', 'status', 'updatedAt']);
      table.index(['category', 'submissionMode']);
    })
    .createTable('service_items', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('catalogId').notNullable();
      table.string('name').notNullable();
      table.text('description');
      table.integer('durationMinutes').notNullable();
      table.integer('priceCents');
      table.string('color');
      table.boolean('isActive').notNullable().defaultTo(true);
      table.jsonb('metadata');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('catalogId').references('service_catalogs.id').onDelete('CASCADE');
      table.index(['catalogId', 'isActive']);
    })
    .createTable('availability_rules', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('catalogId').notNullable();
      table.uuid('serviceItemId');
      table.integer('weekday').notNullable();
      table.string('startTime').notNullable();
      table.string('endTime').notNullable();
      table.integer('slotIntervalMinutes').notNullable().defaultTo(30);
      table.integer('capacity').notNullable().defaultTo(1);
      table.string('timezone');
      table.boolean('isActive').notNullable().defaultTo(true);
      table.jsonb('exceptions');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('catalogId').references('service_catalogs.id').onDelete('CASCADE');
      table.foreign('serviceItemId').references('service_items.id').onDelete('CASCADE');
      table.index(['catalogId', 'weekday', 'isActive']);
    })
    .createTable('form_versions', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('formId').notNullable();
      table.integer('versionNumber').notNullable();
      table.jsonb('schemaSnapshot').notNullable();
      table.timestamp('publishedAt', { useTz: true });
      table.uuid('createdById');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('formId').references('forms.id').onDelete('CASCADE');
      table.foreign('createdById').references('users.id').onDelete('SET NULL');
      table.unique(['formId', 'versionNumber']);
      table.index(['publishedAt']);
    })
    .createTable('form_publications', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('formId').notNullable();
      table.uuid('versionId');
      table
        .enu('channel', ['LINK', 'EMBED', 'QR_CODE'], {
          useNative: true,
          enumName: 'PublicationChannel',
        })
        .notNullable()
        .defaultTo('LINK');
      table.string('publicSlug').notNullable().unique();
      table.string('title');
      table.boolean('isActive').notNullable().defaultTo(true);
      table.timestamp('startsAt', { useTz: true });
      table.timestamp('endsAt', { useTz: true });
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('formId').references('forms.id').onDelete('CASCADE');
      table.foreign('versionId').references('form_versions.id').onDelete('SET NULL');
      table.index(['isActive', 'startsAt', 'endsAt']);
    })
    .createTable('form_fields', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('formId').notNullable();
      table.string('key').notNullable();
      table.string('label').notNullable();
      table
        .enu(
          'type',
          [
            'SHORT_TEXT',
            'LONG_TEXT',
            'EMAIL',
            'PHONE',
            'WHATSAPP',
            'CPF',
            'DATE',
            'CEP',
            'STATE',
            'CITY',
            'NEIGHBORHOOD',
            'SELECT',
            'MULTI_SELECT',
            'RADIO',
            'CHECKBOX',
            'NUMBER',
            'SERVICE_PICKER',
            'DATE_TIME',
            'SLOT',
            'TEXTAREA',
          ],
          {
            useNative: true,
            enumName: 'FormFieldType',
          },
        )
        .notNullable();
      table.text('placeholder');
      table.text('helpText');
      table.boolean('required').notNullable().defaultTo(false);
      table.integer('order').notNullable();
      table
        .enu('width', ['FULL', 'HALF', 'THIRD'], {
          useNative: true,
          enumName: 'FormFieldWidth',
        })
        .notNullable()
        .defaultTo('FULL');
      table.jsonb('options');
      table.jsonb('settings');
      table.jsonb('defaultValue');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('formId').references('forms.id').onDelete('CASCADE');
      table.unique(['formId', 'key']);
      table.unique(['formId', 'order']);
      table.index(['type']);
    })
    .createTable('form_field_conditions', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('formId').notNullable();
      table.uuid('sourceFieldId').notNullable();
      table.uuid('targetFieldId').notNullable();
      table.string('groupKey');
      table
        .enu(
          'operator',
          ['EQUALS', 'NOT_EQUALS', 'GREATER_THAN', 'LESS_THAN', 'CONTAINS', 'IS_TRUE', 'IS_FALSE'],
          {
            useNative: true,
            enumName: 'FormConditionOperator',
          },
        )
        .notNullable();
      table.jsonb('expectedValue').notNullable();
      table
        .enu('combinator', ['AND', 'OR'], {
          useNative: true,
          enumName: 'FormConditionCombinator',
        })
        .notNullable()
        .defaultTo('AND');
      table
        .enu('action', ['SHOW', 'HIDE', 'REQUIRE', 'UNREQUIRE'], {
          useNative: true,
          enumName: 'FormConditionAction',
        })
        .notNullable()
        .defaultTo('SHOW');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('formId').references('forms.id').onDelete('CASCADE');
      table.foreign('sourceFieldId').references('form_fields.id').onDelete('CASCADE');
      table.foreign('targetFieldId').references('form_fields.id').onDelete('CASCADE');
      table.index(['targetFieldId']);
      table.index(['sourceFieldId']);
    })
    .createTable('form_submissions', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('formId').notNullable();
      table.uuid('publicationId');
      table.uuid('submittedById');
      table.uuid('crmContactPipelineId');
      table
        .enu(
          'status',
          ['RECEIVED', 'QUALIFIED', 'CONVERTED', 'CANCELLED', 'SPAM'],
          {
            useNative: true,
            enumName: 'FormSubmissionStatus',
          },
        )
        .notNullable()
        .defaultTo('RECEIVED');
      table
        .enu('channel', ['WEB', 'ADMIN', 'IMPORT', 'API'], {
          useNative: true,
          enumName: 'SubmissionChannel',
        })
        .notNullable()
        .defaultTo('WEB');
      table.string('leadName');
      table.string('email');
      table.string('phone');
      table.string('originSource');
      table.jsonb('utmData');
      table.jsonb('snapshot').notNullable();
      table
        .timestamp('submittedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('formId').references('forms.id').onDelete('CASCADE');
      table.foreign('publicationId').references('form_publications.id').onDelete('SET NULL');
      table.foreign('submittedById').references('users.id').onDelete('SET NULL');
      table
        .foreign('crmContactPipelineId')
        .references('crm_contact_pipelines.id')
        .onDelete('SET NULL');
      table.index(['formId', 'submittedAt']);
      table.index(['status']);
      table.index(['phone', 'email']);
    })
    .createTable('form_submission_values', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('submissionId').notNullable();
      table.uuid('fieldId').notNullable();
      table.string('fieldKey').notNullable();
      table.string('label').notNullable();
      table.jsonb('value').notNullable();
      table.string('searchValue');
      table.foreign('submissionId').references('form_submissions.id').onDelete('CASCADE');
      table.foreign('fieldId').references('form_fields.id').onDelete('CASCADE');
      table.unique(['submissionId', 'fieldId']);
      table.index(['fieldKey', 'searchValue']);
    })
    .createTable('appointments', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('catalogId').notNullable();
      table.uuid('serviceItemId');
      table.uuid('formId');
      table.uuid('submissionId');
      table.uuid('crmContactPipelineId');
      table.string('name').notNullable();
      table.string('email');
      table.string('phone').notNullable();
      table.text('notes');
      table
        .enu(
          'status',
          ['REQUESTED', 'CONFIRMED', 'RESCHEDULED', 'CANCELLED', 'COMPLETED', 'NO_SHOW'],
          {
            useNative: true,
            enumName: 'AppointmentStatus',
          },
        )
        .notNullable()
        .defaultTo('REQUESTED');
      table
        .enu('source', ['FORM', 'MANUAL', 'IMPORT'], {
          useNative: true,
          enumName: 'AppointmentSource',
        })
        .notNullable()
        .defaultTo('FORM');
      table.timestamp('scheduledStart', { useTz: true }).notNullable();
      table.timestamp('scheduledEnd', { useTz: true }).notNullable();
      table.string('timezone');
      table.jsonb('metadata');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('catalogId').references('service_catalogs.id').onDelete('CASCADE');
      table.foreign('serviceItemId').references('service_items.id').onDelete('SET NULL');
      table.foreign('formId').references('forms.id').onDelete('SET NULL');
      table.foreign('submissionId').references('form_submissions.id').onDelete('SET NULL');
      table
        .foreign('crmContactPipelineId')
        .references('crm_contact_pipelines.id')
        .onDelete('SET NULL');
      table.index(['catalogId', 'status', 'scheduledStart']);
      table.index(['phone']);
    })
    .createTable('agents', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('ownerUserId').notNullable();
      table.string('name').notNullable();
      table.string('slug').unique();
      table.text('description');
      table
        .enu('status', ['DRAFT', 'ACTIVE', 'PAUSED', 'ARCHIVED'], {
          useNative: true,
          enumName: 'AgentStatus',
        })
        .notNullable()
        .defaultTo('DRAFT');
      table
        .enu('mode', ['COPILOT', 'AUTONOMOUS', 'ASSISTED'], {
          useNative: true,
          enumName: 'AgentMode',
        })
        .notNullable()
        .defaultTo('COPILOT');
      table
        .enu('channel', ['INTERNAL', 'WHATSAPP', 'CRM', 'FORMS'], {
          useNative: true,
          enumName: 'AgentChannel',
        })
        .notNullable()
        .defaultTo('INTERNAL');
      table.jsonb('instructions').notNullable();
      table.jsonb('memoryConfig');
      table.jsonb('toolsConfig');
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('ownerUserId').references('users.id').onDelete('CASCADE');
      table.index(['ownerUserId', 'status']);
      table.index(['mode', 'channel']);
    })
    .createTable('agent_tools', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('agentId').notNullable();
      table.string('key').notNullable();
      table.string('name').notNullable();
      table
        .enu(
          'type',
          ['KNOWLEDGE_BASE', 'CRM', 'WHATSAPP', 'EMAIL', 'WEBHOOK', 'SCHEDULER'],
          {
            useNative: true,
            enumName: 'AgentToolType',
          },
        )
        .notNullable();
      table.jsonb('config').notNullable();
      table.boolean('isEnabled').notNullable().defaultTo(true);
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('agentId').references('agents.id').onDelete('CASCADE');
      table.unique(['agentId', 'key']);
    })
    .createTable('agent_runs', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('agentId').notNullable();
      table.uuid('startedByUserId');
      table
        .enu('status', ['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'], {
          useNative: true,
          enumName: 'AgentRunStatus',
        })
        .notNullable()
        .defaultTo('QUEUED');
      table
        .enu('source', ['MANUAL', 'AUTOMATION', 'CHAT', 'SYSTEM'], {
          useNative: true,
          enumName: 'AgentRunSource',
        })
        .notNullable()
        .defaultTo('MANUAL');
      table.jsonb('input').notNullable();
      table.jsonb('output');
      table.text('errorMessage');
      table.integer('tokensUsed');
      table
        .timestamp('startedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.timestamp('finishedAt', { useTz: true });
      table.foreign('agentId').references('agents.id').onDelete('CASCADE');
      table.foreign('startedByUserId').references('users.id').onDelete('SET NULL');
      table.index(['agentId', 'status', 'startedAt']);
    })
    .createTable('automations', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('ownerUserId').notNullable();
      table.uuid('formId');
      table.uuid('agentId');
      table.string('name').notNullable();
      table.text('description');
      table
        .enu('status', ['DRAFT', 'ACTIVE', 'PAUSED', 'ARCHIVED'], {
          useNative: true,
          enumName: 'AutomationStatus',
        })
        .notNullable()
        .defaultTo('DRAFT');
      table
        .enu('scope', ['WORKSPACE', 'FORM', 'EVENT', 'CRM'], {
          useNative: true,
          enumName: 'AutomationScope',
        })
        .notNullable()
        .defaultTo('WORKSPACE');
      table
        .enu('triggerMode', ['EVENT_DRIVEN', 'SCHEDULED'], {
          useNative: true,
          enumName: 'AutomationTriggerMode',
        })
        .notNullable()
        .defaultTo('EVENT_DRIVEN');
      table.boolean('isActive').notNullable().defaultTo(false);
      table.jsonb('definition').notNullable();
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('ownerUserId').references('users.id').onDelete('CASCADE');
      table.foreign('formId').references('forms.id').onDelete('SET NULL');
      table.foreign('agentId').references('agents.id').onDelete('SET NULL');
      table.index(['ownerUserId', 'status', 'isActive']);
      table.index(['formId']);
      table.index(['agentId']);
    })
    .createTable('automation_triggers', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('automationId').notNullable();
      table
        .enu(
          'type',
          ['FORM_SUBMISSION', 'APPOINTMENT_CREATED', 'CRM_STAGE_CHANGED', 'INBOUND_MESSAGE', 'WEBHOOK', 'MANUAL'],
          {
            useNative: true,
            enumName: 'AutomationTriggerType',
          },
        )
        .notNullable();
      table.string('name').notNullable();
      table.jsonb('config').notNullable();
      table.integer('order').notNullable().defaultTo(1);
      table.boolean('isActive').notNullable().defaultTo(true);
      table.foreign('automationId').references('automations.id').onDelete('CASCADE');
      table.unique(['automationId', 'order']);
    })
    .createTable('automation_actions', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('automationId').notNullable();
      table.uuid('agentId');
      table
        .enu(
          'type',
          ['SEND_WHATSAPP', 'SEND_EMAIL', 'UPDATE_CRM', 'CREATE_APPOINTMENT', 'RUN_AGENT', 'TAG_LEAD', 'NOTIFY_TEAM', 'WEBHOOK'],
          {
            useNative: true,
            enumName: 'AutomationActionType',
          },
        )
        .notNullable();
      table.string('name').notNullable();
      table.jsonb('config').notNullable();
      table.integer('order').notNullable();
      table.boolean('isActive').notNullable().defaultTo(true);
      table.foreign('automationId').references('automations.id').onDelete('CASCADE');
      table.foreign('agentId').references('agents.id').onDelete('SET NULL');
      table.unique(['automationId', 'order']);
    })
    .createTable('integration_connections', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('ownerUserId').notNullable();
      table
        .enu('provider', ['INSTAGRAM', 'FACEBOOK', 'YOUTUBE', 'GMAIL', 'WEBHOOK'], {
          useNative: true,
          enumName: 'IntegrationProvider',
        })
        .notNullable();
      table.string('name').notNullable();
      table
        .enu('status', ['DISCONNECTED', 'CONNECTING', 'CONNECTED', 'ERROR'], {
          useNative: true,
          enumName: 'IntegrationStatus',
        })
        .notNullable()
        .defaultTo('DISCONNECTED');
      table.string('accountLabel');
      table.string('externalAccountId');
      table.string('accessTokenRef');
      table.string('refreshTokenRef');
      table.jsonb('scopes');
      table.jsonb('config');
      table.timestamp('connectedAt', { useTz: true });
      table.timestamp('lastSyncAt', { useTz: true });
      table
        .timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table
        .timestamp('updatedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.foreign('ownerUserId').references('users.id').onDelete('CASCADE');
      table.index(['provider', 'status']);
      table.index(['ownerUserId', 'provider']);
    })
    .createTable('integration_events', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('connectionId').notNullable();
      table.string('providerEventId');
      table.string('eventType').notNullable();
      table
        .enu('status', ['RECEIVED', 'PROCESSED', 'FAILED', 'IGNORED'], {
          useNative: true,
          enumName: 'IntegrationEventStatus',
        })
        .notNullable()
        .defaultTo('RECEIVED');
      table.jsonb('payload').notNullable();
      table
        .timestamp('receivedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.timestamp('processedAt', { useTz: true });
      table
        .foreign('connectionId')
        .references('integration_connections.id')
        .onDelete('CASCADE');
      table.index(['connectionId', 'receivedAt']);
      table.index(['status']);
    })
    .createTable('automation_runs', (table) => {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('automationId').notNullable();
      table.uuid('triggerId');
      table.uuid('sourceSubmissionId');
      table.uuid('sourceAppointmentId');
      table.uuid('agentRunId');
      table.uuid('startedByUserId');
      table
        .enu('status', ['PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'], {
          useNative: true,
          enumName: 'AutomationRunStatus',
        })
        .notNullable()
        .defaultTo('PENDING');
      table.jsonb('payload').notNullable();
      table.jsonb('result');
      table.text('errorMessage');
      table
        .timestamp('startedAt', { useTz: true })
        .notNullable()
        .defaultTo(knex.fn.now());
      table.timestamp('finishedAt', { useTz: true });
      table.foreign('automationId').references('automations.id').onDelete('CASCADE');
      table.foreign('triggerId').references('automation_triggers.id').onDelete('SET NULL');
      table.foreign('sourceSubmissionId').references('form_submissions.id').onDelete('SET NULL');
      table.foreign('sourceAppointmentId').references('appointments.id').onDelete('SET NULL');
      table.foreign('agentRunId').references('agent_runs.id').onDelete('SET NULL');
      table.foreign('startedByUserId').references('users.id').onDelete('SET NULL');
      table.index(['automationId', 'status', 'startedAt']);
    });
};

/**
 * @param {import('knex').Knex} knex
 */
exports.down = async function down(knex) {
  await knex.schema
    .dropTableIfExists('automation_runs')
    .dropTableIfExists('integration_events')
    .dropTableIfExists('integration_connections')
    .dropTableIfExists('automation_actions')
    .dropTableIfExists('automation_triggers')
    .dropTableIfExists('automations')
    .dropTableIfExists('agent_runs')
    .dropTableIfExists('agent_tools')
    .dropTableIfExists('agents')
    .dropTableIfExists('appointments')
    .dropTableIfExists('form_submission_values')
    .dropTableIfExists('form_submissions')
    .dropTableIfExists('form_field_conditions')
    .dropTableIfExists('form_fields')
    .dropTableIfExists('form_publications')
    .dropTableIfExists('form_versions')
    .dropTableIfExists('availability_rules')
    .dropTableIfExists('service_items')
    .dropTableIfExists('forms')
    .dropTableIfExists('service_catalogs');

  await knex.raw('DROP TYPE IF EXISTS "IntegrationEventStatus"');
  await knex.raw('DROP TYPE IF EXISTS "IntegrationStatus"');
  await knex.raw('DROP TYPE IF EXISTS "IntegrationProvider"');
  await knex.raw('DROP TYPE IF EXISTS "AutomationRunStatus"');
  await knex.raw('DROP TYPE IF EXISTS "AutomationActionType"');
  await knex.raw('DROP TYPE IF EXISTS "AutomationTriggerType"');
  await knex.raw('DROP TYPE IF EXISTS "AutomationTriggerMode"');
  await knex.raw('DROP TYPE IF EXISTS "AutomationScope"');
  await knex.raw('DROP TYPE IF EXISTS "AutomationStatus"');
  await knex.raw('DROP TYPE IF EXISTS "AgentRunSource"');
  await knex.raw('DROP TYPE IF EXISTS "AgentRunStatus"');
  await knex.raw('DROP TYPE IF EXISTS "AgentToolType"');
  await knex.raw('DROP TYPE IF EXISTS "AgentChannel"');
  await knex.raw('DROP TYPE IF EXISTS "AgentMode"');
  await knex.raw('DROP TYPE IF EXISTS "AgentStatus"');
  await knex.raw('DROP TYPE IF EXISTS "AppointmentSource"');
  await knex.raw('DROP TYPE IF EXISTS "AppointmentStatus"');
  await knex.raw('DROP TYPE IF EXISTS "ServiceCatalogStatus"');
  await knex.raw('DROP TYPE IF EXISTS "SubmissionChannel"');
  await knex.raw('DROP TYPE IF EXISTS "FormSubmissionStatus"');
  await knex.raw('DROP TYPE IF EXISTS "FormConditionAction"');
  await knex.raw('DROP TYPE IF EXISTS "FormConditionCombinator"');
  await knex.raw('DROP TYPE IF EXISTS "FormConditionOperator"');
  await knex.raw('DROP TYPE IF EXISTS "FormFieldWidth"');
  await knex.raw('DROP TYPE IF EXISTS "FormFieldType"');
  await knex.raw('DROP TYPE IF EXISTS "PublicationChannel"');
  await knex.raw('DROP TYPE IF EXISTS "FormSubmissionMode"');
  await knex.raw('DROP TYPE IF EXISTS "FormCategory"');
  await knex.raw('DROP TYPE IF EXISTS "FormStatus"');
};
