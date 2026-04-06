export interface Book {
  id: number;
  title: string;
  author_id: number;
  author_first_name: string;
  author_last_name: string;
  isbn: string | null;
  genre: string;
  published_year: number | null;
  page_count: number | null;
  language: string;
  rating: number | null;
  read_status: 'unread' | 'reading' | 'read';
  notes: string | null;
  date_added: string;
  created_at: string;
  updated_at: string;
}

export interface BookDetail extends Book {
  collections: { id: number; name: string }[];
}

export interface CreateBookInput {
  title: string;
  author_id: number;
  isbn?: string | null;
  genre: string;
  published_year?: number | null;
  page_count?: number | null;
  language?: string;
  rating?: number | null;
  read_status?: 'unread' | 'reading' | 'read';
  notes?: string | null;
}

export type UpdateBookInput = Partial<CreateBookInput>;

export interface ListBooksParams {
  page?: number;
  per_page?: number;
  sort_by?: 'title' | 'published_year' | 'date_added' | 'rating' | 'page_count';
  sort_order?: 'asc' | 'desc';
  search?: string;
  genre?: string;
  read_status?: 'unread' | 'reading' | 'read';
  author_id?: number;
  min_rating?: number;
  max_rating?: number;
  language?: string;
}
