import apiClient from './client';
import type { Author, AuthorDetail, CreateAuthorInput, UpdateAuthorInput, ListAuthorsParams, ListAuthorBooksParams, BookSummary } from '@/types/author';
import type { PaginatedResponse, SingleResponse } from '@/types/common';

export async function getAuthors(params?: ListAuthorsParams): Promise<PaginatedResponse<Author>> {
  const { data } = await apiClient.get('/authors', { params });
  return data;
}

export async function getAuthor(id: number): Promise<AuthorDetail> {
  const { data } = await apiClient.get<SingleResponse<AuthorDetail>>(`/authors/${id}`);
  return data.data;
}

export async function createAuthor(input: CreateAuthorInput): Promise<AuthorDetail> {
  const { data } = await apiClient.post<SingleResponse<AuthorDetail>>('/authors', input);
  return data.data;
}

export async function updateAuthor(id: number, input: UpdateAuthorInput): Promise<AuthorDetail> {
  const { data } = await apiClient.put<SingleResponse<AuthorDetail>>(`/authors/${id}`, input);
  return data.data;
}

export async function deleteAuthor(id: number): Promise<void> {
  await apiClient.delete(`/authors/${id}`);
}

export async function getAuthorBooks(id: number, params?: ListAuthorBooksParams): Promise<PaginatedResponse<BookSummary>> {
  const { data } = await apiClient.get(`/authors/${id}/books`, { params });
  return data;
}
