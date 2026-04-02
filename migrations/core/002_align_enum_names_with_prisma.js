/**
 * @param {import('knex').Knex} knex
 */
exports.up = async function up(knex) {
  const renames = [
    ['user_role', 'UserRole'],
    ['event_status', 'EventStatus'],
    ['registration_status', 'RegistrationStatus'],
    ['participant_type', 'ParticipantType'],
    ['notification_type', 'NotificationType'],
    ['notification_status', 'NotificationStatus'],
    ['course_type', 'CourseType'],
    ['course_status', 'CourseStatus'],
    ['municipality_class_status', 'MunicipalityClassStatus'],
    ['course_class_status', 'CourseClassStatus'],
    ['enrollment_status', 'EnrollmentStatus'],
    ['crm_contact_type', 'CrmContactType'],
    ['crm_stage', 'CrmStage'],
  ];

  for (const [from, to] of renames) {
    // Rename only when the old type exists and the target name is still free.
    await knex.raw(`
      DO $$
      BEGIN
        IF EXISTS (SELECT 1 FROM pg_type WHERE typname = '${from}')
           AND NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = '${to}') THEN
          EXECUTE 'ALTER TYPE "${from}" RENAME TO "${to}"';
        END IF;
      END
      $$;
    `);
  }
};

/**
 * @param {import('knex').Knex} knex
 */
exports.down = async function down(knex) {
  const renames = [
    ['UserRole', 'user_role'],
    ['EventStatus', 'event_status'],
    ['RegistrationStatus', 'registration_status'],
    ['ParticipantType', 'participant_type'],
    ['NotificationType', 'notification_type'],
    ['NotificationStatus', 'notification_status'],
    ['CourseType', 'course_type'],
    ['CourseStatus', 'course_status'],
    ['MunicipalityClassStatus', 'municipality_class_status'],
    ['CourseClassStatus', 'course_class_status'],
    ['EnrollmentStatus', 'enrollment_status'],
    ['CrmContactType', 'crm_contact_type'],
    ['CrmStage', 'crm_stage'],
  ];

  for (const [from, to] of renames) {
    await knex.raw(`
      DO $$
      BEGIN
        IF EXISTS (SELECT 1 FROM pg_type WHERE typname = '${from}')
           AND NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = '${to}') THEN
          EXECUTE 'ALTER TYPE "${from}" RENAME TO "${to}"';
        END IF;
      END
      $$;
    `);
  }
};
