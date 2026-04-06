export interface Collection {
  id: number;
  name: string;
  description: string | null;
  book_count: number;
  created_at: string;
  updated_at: string;
}

export interface CollectionBook {
  id: number;
  title: string;
  author_first_name: string;
  author_last_name: string;
  genre: string;
  position: number;
}

export interface CollectionDetail extends Collection {
  books: CollectionBook[];
}

export interface CreateCollectionInput {
  name: string;
  description?: string | null;
}

export type UpdateCollectionInput = Partial<CreateCollectionInput>;
