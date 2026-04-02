require('dotenv').config();

const coreMigrationsPath = './migrations/core';

const coreConnection =
  process.env.CORE_DATABASE_URL ||
  'postgresql://postgres:postgres@localhost:5432/linkdecadastro_v2';

/** @type {import('knex').Knex.Config} */
const config = {
  client: 'pg',
  connection: coreConnection,
  migrations: {
    directory: coreMigrationsPath,
    extension: 'js',
    loadExtensions: ['.js'],
  },
  pool: {
    min: 2,
    max: 10,
  },
};

module.exports = config;
