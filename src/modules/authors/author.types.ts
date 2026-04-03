export interface AuthorRow {
  id: number;
  first_name: string;
  last_name: string;
  bio: string | null;
  birth_year: number | null;
  death_year: number | null;
  website: string | null;
  created_at: string;
  updated_at: string;
  book_count: number;
}

export interface BookSummary {
  id: number;
  title: string;
  genre: string;
  published_year: number | null;
  date_added: string;
}

export interface AuthorDetail extends AuthorRow {
  recent_books: BookSummary[];
}

export type CreateAuthorInput = {
  first_name: string;
  last_name: string;
  bio?: string | null;
  birth_year?: number | null;
  death_year?: number | null;
  website?: string | null;
};

export type UpdateAuthorInput = Partial<CreateAuthorInput>;

export interface ListAuthorsQuery {
  page: number;
  per_page: number;
  sort_by: 'last_name' | 'first_name' | 'created_at' | 'book_count';
  sort_order: 'asc' | 'desc';
  search?: string;
}

export interface ListAuthorBooksQuery {
  page: number;
  per_page: number;
  sort_by: 'title' | 'published_year' | 'date_added' | 'rating' | 'page_count';
  sort_order: 'asc' | 'desc';
}
