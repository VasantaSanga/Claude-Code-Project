import { BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/formatters';
import type { BookSummary } from '@/types/author';

interface AuthorBookListProps {
  books: BookSummary[];
}

function AuthorBookList({ books }: AuthorBookListProps) {
  if (books.length === 0) {
    return (
      <p className="text-sm text-[var(--color-text-tertiary)] italic py-4">No books yet</p>
    );
  }

  return (
    <div className="space-y-3">
      {books.map((book) => (
        <div key={book.id} className="flex items-center gap-3 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
          <BookOpen className="h-5 w-5 text-[var(--color-text-tertiary)] shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-[var(--color-text)] truncate">{book.title}</p>
            <p className="text-xs text-[var(--color-text-tertiary)]">
              {book.published_year && `${book.published_year} · `}
              Added {formatDate(book.date_added)}
            </p>
          </div>
          <Badge variant="primary">{book.genre}</Badge>
        </div>
      ))}
    </div>
  );
}

export { AuthorBookList };
