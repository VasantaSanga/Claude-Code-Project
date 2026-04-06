import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('books', (table) => {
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
    table.timestamp('date_added').notNullable().defaultTo(knex.fn.now());
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now());
  });

  await knex.schema.table('books', (table) => {
    table.index('author_id');
    table.index('genre');
    table.index('read_status');
    table.index('language');
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable('books');
}
