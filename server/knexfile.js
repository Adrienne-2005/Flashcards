// @type { Object.<string, import("knex").Knex.Config> }
import 'dotenv/config';

const databaseURL = process.env.DATABASE_URL;

if (!databaseURL) {
    throw new Error('SYSTEM ERROR :: Missing DATABASE_URL in server/.env')
}

const config = {
  development: {
    client: 'pg',
    connection: databaseURL,
    pool: {
      min: 0,
      max: 10,
    },
    migrations: {
      directory: './db/migrations',
      tableName: 'knex_migrations',
      extension: 'js',
      loadExtensions: ['.js'],
    },
    seeds: {
      directory: './db/seeds',
      extension: 'js',
      loadExtensions: ['.js'],
    },
  },
};

export default config;
