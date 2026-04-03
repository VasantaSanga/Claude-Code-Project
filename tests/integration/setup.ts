import { db } from '../../src/db/client';

export async function setupDb(): Promise<void> {
  const hasAuthors = await db.schema.hasTable('authors');
  if (!hasAuthors) {
    await db.schema.createTable('authors', (table) => {
      table.increments('id').primary();
      table.string('first_name', 100).notNullable();
      table.string('last_name', 100).notNullable();
      table.text('bio').nullable();
      table.integer('birth_year').nullable();
      table.integer('death_year').nullable();
      table.string('website').nullable();
      table.timestamp('created_at').notNullable().defaultTo(db.fn.now());
      table.timestamp('updated_at').notNullable().defaultTo(db.fn.now());
    });
  }

  const hasBooks = await db.schema.hasTable('books');
  if (!hasBooks) {
    await db.schema.createTable('books', (table) => {
      table.increments('id').primary();
      table.string('title', 300).notNullable();
      table.string('isbn', 13).nullable().unique();
      table.integer('author_id').notNullable().references('id').inTable('authors');
      table.integer('published_year').nullable();
      table.string('genre').notNullable();
      table.text('description').nullable();
      table.integer('page_count').nullable();
      table.string('language', 2).notNullable().defaultTo('en');
      table.float('rating').nullable();
      table.string('read_status').notNullable().defaultTo('unread');
      table.timestamp('date_added').notNullable().defaultTo(db.fn.now());
      table.timestamp('created_at').notNullable().defaultTo(db.fn.now());
      table.timestamp('updated_at').notNullable().defaultTo(db.fn.now());
    });
  }
}

export async function teardownDb(): Promise<void> {
  await db.destroy();
}

export async function clearTables(): Promise<void> {
  await db.raw('DELETE FROM books');
  await db.raw('DELETE FROM authors');
}
