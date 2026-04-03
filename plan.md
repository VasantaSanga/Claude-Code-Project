# BookShelf — Engineering Plan

**Stack:** TypeScript · Node.js · Express
**Spec Version:** 1.0 · April 2026

---

## 1. Architecture Overview

The system follows a **layered architecture** with clear separation of concerns:

```
HTTP Request
    ↓
Router (route definitions)
    ↓
Middleware (validation, content-type enforcement)
    ↓
Controller (parse request, call service, format response)
    ↓
Service (business logic, orchestration)
    ↓
Repository (database queries, no business logic)
    ↓
Database (SQLite via Knex)
```

**Key design decisions:**
- No ORM — use **Knex.js** as a query builder for full SQL control and performance predictability
- SQLite for v1 (zero-config, file-based); the Knex abstraction makes switching to PostgreSQL straightforward later
- Custom error classes, not middleware-caught exceptions from frameworks
- Zod for schema validation — colocated with the route/controller that uses it
- No dependency injection framework — plain constructor injection for testability

---

## 2. Folder Structure

```
bookshelf/
├── src/
│   ├── app.ts                  # Express app factory (no listen call — for testing)
│   ├── server.ts               # Entry point: calls app.ts and starts listening
│   ├── db/
│   │   ├── client.ts           # Knex instance singleton
│   │   ├── migrations/         # Knex migration files (timestamped)
│   │   │   ├── 20260401_001_create_authors.ts
│   │   │   ├── 20260401_002_create_books.ts
│   │   │   └── 20260401_003_create_collections.ts
│   │   └── seeds/
│   │       └── 01_seed.ts      # Development seed data
│   ├── errors/
│   │   └── AppError.ts         # AppError class + typed error factory functions
│   ├── middleware/
│   │   ├── contentType.ts      # Enforce application/json on POST/PUT
│   │   ├── errorHandler.ts     # Global Express error handler
│   │   └── notFound.ts         # 404 catch-all for unknown routes
│   ├── modules/
│   │   ├── authors/
│   │   │   ├── author.types.ts         # TypeScript interfaces/types
│   │   │   ├── author.schema.ts        # Zod schemas for request validation
│   │   │   ├── author.repository.ts    # DB queries
│   │   │   ├── author.service.ts       # Business logic
│   │   │   ├── author.controller.ts    # Request/response handling
│   │   │   └── author.routes.ts        # Express router
│   │   ├── books/
│   │   │   ├── book.types.ts
│   │   │   ├── book.schema.ts
│   │   │   ├── book.repository.ts
│   │   │   ├── book.service.ts
│   │   │   ├── book.controller.ts
│   │   │   └── book.routes.ts
│   │   ├── collections/
│   │   │   ├── collection.types.ts
│   │   │   ├── collection.schema.ts
│   │   │   ├── collection.repository.ts
│   │   │   ├── collection.service.ts
│   │   │   ├── collection.controller.ts
│   │   │   └── collection.routes.ts
│   │   ├── search/
│   │   │   ├── search.schema.ts
│   │   │   ├── search.service.ts
│   │   │   ├── search.controller.ts
│   │   │   └── search.routes.ts
│   │   └── stats/
│   │       ├── stats.repository.ts
│   │       ├── stats.controller.ts
│   │       └── stats.routes.ts
│   └── utils/
│       ├── isbn.ts             # ISBN-13 check digit validation
│       ├── pagination.ts       # Shared pagination helpers
│       └── sanitize.ts         # Trim/strip HTML from text inputs
├── tests/
│   ├── unit/
│   │   ├── isbn.test.ts
│   │   ├── pagination.test.ts
│   │   ├── author.service.test.ts
│   │   ├── book.service.test.ts
│   │   └── collection.service.test.ts
│   └── integration/
│       ├── setup.ts            # DB setup/teardown helpers for tests
│       ├── authors.test.ts
│       ├── books.test.ts
│       ├── collections.test.ts
│       ├── search.test.ts
│       └── stats.test.ts
├── knexfile.ts
├── tsconfig.json
├── package.json
└── .env.example
```

---

## 3. Libraries

| Purpose | Library | Rationale |
|---------|---------|-----------|
| HTTP framework | `express` | Mature, well-understood, minimal magic |
| TypeScript | `typescript`, `ts-node`, `tsx` | Static typing throughout |
| DB query builder | `knex` | Composable queries, migration system, multi-DB support |
| SQLite driver | `better-sqlite3` | Synchronous, fast, no async driver complexity |
| Validation | `zod` | TypeScript-first, composable, great error messages |
| Test runner | `vitest` | Fast, native TS support, compatible with Jest API |
| HTTP testing | `supertest` | Integration tests against Express app without a port |
| Input sanitization | `sanitize-html` | Strip HTML from text fields |
| Env config | `dotenv` | Standard `.env` loading |
| Dev/build | `tsx` (dev), `tsc` (build) | Fast TS execution in development |
| Linting | `eslint` + `@typescript-eslint` | Code quality |

**No heavy ORMs** (no Prisma, TypeORM) — Knex gives enough abstraction without obscuring SQL. This is intentional for performance control on complex queries (stats, search, book_count joins).

---

## 4. Patterns

### 4.1 Response Envelope

A shared helper formats all responses:

```ts
// Successful single resource
res.json({ data: author })

// Successful list
res.json({ data: authors, meta: { page, per_page, total_items, total_pages } })

// Error (via error handler middleware)
res.status(code).json({ error: { code, message, details? } })
```

### 4.2 Validation Pattern

Each module has a `*.schema.ts` with Zod schemas. Controllers call `schema.parse()` and throw `AppError.validation()` on failure. Validation always runs before the service layer.

```ts
// author.schema.ts
export const CreateAuthorSchema = z.object({
  first_name: z.string().min(1).max(100),
  last_name: z.string().min(1).max(100),
  bio: z.string().max(2000).optional(),
  birth_year: z.number().int().max(currentYear()).optional(),
  death_year: z.number().int().optional(),
  website: z.string().url().optional(),
}).refine(/* death_year >= birth_year check */);
```

### 4.3 Partial Updates

PUT endpoints support partial updates. Zod schemas use `.partial()` for update schemas. The repository only sets fields that are explicitly present in the request body (checked via `key in body`, not truthiness).

### 4.4 Pagination

A shared `pagination.ts` utility parses and validates `page`/`per_page` from query params, returns defaults, and rejects invalid values (page < 1, per_page < 1 or > 100). Repositories accept `{ page, perPage }` and return `{ rows, total }`.

### 4.5 Sorting

Each list repository accepts `{ sortBy, sortOrder }`. Allowed sort fields are whitelisted per module (not passed raw from query string) to prevent SQL injection.

### 4.6 Text Sanitization

A `sanitize.ts` utility trims whitespace and strips HTML tags from all string inputs. Applied in services before persistence, not in controllers.

---

## 5. Error Handling

### 5.1 AppError Class

```ts
class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,       // e.g. "NOT_FOUND"
    public readonly message: string,
    public readonly details?: Array<{ field: string; message: string }>
  ) { super(message); }
}

// Factory helpers
AppError.notFound(resource: string, id: unknown): AppError
AppError.conflict(message: string): AppError
AppError.dependencyExists(message: string): AppError
AppError.validation(details: ValidationDetail[]): AppError
AppError.badRequest(message: string): AppError
```

### 5.2 Global Error Handler Middleware

Registered last in `app.ts`. Catches all errors thrown from controllers/services:

- If `err instanceof AppError` → format and return the structured error response
- If `err instanceof ZodError` → convert to `VALIDATION_ERROR` with field details
- Otherwise → log full error, return generic `INTERNAL_ERROR` (no stack trace in response)

### 5.3 Async Controller Wrapper

All async route handlers are wrapped to catch unhandled promise rejections and forward to `next(err)`:

```ts
const asyncHandler = (fn: RequestHandler): RequestHandler =>
  (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
```

### 5.4 Content-Type Enforcement

A middleware on POST/PUT routes checks `Content-Type: application/json`. If missing or wrong → `AppError.badRequest()`.

---

## 6. Database Design

### 6.1 Schema

**`authors`**
```sql
CREATE TABLE authors (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name  TEXT NOT NULL,
  last_name   TEXT NOT NULL,
  bio         TEXT,
  birth_year  INTEGER,
  death_year  INTEGER,
  website     TEXT,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
```

**`books`**
```sql
CREATE TABLE books (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  title           TEXT NOT NULL,
  isbn            TEXT UNIQUE,
  author_id       INTEGER NOT NULL REFERENCES authors(id),
  published_year  INTEGER,
  genre           TEXT NOT NULL,
  description     TEXT,
  page_count      INTEGER,
  language        TEXT NOT NULL DEFAULT 'en',
  rating          REAL,
  read_status     TEXT NOT NULL DEFAULT 'unread',
  date_added      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  created_at      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
```

**`collections`**
```sql
CREATE TABLE collections (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL UNIQUE,
  description TEXT,
  is_public   INTEGER NOT NULL DEFAULT 0,   -- SQLite boolean
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
```

**`collection_books`** (join table with ordering)
```sql
CREATE TABLE collection_books (
  collection_id  INTEGER NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  book_id        INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  position       INTEGER NOT NULL,
  PRIMARY KEY (collection_id, book_id)
);
CREATE INDEX idx_collection_books_collection ON collection_books(collection_id, position);
```

### 6.2 Indexes

```sql
CREATE INDEX idx_books_author_id ON books(author_id);
CREATE INDEX idx_books_genre     ON books(genre);
CREATE INDEX idx_books_read_status ON books(read_status);
CREATE INDEX idx_books_language  ON books(language);
-- Full-text search (SQLite FTS5 virtual table)
CREATE VIRTUAL TABLE books_fts USING fts5(title, description, isbn, content='books', content_rowid='id');
CREATE VIRTUAL TABLE authors_fts USING fts5(first_name, last_name, bio, content='authors', content_rowid='id');
CREATE VIRTUAL TABLE collections_fts USING fts5(name, description, content='collections', content_rowid='id');
```

FTS5 triggers keep the virtual tables in sync on insert/update/delete.

### 6.3 Notes

- SQLite stores booleans as `0`/`1` — the repository layer converts to/from JS booleans
- Timestamps stored as ISO 8601 strings (SQLite has no native DATETIME type)
- Foreign key enforcement must be enabled per-connection: `PRAGMA foreign_keys = ON`
- `updated_at` is set by the application layer (not DB triggers) to keep Knex portable

---

## 7. Testing Strategy

### 7.1 Unit Tests (`tests/unit/`)

Pure logic with no DB dependency. Mock nothing database-related — these functions take inputs and return outputs:

| File | What's tested |
|------|---------------|
| `isbn.test.ts` | Valid ISBN-13, invalid check digit, non-13-digit strings, edge cases |
| `pagination.test.ts` | Default values, invalid page/per_page, boundary values |
| `book.service.test.ts` | Rating increment validation, genre whitelist, read_status values |
| `collection.service.test.ts` | Position recalculation, reorder validation (same set of IDs) |

### 7.2 Integration Tests (`tests/integration/`)

Each test file uses a **real SQLite in-memory database** (`:memory:`). `setup.ts` runs migrations before each test suite and resets data between tests. Supertest sends requests to the Express app without a live server port.

```ts
// tests/integration/setup.ts
import { createApp } from '../../src/app';
import { db } from '../../src/db/client';

beforeAll(async () => { await db.migrate.latest(); });
afterEach(async () => { await db.raw('DELETE FROM collection_books; DELETE FROM books; DELETE FROM authors; DELETE FROM collections;'); });
afterAll(async () => { await db.destroy(); });
```

**Coverage per module:**

- **Authors:** CRUD happy paths, search filter, sort options, pagination, delete-with-books blocked (409), delete-after-books-removed (204), book_count in list and detail, recent_books in detail
- **Books:** CRUD happy paths, all filters individually and combined, all sort fields, ISBN validation (valid/invalid check digit/duplicate/non-13-digit), rating validation (0–5 in 0.5 steps), delete cascades to collection_books
- **Collections:** CRUD happy paths, unique name enforcement, add book (happy path, duplicate, book not found), remove book (positions stay contiguous), reorder (valid, mismatched set, duplicates in array), delete keeps books
- **Search:** Returns all types by default, `type` filter limits results, min 2 char enforcement, special characters (unicode), pagination
- **Stats:** Correct counts with empty DB, correct aggregations with seed-like data, average_rating excludes unrated books, top_authors returns max 10, books_by_year limited to last 10 years

### 7.3 Specific Mandated Scenarios (from spec §7.2)

All 8 scenarios from the spec are covered as named `describe` blocks in the relevant integration test files, making them easy to locate.

### 7.4 Test Configuration

```ts
// vitest.config.ts
export default {
  test: {
    environment: 'node',
    globals: true,
    setupFiles: ['tests/integration/setup.ts'],  // per integration suite
  }
}
```

Run unit and integration tests separately:
```
npm run test:unit        # vitest run tests/unit
npm run test:integration # vitest run tests/integration
npm run test             # both
```

---

## 8. Key Implementation Notes

### ISBN-13 Validation

Implement the check digit algorithm in `src/utils/isbn.ts`:
1. Strip non-digits
2. Assert exactly 13 digits
3. Multiply alternating digits by 1 and 3, sum them
4. Check digit makes the total a multiple of 10

### Collection Position Management

- **Add book:** `SELECT MAX(position) FROM collection_books WHERE collection_id = ?`, new position = max + 1 (or 1 if empty). Done in a transaction.
- **Remove book:** After delete, `UPDATE collection_books SET position = position - 1 WHERE collection_id = ? AND position > ?`. Done in a transaction.
- **Reorder:** Validate that the incoming `book_ids` array is an exact match (same set, no duplicates) against current members. Then bulk-update positions in a transaction.

### book_count on Author

Computed via a subquery / LEFT JOIN in the repository, not stored. For the list endpoint this is a single query with a join:

```sql
SELECT a.*, COUNT(b.id) as book_count
FROM authors a
LEFT JOIN books b ON b.author_id = a.id
GROUP BY a.id
```

### Statistics Query

All stats are fetched in parallel (Promise.all) from separate focused queries, then assembled in the service. This avoids one giant query and keeps each query readable.

### Future-Proofing

- The `author_id` FK on `books` is a single column now; multi-author support would add a `book_authors` join table without breaking the existing column (kept for migration path)
- Auth middleware slot already exists as a no-op in the router — insert JWT/session checks there for multi-user support
- The response envelope (`data`, `meta`) is stable and won't change shape for new features

---

## 9. Development Scripts

```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "migrate": "knex migrate:latest",
    "migrate:rollback": "knex migrate:rollback",
    "seed": "knex seed:run",
    "test": "vitest run",
    "test:unit": "vitest run tests/unit",
    "test:integration": "vitest run tests/integration",
    "test:watch": "vitest",
    "lint": "eslint src tests"
  }
}
```

---

## 10. Environment Variables

```
NODE_ENV=development
PORT=3000
DB_PATH=./data/bookshelf.db      # ignored in test (uses :memory:)
```
