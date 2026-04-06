export const GENRES = [
  'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery',
  'Thriller', 'Romance', 'Horror', 'Biography', 'History',
  'Science', 'Philosophy', 'Self-Help', 'Business', 'Technology',
  'Poetry', 'Children', 'Young Adult', 'Graphic Novel', 'Other',
] as const

export const READ_STATUSES = ['unread', 'reading', 'read'] as const

export const ROUTES = {
  home: '/',
  authors: '/authors',
  authorNew: '/authors/new',
  authorDetail: (id: number | string) => `/authors/${id}`,
  authorEdit: (id: number | string) => `/authors/${id}/edit`,
  books: '/books',
  bookNew: '/books/new',
  bookDetail: (id: number | string) => `/books/${id}`,
  bookEdit: (id: number | string) => `/books/${id}/edit`,
  collections: '/collections',
  collectionNew: '/collections/new',
  collectionDetail: (id: number | string) => `/collections/${id}`,
  collectionEdit: (id: number | string) => `/collections/${id}/edit`,
  search: '/search',
} as const
