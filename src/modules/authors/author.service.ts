import { AppError } from '../../errors/AppError';
import { sanitizeObject } from '../../utils/sanitize';
import { PaginatedResult } from '../../utils/pagination';
import * as repository from './author.repository';
import {
  AuthorDetail,
  AuthorRow,
  CreateAuthorInput,
  ListAuthorBooksQuery,
  ListAuthorsQuery,
  UpdateAuthorInput,
} from './author.types';

export async function list(query: ListAuthorsQuery): Promise<PaginatedResult<AuthorRow>> {
  return repository.findAll(query);
}

export async function getById(id: number): Promise<AuthorDetail> {
  const author = await repository.findById(id);
  if (!author) throw AppError.notFound('Author', id);
  const recent_books = await repository.findRecentBooks(id);
  return { ...author, recent_books };
}

export async function create(input: CreateAuthorInput): Promise<AuthorRow> {
  const sanitized = sanitizeObject(input as Record<string, unknown>) as CreateAuthorInput;
  return repository.create(sanitized);
}

export async function update(id: number, input: UpdateAuthorInput): Promise<AuthorRow> {
  const existing = await repository.findById(id);
  if (!existing) throw AppError.notFound('Author', id);
  const sanitized = sanitizeObject(input as Record<string, unknown>) as UpdateAuthorInput;
  return repository.update(id, sanitized);
}

export async function remove(id: number): Promise<void> {
  const existing = await repository.findById(id);
  if (!existing) throw AppError.notFound('Author', id);
  const count = await repository.countBooks(id);
  if (count > 0) {
    throw AppError.dependencyExists(
      `Cannot delete author: ${count} book(s) are associated with this author`
    );
  }
  await repository.remove(id);
}

export async function listBooksByAuthor(
  id: number,
  query: ListAuthorBooksQuery
): Promise<PaginatedResult<Record<string, unknown>>> {
  const existing = await repository.findById(id);
  if (!existing) throw AppError.notFound('Author', id);
  return repository.findBooksByAuthor(id, query);
}
