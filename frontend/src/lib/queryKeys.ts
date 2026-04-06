export const queryKeys = {
  authors: {
    all: ['authors'] as const,
    list: (params: Record<string, unknown>) => ['authors', 'list', params] as const,
    detail: (id: number) => ['authors', id] as const,
    books: (id: number, params: Record<string, unknown>) => ['authors', id, 'books', params] as const,
  },
  books: {
    all: ['books'] as const,
    list: (params: Record<string, unknown>) => ['books', 'list', params] as const,
    detail: (id: number) => ['books', id] as const,
  },
  collections: {
    all: ['collections'] as const,
    list: (params: Record<string, unknown>) => ['collections', 'list', params] as const,
    detail: (id: number) => ['collections', id] as const,
  },
  search: (query: string, type?: string) => ['search', query, type] as const,
  stats: ['stats'] as const,
};
