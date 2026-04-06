export interface Stats {
  total_authors: number;
  total_books: number;
  total_collections: number;
  books_by_status: { status: string; count: number }[];
  books_by_genre: { genre: string; count: number }[];
  books_by_year: { year: number; count: number }[];
  top_authors: { id: number; first_name: string; last_name: string; book_count: number }[];
  average_rating: number | null;
  language_distribution: { language: string; count: number }[];
}
