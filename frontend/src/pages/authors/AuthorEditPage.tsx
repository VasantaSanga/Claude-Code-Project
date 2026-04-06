import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { AuthorForm } from '@/components/authors/AuthorForm';
import { Spinner } from '@/components/ui/Spinner';
import { ErrorAlert } from '@/components/ui/ErrorAlert';
import { useAuthor, useUpdateAuthor } from '@/hooks/useAuthors';
import { ROUTES } from '@/lib/constants';
import { formatAuthorName } from '@/lib/formatters';
import type { UpdateAuthorInput } from '@/types/author';
import type { ApiError } from '@/types/common';

function AuthorEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const authorId = Number(id);
  const { data: author, isLoading, error } = useAuthor(authorId);
  const mutation = useUpdateAuthor(authorId);

  if (isLoading) return <Spinner className="py-16" />;
  if (error) return <ErrorAlert error={error} />;
  if (!author) return null;

  return (
    <div>
      <div className="mb-6">
        <Link to={ROUTES.authorDetail(authorId)} className="inline-flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors no-underline">
          <ArrowLeft className="h-4 w-4" /> Back to {formatAuthorName(author.first_name, author.last_name)}
        </Link>
      </div>

      <PageHeader title={`Edit ${formatAuthorName(author.first_name, author.last_name)}`} />

      <AuthorForm
        defaultValues={{
          first_name: author.first_name,
          last_name: author.last_name,
          bio: author.bio ?? '',
          birth_year: author.birth_year ?? undefined,
          death_year: author.death_year ?? undefined,
          website: author.website ?? '',
        }}
        submitLabel="Save Changes"
        loading={mutation.isPending}
        error={mutation.error as ApiError | null}
        onSubmit={(data) => {
          mutation.mutate(data as unknown as UpdateAuthorInput, {
            onSuccess: () => navigate(ROUTES.authorDetail(authorId)),
          });
        }}
      />
    </div>
  );
}

export { AuthorEditPage };
