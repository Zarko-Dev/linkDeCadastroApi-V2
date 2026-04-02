import 'dotenv/config';
import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(process.cwd());
const schemaPath = resolve(root, 'prisma/core/schema.prisma');
const migrationsDir = resolve(root, 'migrations/core');

async function main() {
  const [schema, migrationFiles] = await Promise.all([
    readFile(schemaPath, 'utf8'),
    loadMigrationSources(),
  ]);
  const migration = migrationFiles.join('\n\n');

  const issues: string[] = [];

  const schemaModels = extractMappedModels(schema);
  for (const [modelName, tableName] of schemaModels) {
    if (!hasPattern(migration, new RegExp(`createTable\\(\\s*['"\`]${escapeRegExp(tableName)}['"\`]`))) {
      issues.push(`Model ${modelName} nao mapeia para tabela criada: ${tableName}`);
    }
  }

  const schemaEnums = extractEnums(schema);
  for (const enumName of schemaEnums) {
    if (!referencesEnum(migration, enumName)) {
      issues.push(`Enum sem referencia nas migrations: ${enumName}`);
    }
  }

  const criticalChecks: Array<{ label: string; pattern: RegExp }> = [
    {
      label: 'users.role enum',
      pattern: /table\s*\.enu\(\s*'role'[\s\S]*enumName:\s*['"`](user_role|UserRole)['"`]/,
    },
    {
      label: 'courses.createdById FK',
      pattern:
        /table\.foreign\('createdById'\)\.references\('users\.id'\)\.onDelete\('RESTRICT'\)/,
    },
    {
      label: 'events.linkId unique',
      pattern: /table\.string\(\s*'linkId'\s*\)\s*\.notNullable\(\)\s*\.unique\(\)/,
    },
    {
      label: 'registrations.status enum',
      pattern:
        /table\s*\.enu\(\s*'status'[\s\S]*enumName:\s*['"`](registration_status|RegistrationStatus)['"`]/,
    },
    {
      label: 'crm_contact_pipelines.stage enum',
      pattern:
        /table\s*\.enu\(\s*'stage'[\s\S]*enumName:\s*['"`](crm_stage|CrmStage)['"`]/,
    },
    {
      label: 'forms.builderSchema jsonb',
      pattern: /createTable\(\s*['"`]forms['"`][\s\S]*table\.jsonb\('builderSchema'\)\.notNullable\(\)/,
    },
    {
      label: 'appointments scheduling columns',
      pattern:
        /createTable\(\s*['"`]appointments['"`][\s\S]*scheduledStart[\s\S]*scheduledEnd/,
    },
    {
      label: 'automations.definition jsonb',
      pattern:
        /createTable\(\s*['"`]automations['"`][\s\S]*table\.jsonb\('definition'\)\.notNullable\(\)/,
    },
  ];

  for (const check of criticalChecks) {
    if (!hasPattern(migration, check.pattern)) {
      issues.push(`Trecho critico ausente: ${check.label}`);
    }
  }

  if (issues.length > 0) {
    console.error('Drift encontrado entre schema Prisma e migration Knex do core:');
    for (const issue of issues) {
      console.error(`- ${issue}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log('Schema Prisma core e migration Knex estao alinhados.');
}

async function loadMigrationSources() {
  const entries = await readdir(migrationsDir);
  const migrationPaths = entries
    .filter((entry) => entry.endsWith('.js'))
    .sort()
    .map((entry) => resolve(migrationsDir, entry));

  return Promise.all(migrationPaths.map((path) => readFile(path, 'utf8')));
}

function extractMappedModels(schema: string) {
  const models: Array<[string, string]> = [];
  const modelRegex = /model\s+(\w+)\s+\{([\s\S]*?)\n\}/g;
  let match: RegExpExecArray | null;

  while ((match = modelRegex.exec(schema))) {
    const modelName = match[1];
    const body = match[2];
    const mapMatch = body.match(/@@map\("([^"]+)"\)/);
    if (mapMatch) {
      models.push([modelName, mapMatch[1]]);
    }
  }

  return models;
}

function extractEnums(schema: string) {
  const enums: string[] = [];
  const enumRegex = /enum\s+(\w+)\s+\{/g;
  let match: RegExpExecArray | null;

  while ((match = enumRegex.exec(schema))) {
    enums.push(match[1]);
  }

  return enums;
}

function referencesEnum(migration: string, enumName: string) {
  const lower = enumName
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .toLowerCase();

  return (
    hasPattern(migration, new RegExp(`enumName:\\s*['"\`]${escapeRegExp(enumName)}['"\`]`)) ||
    hasPattern(migration, new RegExp(`enumName:\\s*['"\`]${escapeRegExp(lower)}['"\`]`)) ||
    hasPattern(
      migration,
      new RegExp(`ALTER TYPE\\s+"${escapeRegExp(lower)}"\\s+RENAME TO\\s+"${escapeRegExp(enumName)}"`),
    )
  );
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasPattern(value: string, pattern: RegExp | string) {
  return typeof pattern === 'string' ? value.includes(pattern) : pattern.test(value);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
