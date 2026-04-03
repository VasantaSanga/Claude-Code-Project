import type { Knex } from 'knex';
import dotenv from 'dotenv';
dotenv.config();

const config: Record<string, Knex.Config> = {
  development: {
    client: 'better-sqlite3',
    connection: { filename: process.env.DB_PATH ?? './data/bookshelf.db' },
    useNullAsDefault: true,
    migrations: { directory: './src/db/migrations', extension: 'ts' },
    seeds: { directory: './src/db/seeds', extension: 'ts' },
    pool: {
      afterCreate: (conn: any, done: any) => {
        conn.pragma('foreign_keys = ON');
        done(null, conn);
      },
    },
  },
  test: {
    client: 'better-sqlite3',
    connection: ':memory:',
    useNullAsDefault: true,
    migrations: { directory: './src/db/migrations', extension: 'ts' },
    pool: {
      afterCreate: (conn: any, done: any) => {
        conn.pragma('foreign_keys = ON');
        done(null, conn);
      },
    },
  },
  production: {
    client: 'better-sqlite3',
    connection: { filename: process.env.DB_PATH ?? './data/bookshelf.db' },
    useNullAsDefault: true,
    migrations: { directory: './dist/db/migrations' },
    pool: {
      afterCreate: (conn: any, done: any) => {
        conn.pragma('foreign_keys = ON');
        done(null, conn);
      },
    },
  },
};

export default config;
