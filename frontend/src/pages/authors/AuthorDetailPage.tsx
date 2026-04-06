import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, Edit, Trash2, ExternalLink, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/layout/PageHeader';
import { AuthorBookList } from '@/components/authors/AuthorBookList';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { ErrorAlert } from '@/components/ui/ErrorAlert';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useAuthor, useDeleteAuthor } from '@/hooks/useAuthors';
import { formatAuthorName, formatLifespan } from '@/lib/formatters';
import { ROUTES } from '@/lib/constants';

function AuthorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const authorId = Number(id);
  const { data: author, isLoading, error } = useAuthor(authorId);
  const deleteMutation = useDeleteAuthor();
  const [showDelete, setShowDelete] = useState(false);

  if (isLoading) return <Spinner className="py-16" />;
  if (error) return <ErrorAlert error={error} />;
  if (!author) return null;

  const handleDelete = () => {
    deleteMutation.mutate(authorId, {
      onSuccess: () => navigate(ROUTES.authors),
    });
  };

  return (
    <div>
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Link to={ROUTES.authors} className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors no-underline">
          <ArrowLeft className="h-4 w-4" /> Back to Authors
        </Link>
      </motion.div>

      <PageHeader
        title={formatAuthorName(author.first_name, author.last_name)}
        description={formatLifespan(author.birth_year, author.death_year) || undefined}
        action={
          <div className="flex gap-2">
            <Link to={ROUTES.authorEdit(authorId)}>
              <Button variant="outline"><Edit className="h-4 w-4" /> Edit</Button>
            </Link>
            <Button variant="destructive" onClick={() => setShowDelete(true)}>
              <Trash2 className="h-4 w-4" /> Delete
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="lg:col-span-2 space-y-6"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {author.bio && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--card-shadow)]">
              <h2 className="text-[10px] font-semibold text-[var(--color-text-secondary)] uppercase tracking-[0.12em] mb-3">Biography</h2>
              <p className="text-sm text-[var(--color-text)] leading-relaxed whitespace-pre-line">{author.bio}</p>
            </section>
          )}

          {author.website && (
            <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--card-shadow)]">
              <h2 className="text-[10px] font-semibold text-[var(--color-text-secondary)] uppercase tracking-[0.12em] mb-3">Website</h2>
              <a
                href={author.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--color-primary)] hover:underline"
              >
                {author.website} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </section>
          )}

          <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--card-shadow)]">
            <h2 className="text-[10px] font-semibold text-[var(--color-text-secondary)] uppercase tracking-[0.12em] mb-4">
              Recent Books
            </h2>
            <AuthorBookList books={author.recent_books} />
          </section>
        </motion.div>

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--card-shadow)]">
            <h3 className="text-[10px] font-semibold text-[var(--color-text-secondary)] uppercase tracking-[0.12em] mb-4">Quick Info</h3>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between items-center">
                <dt className="text-[var(--color-text-secondary)]">Books</dt>
                <dd>
                  <Badge variant="primary" className="gap-1">
                    <BookOpen className="h-3 w-3" />
                    {author.book_count}
                  </Badge>
                </dd>
              </div>
              {author.birth_year && (
                <div className="flex justify-between">
                  <dt className="text-[var(--color-text-secondary)]">Born</dt>
                  <dd className="text-[var(--color-text)] font-medium">{author.birth_year}</dd>
                </div>
              )}
              {author.death_year && (
                <div className="flex justify-between">
                  <dt className="text-[var(--color-text-secondary)]">Died</dt>
                  <dd className="text-[var(--color-text)] font-medium">{author.death_year}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-[var(--color-text-secondary)]">Added</dt>
                <dd className="text-[var(--color-text)] font-medium text-xs">
                  {new Date(author.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>

      <ConfirmDialog
        open={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        title="Delete Author"
        description={`Are you sure you want to delete ${formatAuthorName(author.first_name, author.last_name)}? This action cannot be undone.`}
        loading={deleteMutation.isPending}
      />
    </div>
  );
}

export { AuthorDetailPage };
