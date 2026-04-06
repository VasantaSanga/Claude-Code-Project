import { db } from '../../db/client';
import { buildPaginationMeta, getOffset, PaginatedResult } from '../../utils/pagination';
import {
  AuthorRow,
  BookSummary,
  CreateAuthorInput,
  ListAuthorBooksQuery,
  ListAuthorsQuery,
  UpdateAuthorInput,
} from './author.types';

function applySearch<T extends ReturnType<typeof db>>(query: T, search?: string): T {
  if (search) {
    const pattern = `%${search}%`;
    query.where(function () {
      this.whereLike('first_name', pattern).orWhereLike('last_name', pattern);
    });
  }
  return query;
}

export async function findAll(query: ListAuthorsQuery): Promise<PaginatedResult<AuthorRow>> {
  const { page, per_page, sort_by, sort_order, search } = query;
  const offset = getOffset(page, per_page);

  // sort_by and sort_order are both validated by Zod (enum), safe to interpolate
  const orderByClause =
    sort_by === 'book_count' ? `COUNT(b.id) ${sort_order}` : `a.${sort_by} ${sort_order}`;

  const dataQuery = applySearch(
    db('authors as a').leftJoin('books as b', 'b.author_id', 'a.id').groupBy('a.id'),
    search
  )
    .select('a.*', db.raw('COUNT(b.id) as book_count'))
    .orderByRaw(orderByClause)
    .limit(per_page)
    .offset(offset);

  // Count query: just count matching authors (no JOIN needed for count)
  const countQuery = applySearch(db('authors'), search).count('* as total').first();

  const [rows, countResult] = await Promise.all([dataQuery, countQuery]);

  const total = Number((countResult as { total: number } | undefined)?.total ?? 0);
  return { data: rows as AuthorRow[], meta: buildPaginationMeta(page, per_page, total) };
}

export async function findById(id: number): Promise<AuthorRow | undefined> {
  const row = await db('authors as a')
    .leftJoin('books as b', 'b.author_id', 'a.id')
    .select('a.*', db.raw('COUNT(b.id) as book_count'))
    .where('a.id', id)
    .groupBy('a.id')
    .first();
  return row as AuthorRow | undefined;
}

export async function findRecentBooks(authorId: number): Promise<BookSummary[]> {
  return db('books')
    .select('id', 'title', 'genre', 'published_year', 'date_added')
    .where('author_id', authorId)
    .orderBy('date_added', 'desc')
    .limit(5) as Promise<BookSummary[]>;
}

export async function create(data: CreateAuthorInput): Promise<AuthorRow> {
  const now = new Date().toISOString();
  const [id] = await db('authors').insert({
    ...data,
    created_at: now,
    updated_at: now,
  });
  return findById(id) as Promise<AuthorRow>;
}

export async function update(id: number, data: UpdateAuthorInput): Promise<AuthorRow> {
  await db('authors')
    .where('id', id)
    .update({ ...data, updated_at: new Date().toISOString() });
  return findById(id) as Promise<AuthorRow>;
}

export async function remove(id: number): Promise<void> {
  await db('authors').where('id', id).delete();
}

export async function countBooks(authorId: number): Promise<number> {
  const result = await db('books').where('author_id', authorId).count('* as count').first();
  return Number((result as { count: number }).count);
}

export async function findBooksByAuthor(
  authorId: number,
  query: ListAuthorBooksQuery
): Promise<PaginatedResult<Record<string, unknown>>> {
  const { page, per_page, sort_by, sort_order } = query;
  const offset = getOffset(page, per_page);

  const [rows, countResult] = await Promise.all([
    db('books').where('author_id', authorId).orderBy(sort_by, sort_order).limit(per_page).offset(offset),
    db('books').where('author_id', authorId).count('* as total').first(),
  ]);

  const total = Number((countResult as { total: number }).total);
  return { data: rows, meta: buildPaginationMeta(page, per_page, total) };
}
