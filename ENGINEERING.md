# BookShelf — Engineering Reference

> Living reference for decisions, conventions, and patterns. See `plan.md` for the original proposal and `specification.md` for product requirements.

---

## Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Runtime | Node.js (LTS) | |
| Language | TypeScript (strict mode) | End-to-end type safety |
| Framework | Express 4 | Minimal, explicit, battle-tested |
| Query builder | Knex.js | SQL control without ORM magic; migration system; multi-DB |
| SQLite driver | better-sqlite3 | Synchronous, fast, zero configuration |
| Validation | Zod | TypeScript-first, composable schemas, detailed errors |
| Test runner | Vitest | Native TS, Jest-compatible API, fast |
| HTTP test client | Supertest | Tests Express app without a port |
| Sanitization | sanitize-html | Strip HTML from text inputs |
| Dev execution | tsx | Fast TS execution without a compile step |

**No ORM.** Knex query builder is used directly. This keeps SQL readable and avoids hidden N+1 queries on complex aggregations (stats, book_count joins).

---

## Project Layout

```
src/
  app.ts              Express app factory (exported for testing, no listen call)
  server.ts           Process entry point — calls app.ts and binds to PORT
  db/
    client.ts         Knex singleton, exports `db`
    migrations/       Knex migration files (timestamped)
    seeds/            Development seed data
  errors/
    AppError.ts       AppError class + static factory methods
  middleware/
    contentType.ts    Enforce application/json on POST/PUT
    errorHandler.ts   Global Express error handler (must be last middleware)
    notFound.ts       404 fallback for unknown routes
  modules/
    authors/          Route → Controller → Service → Repository
    books/
    collections/
    search/
    stats/
  utils/
    asyncHandler.ts   Wraps async route handlers to forward errors to next()
    isbn.ts           ISBN-13 check digit validation
    pagination.ts     Shared pagination helpers
    sanitize.ts       Text trimming + HTML stripping
tests/
  unit/               Pure logic tests, no DB
  integration/        Supertest against real in-memory SQLite
    setup.ts          Migration + clear helpers imported by each test file
```

Each module is self-contained with this fixed file set:
```
{entity}.types.ts      TypeScript interfaces for DB rows and DTOs
{entity}.schema.ts     Zod schemas + inferred input types
{entity}.repository.ts DB queries only — no business logic
{entity}.service.ts    Business logic, calls repository, throws AppError
{entity}.controller.ts Parse request, call service, format response
{entity}.routes.ts     Express Router, applies middleware per-route
```

---

## Architecture: Request Flow

```
HTTP Request
  ↓
Express Router         (matches path + method)
  ↓
contentType middleware  (POST/PUT only: enforces application/json)
  ↓
Controller             (Zod parse → call service → res.json)
  ↓
Service                (business rules, throws AppError on violation)
  ↓
Repository             (Knex queries, returns typed rows)
  ↓
SQLite (better-sqlite3)
```

**Rule:** Services never touch `req`/`res`. Repositories never contain business logic. Controllers never query the database.

---

## Error Handling

### AppError

All expected errors are thrown as `AppError` instances. Static factories:

```ts
AppError.notFound('Author', id)       // 404 NOT_FOUND
AppError.conflict('ISBN already...')   // 409 CONFLICT
AppError.dependencyExists('...')       // 409 DEPENDENCY_EXISTS
AppError.validation(details)           // 422 VALIDATION_ERROR
AppError.badRequest('...')             // 400 BAD_REQUEST
AppError.internal()                    // 500 INTERNAL_ERROR
```

### Global Error Handler (`src/middleware/errorHandler.ts`)

Registered last in `app.ts`. Handles three cases:

1. `AppError` → structured JSON using `err.code`, `err.statusCode`, `err.details`
2. `ZodError` → converts to `VALIDATION_ERROR` with per-field `details` array
3. Anything else → logs full error, returns generic `INTERNAL_ERROR` (no stack in response)

### asyncHandler

All async controllers are wrapped:

```ts
export const getAuthor = asyncHandler(async (req, res) => {
  // any thrown error is forwarded to next() and caught by errorHandler
});
```

Never use `try/catch` in controllers. Let errors propagate to the global handler.

---

## Validation Contract

- Validation runs in the **controller**, before calling the service.
- Use `Schema.parse(req.body)` — throws `ZodError` on failure, caught by `errorHandler`.
- Services receive **already-validated** typed inputs. They do not re-validate.
- All text fields are **sanitized** (trim + strip HTML) in the **service**, after validation but before persistence.
- Allowed sort fields and filter values are **whitelisted in Zod schemas**, never passed raw from query strings to SQL.

### Response Envelope

All responses follow the spec envelope:

```ts
// Single resource
res.json({ data: entity })

// List
res.json({ data: rows, meta: { page, per_page, total_items, total_pages } })

// Error (via errorHandler, not in controllers)
res.status(n).json({ error: { code, message, details? } })
```

---

## Database Conventions

- **SQLite** for v1. Knex abstraction means PostgreSQL is a config change.
- **Foreign keys** must be enabled per-connection: `PRAGMA foreign_keys = ON`. Set in `knexfile.ts` via `afterCreate`.
- **Timestamps** stored as ISO 8601 strings (`TEXT`). SQLite has no native DATETIME. Knex `knex.fn.now()` provides this in migrations.
- **Booleans** stored as `0`/`1` (SQLite convention). Repository layer converts to/from JS `boolean`.
- **`updated_at`** is set by the application, not DB triggers, to keep Knex portable across databases.
- **`created_at`** and **`date_added`** are set once on insert and never modified.

### Migration Naming

```
YYYYMMDDNNNNNN_description.ts
e.g. 20260401000001_create_authors.ts
```

Run migrations with: `npm run migrate`

### book_count

Never stored. Always computed via `COUNT + LEFT JOIN` or subquery in the repository. Example:

```sql
SELECT a.*, COUNT(b.id) AS book_count
FROM authors a
LEFT JOIN books b ON b.author_id = a.id
GROUP BY a.id
```

### Collection Position Management

Managed transactionally:
- **Add:** `MAX(position) + 1`, default to `1` if collection is empty.
- **Remove:** After delete, `UPDATE ... SET position = position - 1 WHERE position > ?`.
- **Reorder:** Validate incoming `book_ids` is exact set match → bulk update positions in transaction.

---

## Testing Conventions

### Unit tests (`tests/unit/`)

Pure functions only. No database, no Express, no mocks of internal modules. Test inputs → outputs directly:
- ISBN check digit algorithm
- Rating increment validation
- Pagination math
- Position recalculation logic

### Integration tests (`tests/integration/`)

Each test file:
1. Imports `setup.ts` helpers
2. Uses a **real in-memory SQLite DB** (`:memory:` via `NODE_ENV=test` in knexfile)
3. Runs `migrate.latest()` in `beforeAll`
4. Calls `clearTables()` in `beforeEach`
5. Sends requests via Supertest against `createApp()`

Vitest runs each test file in a separate worker — each gets a fresh module instance (fresh DB). No test interference.

```ts
// Pattern for every integration test file
const app = createApp();

beforeAll(async () => { await setupDb(); });
afterAll(async () => { await teardownDb(); });
beforeEach(async () => { await clearTables(); });
```

**Never mock the database in integration tests.**

---

## Code Conventions

### Naming

- Files: `kebab-case` → `author.service.ts`
- Functions: `camelCase` → `listAuthors`
- Types/interfaces: `PascalCase` → `AuthorWithBookCount`
- DB columns: `snake_case` (matches the database)
- Zod schemas: `PascalCase` + `Schema` suffix → `CreateAuthorSchema`

### Async

All route handlers use `asyncHandler`. Never use `.catch()` on promises in controllers. Never swallow errors silently.

### Partial Updates

PUT endpoints use `.partial()` Zod schemas. Repositories only update fields that are **present in the request body** — checked via `key in data`, not truthiness. This allows explicit `null` values.

### ID Parsing

Route parameters are always strings. Parse with `parseInt(req.params.id, 10)` at the controller level before passing to the service.

---

## Running Locally

```bash
# Install
npm install

# Run migrations + seed
npm run migrate
npm run seed

# Start dev server (hot reload)
npm run dev

# Run all tests
npm test

# Unit only / integration only
npm run test:unit
npm run test:integration

# Lint
npm run lint
```

Environment variables (copy `.env.example` → `.env`):

```
NODE_ENV=development
PORT=3000
DB_PATH=./data/bookshelf.db
```

The `data/` directory is git-ignored. It is created automatically when `better-sqlite3` opens the file.

---

## Key Implementation Notes

### ISBN-13 Validation

Algorithm in `src/utils/isbn.ts`:
1. Strip non-digit characters
2. Assert exactly 13 digits remain
3. Alternating weights: digits at even indices × 1, odd indices × 3
4. Sum must be divisible by 10

### Statistics

All stat queries run in parallel via `Promise.all` in `stats.repository.ts`. Each query is small and focused. Results assembled in the controller (no service layer for stats — no business logic beyond the queries).

### Sanitization

`sanitizeObject()` in `src/utils/sanitize.ts` applies to all DTO inputs in services. It trims whitespace and strips HTML from every string field. Applied before persistence, after validation.

### Search

Uses SQLite `LIKE '%query%'` for v1. The plan includes FTS5 virtual tables for a future migration if performance is needed. The search endpoint groups results by type and supports the `type` filter to restrict results.

### Future-Proofing

- Multi-author: add `book_authors` join table; the `author_id` FK on books is kept for migration path
- Auth: router has a slot for JWT middleware — insert before protected routes
- The response envelope shape is stable across all current and planned endpoints
