import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAuthors, getAuthor, createAuthor, updateAuthor, deleteAuthor, getAuthorBooks } from '@/api/authors';
import { queryKeys } from '@/lib/queryKeys';
import type { ListAuthorsParams, ListAuthorBooksParams, CreateAuthorInput, UpdateAuthorInput } from '@/types/author';

export function useAuthors(params: ListAuthorsParams = {}) {
  return useQuery({
    queryKey: queryKeys.authors.list(params as Record<string, unknown>),
    queryFn: () => getAuthors(params),
  });
}

export function useAuthor(id: number) {
  return useQuery({
    queryKey: queryKeys.authors.detail(id),
    queryFn: () => getAuthor(id),
    enabled: !!id,
  });
}

export function useAuthorBooks(id: number, params: ListAuthorBooksParams = {}) {
  return useQuery({
    queryKey: queryKeys.authors.books(id, params as Record<string, unknown>),
    queryFn: () => getAuthorBooks(id, params),
    enabled: !!id,
  });
}

export function useCreateAuthor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateAuthorInput) => createAuthor(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.authors.all });
    },
  });
}

export function useUpdateAuthor(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateAuthorInput) => updateAuthor(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.authors.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.authors.detail(id) });
    },
  });
}

export function useDeleteAuthor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteAuthor(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.authors.all });
    },
  });
}
