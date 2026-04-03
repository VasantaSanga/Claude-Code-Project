# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**BookShelf** — a personal library management REST API. See `specification.md` for product requirements and `plan.md` for the full engineering proposal.

## Commands

```bash
# Development
npm run dev              # tsx watch — hot reload, no compile step
npm run build            # tsc — compile to dist/
npm start                # run compiled output

# Database
npm run migrate          # run pending Knex migrations
npm run migrate:rollback # roll back last migration batch
npm run seed             # run seed files (development data)

# Testing
npm test                 # all tests (unit + integration)
npm run test:unit        # tests/unit/ only
npm run test:integration # tests/integration/ only
npm run test:watch       # vitest watch mode

# Run a single test file
npx vitest run tests/unit/isbn.test.ts
npx vitest run tests/integration/authors.test.ts

# Run tests matching a name pattern
npx vitest run -t "ISBN validation"

npm run lint             # eslint src + tests
```

## Architecture

The project follows a strict **layered architecture**: Router → Middleware → Controller → Service → Repository → Knex → SQLite.

**Rules that must be preserved:**
- Controllers never query the database directly.
- Services never touch `req`/`res`.
- Repositories contain no business logic.
- All async controllers are wrapped with `asyncHandler` — never use `try/catch` in controllers. Errors propagate to the global `errorHandler` middleware.

### Error handling

All expected errors are thrown as `AppError` instances using static factories:

```ts
AppError.notFound('Author', id)      // 404
AppError.conflict('...')              // 409
AppError.dependencyExists('...')      // 409
AppError.validation(details)          // 422  — details is { field, message }[]
AppError.badRequest('...')            // 400
```

`ZodError` thrown by `Schema.parse()` in controllers is automatically caught by the global handler and converted to a `VALIDATION_ERROR` response. Never call `safeParse` in controllers.

### Validation & sanitization

- Zod schemas live in `{entity}.schema.ts` alongside the module.
- Controllers call `Schema.parse(req.body)` — services receive already-validated input.
- Text sanitization (trim + strip HTML) happens in services via `sanitizeObject()` from `src/utils/sanitize.ts`, before persistence.
- Allowed sort fields and enum filters are **whitelisted in Zod schemas**, never interpolated raw from query strings.

### Response envelope

Every response must follow the spec envelope:

```ts
res.json({ data: entity })                           // single resource
res.json({ data: rows, meta: { page, per_page, total_items, total_pages } })  // list
// errors are handled by errorHandler, not controllers
```

### Database

- Knex query builder (no ORM). Raw SQL control is intentional — avoid introducing an ORM.
- SQLite (`better-sqlite3`). `PRAGMA foreign_keys = ON` is set per-connection in `knexfile.ts` via `afterCreate`.
- `book_count` is always computed via `COUNT + LEFT JOIN`, never stored.
- Collection book positions are managed transactionally in the repository (add = MAX+1, remove = decrement positions above removed, reorder = validate exact set then bulk update).

### Testing

- **Unit tests** (`tests/unit/`): pure functions, no DB, no mocks needed.
- **Integration tests** (`tests/integration/`): real in-memory SQLite (`:memory:`), Supertest against `createApp()`. Each test file imports helpers from `tests/integration/setup.ts` and uses this pattern:

```ts
const app = createApp();
beforeAll(async () => { await setupDb(); });
afterAll(async () => { await teardownDb(); });
beforeEach(async () => { await clearTables(); });
```

Vitest runs each test file in an isolated worker, so each gets a fresh in-memory DB. Never mock the database in integration tests.

## Key files

| File | Purpose |
|------|---------|
| `src/app.ts` | Express app factory — import this in tests |
| `src/server.ts` | Process entry point — calls `createApp()` and listens |
| `src/db/client.ts` | Knex singleton (`db`) — used by all repositories |
| `src/errors/AppError.ts` | Error class — all thrown errors must be `AppError` instances |
| `src/utils/isbn.ts` | ISBN-13 check digit algorithm |
| `src/utils/asyncHandler.ts` | Wraps async controllers to forward errors to `next()` |
| `ENGINEERING.md` | Full engineering decisions reference (layers, conventions, DB design) |
| `specification.md` | Product spec — source of truth for business rules and API contracts |
