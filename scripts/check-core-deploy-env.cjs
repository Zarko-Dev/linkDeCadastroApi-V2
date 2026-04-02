'use strict';

const required = [
  'CORE_DATABASE_URL',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
  'APP_ORIGIN',
];

const placeholderFragments = ['change-me', 'example.com', 'localhost:5432'];

const missing = required.filter((key) => {
  const value = process.env[key];
  return !value || !String(value).trim();
});

if (missing.length > 0) {
  console.error(
    `[core-deploy-preflight] Variaveis obrigatorias ausentes: ${missing.join(', ')}`,
  );
  process.exit(1);
}

const suspicious = required.filter((key) => {
  const value = String(process.env[key] || '').toLowerCase();
  return placeholderFragments.some((fragment) => value.includes(fragment));
});

if (suspicious.length > 0 && process.env.NODE_ENV === 'production') {
  console.error(
    `[core-deploy-preflight] Variaveis com placeholder em production: ${suspicious.join(', ')}`,
  );
  process.exit(1);
}

console.log('[core-deploy-preflight] Env critica do core validada.');
