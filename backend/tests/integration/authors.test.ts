import request from 'supertest';
import { createApp } from '../../src/app';
import { db } from '../../src/db/client';
import { clearTables, setupDb, teardownDb } from './setup';

const app = createApp();

beforeAll(async () => { await setupDb(); });
afterAll(async () => { await teardownDb(); });
beforeEach(async () => { await clearTables(); });

// ── helpers ─────────────────────────────────────────────────────────────────

async function createAuthor(overrides: Record<string, unknown> = {}) {
  const res = await request(app)
    .post('/api/authors')
    .set('Content-Type', 'application/json')
    .send({ first_name: 'Jane', last_name: 'Austen', ...overrides });
  return res;
}

async function createBook(authorId: number, overrides: Record<string, unknown> = {}) {
  const now = new Date().toISOString();
  const [id] = await db('books').insert({
    title: 'Test Book',
    author_id: authorId,
    genre: 'Fiction',
    language: 'en',
    read_status: 'unread',
    date_added: now,
    created_at: now,
    updated_at: now,
    ...overrides,
  });
  return id as number;
}

// ── GET /api/authors ─────────────────────────────────────────────────────────

describe('GET /api/authors', () => {
  it('returns 200 with empty data when no authors', async () => {
    const res = await request(app).get('/api/authors');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
    expect(res.body.meta.total_items).toBe(0);
  });

  it('returns authors with book_count', async () => {
    const { body: { data: author } } = await createAuthor();
    await createBook(author.id);

    const res = await request(app).get('/api/authors');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].book_count).toBe(1);
  });

  it('paginates correctly', async () => {
    await createAuthor({ last_name: 'Alpha' });
    await createAuthor({ last_name: 'Beta' });
    await createAuthor({ last_name: 'Gamma' });

    const res = await request(app).get('/api/authors?page=2&per_page=2');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.meta.page).toBe(2);
    expect(res.body.meta.per_page).toBe(2);
    expect(res.body.meta.total_items).toBe(3);
    expect(res.body.meta.total_pages).toBe(2);
  });

  it('returns empty data for page beyond total (not an error)', async () => {
    await createAuthor();
    const res = await request(app).get('/api/authors?page=99');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
  });

  it('returns 422 for page=0', async () => {
    const res = await request(app).get('/api/authors?page=0');
    expect(res.status).toBe(422);
  });

  it('returns 422 for per_page=0', async () => {
    const res = await request(app).get('/api/authors?per_page=0');
    expect(res.status).toBe(422);
  });

  it('returns 422 for per_page=101', async () => {
    const res = await request(app).get('/api/authors?per_page=101');
    expect(res.status).toBe(422);
  });

  it('filters by search (case-insensitive, partial match on first_name)', async () => {
    await createAuthor({ first_name: 'Gabriel', last_name: 'Marquez' });
    await createAuthor({ first_name: 'Jane', last_name: 'Austen' });

    const res = await request(app).get('/api/authors?search=gabri');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].first_name).toBe('Gabriel');
  });

  it('filters by search on last_name', async () => {
    await createAuthor({ first_name: 'Gabriel', last_name: 'Marquez' });
    await createAuthor({ first_name: 'Jane', last_name: 'Austen' });

    const res = await request(app).get('/api/authors?search=aust');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].last_name).toBe('Austen');
  });

  it('sorts by last_name asc (default)', async () => {
    await createAuthor({ last_name: 'Zola' });
    await createAuthor({ last_name: 'Austen' });

    const res = await request(app).get('/api/authors?sort_by=last_name&sort_order=asc');
    expect(res.status).toBe(200);
    expect(res.body.data[0].last_name).toBe('Austen');
    expect(res.body.data[1].last_name).toBe('Zola');
  });

  it('sorts by last_name desc', async () => {
    await createAuthor({ last_name: 'Zola' });
    await createAuthor({ last_name: 'Austen' });

    const res = await request(app).get('/api/authors?sort_by=last_name&sort_order=desc');
    expect(res.status).toBe(200);
    expect(res.body.data[0].last_name).toBe('Zola');
  });

  it('sorts by book_count', async () => {
    const { body: { data: a1 } } = await createAuthor({ last_name: 'Few' });
    const { body: { data: a2 } } = await createAuthor({ last_name: 'Many' });
    await createBook(a2.id);
    await createBook(a2.id, { title: 'Book 2' });

    const res = await request(app).get('/api/authors?sort_by=book_count&sort_order=desc');
    expect(res.status).toBe(200);
    expect(res.body.data[0].id).toBe(a2.id);
    expect(res.body.data[0].book_count).toBe(2);
    expect(res.body.data[1].book_count).toBe(0);
  });

  it('sorts by first_name', async () => {
    await createAuthor({ first_name: 'Zara' });
    await createAuthor({ first_name: 'Alice' });

    const res = await request(app).get('/api/authors?sort_by=first_name&sort_order=asc');
    expect(res.status).toBe(200);
    expect(res.body.data[0].first_name).toBe('Alice');
  });

  it('sorts by created_at', async () => {
    await createAuthor({ last_name: 'First' });
    await createAuthor({ last_name: 'Second' });

    const res = await request(app).get('/api/authors?sort_by=created_at&sort_order=asc');
    expect(res.status).toBe(200);
    expect(res.body.data[0].last_name).toBe('First');
  });
});

// ── GET /api/authors/:id ─────────────────────────────────────────────────────

describe('GET /api/authors/:id', () => {
  it('returns 200 with author, book_count, and recent_books', async () => {
    const { body: { data: author } } = await createAuthor();
    const res = await request(app).get(`/api/authors/${author.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(author.id);
    expect(res.body.data.book_count).toBe(0);
    expect(res.body.data.recent_books).toEqual([]);
  });

  it('includes recent_books (last 5) ordered by date_added desc', async () => {
    const { body: { data: author } } = await createAuthor();

    for (let i = 1; i <= 7; i++) {
      const date = new Date(2024, 0, i).toISOString();
      await createBook(author.id, { title: `Book ${i}`, date_added: date, created_at: date, updated_at: date });
    }

    const res = await request(app).get(`/api/authors/${author.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.recent_books).toHaveLength(5);
    expect(res.body.data.recent_books[0].title).toBe('Book 7');
    expect(res.body.data.recent_books[4].title).toBe('Book 3');
    expect(res.body.data.book_count).toBe(7);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).get('/api/authors/9999');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });
});

// ── POST /api/authors ────────────────────────────────────────────────────────

describe('POST /api/authors', () => {
  it('creates an author and returns 201', async () => {
    const res = await createAuthor({
      first_name: 'Gabriel',
      last_name: 'Marquez',
      birth_year: 1927,
      death_year: 2014,
      bio: 'Colombian novelist',
      website: 'https://example.com',
    });
    expect(res.status).toBe(201);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.first_name).toBe('Gabriel');
    expect(res.body.data.last_name).toBe('Marquez');
    expect(res.body.data.birth_year).toBe(1927);
    expect(res.body.data.book_count).toBe(0);
  });

  it('returns 422 when first_name is missing', async () => {
    const res = await request(app)
      .post('/api/authors')
      .set('Content-Type', 'application/json')
      .send({ last_name: 'Austen' });
    expect(res.status).toBe(422);
  });

  it('returns 422 when last_name is missing', async () => {
    const res = await request(app)
      .post('/api/authors')
      .set('Content-Type', 'application/json')
      .send({ first_name: 'Jane' });
    expect(res.status).toBe(422);
  });

  it('returns 422 when first_name is empty string', async () => {
    const res = await createAuthor({ first_name: '', last_name: 'Austen' });
    expect(res.status).toBe(422);
  });

  it('returns 422 when last_name exceeds 100 chars', async () => {
    const res = await createAuthor({ last_name: 'A'.repeat(101) });
    expect(res.status).toBe(422);
  });

  it('returns 422 when bio exceeds 2000 chars', async () => {
    const res = await createAuthor({ bio: 'B'.repeat(2001) });
    expect(res.status).toBe(422);
  });

  it('returns 422 when birth_year is in the future', async () => {
    const res = await createAuthor({ birth_year: new Date().getFullYear() + 1 });
    expect(res.status).toBe(422);
  });

  it('returns 422 when death_year < birth_year', async () => {
    const res = await createAuthor({ birth_year: 1950, death_year: 1940 });
    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('accepts death_year === birth_year', async () => {
    const res = await createAuthor({ birth_year: 1950, death_year: 1950 });
    expect(res.status).toBe(201);
  });

  it('returns 422 when website is not a valid URL', async () => {
    const res = await createAuthor({ website: 'not-a-url' });
    expect(res.status).toBe(422);
  });

  it('allows optional fields to be null', async () => {
    const res = await createAuthor({ bio: null, birth_year: null, death_year: null, website: null });
    expect(res.status).toBe(201);
    expect(res.body.data.bio).toBeNull();
  });
});

// ── PUT /api/authors/:id ─────────────────────────────────────────────────────

describe('PUT /api/authors/:id', () => {
  it('returns 200 on full update', async () => {
    const { body: { data: author } } = await createAuthor();
    const res = await request(app)
      .put(`/api/authors/${author.id}`)
      .set('Content-Type', 'application/json')
      .send({ first_name: 'Updated', last_name: 'Name', birth_year: 1980 });
    expect(res.status).toBe(200);
    expect(res.body.data.first_name).toBe('Updated');
    expect(res.body.data.birth_year).toBe(1980);
  });

  it('returns 200 on partial update (only last_name)', async () => {
    const { body: { data: author } } = await createAuthor({ first_name: 'Jane', last_name: 'Austen' });
    const res = await request(app)
      .put(`/api/authors/${author.id}`)
      .set('Content-Type', 'application/json')
      .send({ last_name: 'Bronte' });
    expect(res.status).toBe(200);
    expect(res.body.data.last_name).toBe('Bronte');
    expect(res.body.data.first_name).toBe('Jane');
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app)
      .put('/api/authors/9999')
      .set('Content-Type', 'application/json')
      .send({ last_name: 'Ghost' });
    expect(res.status).toBe(404);
  });

  it('returns 422 when death_year < birth_year', async () => {
    const { body: { data: author } } = await createAuthor({ birth_year: 1950 });
    const res = await request(app)
      .put(`/api/authors/${author.id}`)
      .set('Content-Type', 'application/json')
      .send({ birth_year: 1950, death_year: 1940 });
    expect(res.status).toBe(422);
  });

  it('returns 422 when website is not a valid URL', async () => {
    const { body: { data: author } } = await createAuthor();
    const res = await request(app)
      .put(`/api/authors/${author.id}`)
      .set('Content-Type', 'application/json')
      .send({ website: 'bad-url' });
    expect(res.status).toBe(422);
  });
});

// ── DELETE /api/authors/:id ──────────────────────────────────────────────────

describe('DELETE /api/authors/:id', () => {
  it('returns 204 when author has no books', async () => {
    const { body: { data: author } } = await createAuthor();
    const res = await request(app).delete(`/api/authors/${author.id}`);
    expect(res.status).toBe(204);
  });

  it('returns 409 DEPENDENCY_EXISTS when author has books', async () => {
    const { body: { data: author } } = await createAuthor();
    await createBook(author.id);
    const res = await request(app).delete(`/api/authors/${author.id}`);
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('DEPENDENCY_EXISTS');
  });

  it('returns 204 after all books are removed', async () => {
    const { body: { data: author } } = await createAuthor();
    const bookId = await createBook(author.id);
    await db('books').where('id', bookId).delete();

    const res = await request(app).delete(`/api/authors/${author.id}`);
    expect(res.status).toBe(204);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).delete('/api/authors/9999');
    expect(res.status).toBe(404);
  });
});

// ── GET /api/authors/:id/books ───────────────────────────────────────────────

describe('GET /api/authors/:id/books', () => {
  it('returns 200 with empty array when author has no books', async () => {
    const { body: { data: author } } = await createAuthor();
    const res = await request(app).get(`/api/authors/${author.id}/books`);
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
    expect(res.body.meta.total_items).toBe(0);
  });

  it('returns paginated books for the author', async () => {
    const { body: { data: author } } = await createAuthor();
    await createBook(author.id, { title: 'Book A' });
    await createBook(author.id, { title: 'Book B' });

    const res = await request(app).get(`/api/authors/${author.id}/books?per_page=1&page=1`);
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.meta.total_items).toBe(2);
    expect(res.body.meta.total_pages).toBe(2);
  });

  it('returns 404 when author not found', async () => {
    const res = await request(app).get('/api/authors/9999/books');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('only returns books belonging to the requested author', async () => {
    const { body: { data: a1 } } = await createAuthor({ last_name: 'Author1' });
    const { body: { data: a2 } } = await createAuthor({ last_name: 'Author2' });
    await createBook(a1.id, { title: 'A1 Book' });
    await createBook(a2.id, { title: 'A2 Book' });

    const res = await request(app).get(`/api/authors/${a1.id}/books`);
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].title).toBe('A1 Book');
  });
});
