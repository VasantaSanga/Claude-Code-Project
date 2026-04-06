import { useNavigate, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { AuthorForm } from '@/components/authors/AuthorForm';
import { useCreateAuthor } from '@/hooks/useAuthors';
import { ROUTES } from '@/lib/constants';
import type { CreateAuthorInput } from '@/types/author';
import type { ApiError } from '@/types/common';

function AuthorNewPage() {
  const navigate = useNavigate();
  const mutation = useCreateAuthor();

  return (
    <div>
      <div className="mb-6">
        <Link to={ROUTES.authors} className="inline-flex items-center gap-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors no-underline">
          <ArrowLeft className="h-4 w-4" /> Back to Authors
        </Link>
      </div>

      <PageHeader title="Add Author" />

      <AuthorForm
        submitLabel="Create Author"
        loading={mutation.isPending}
        error={mutation.error as ApiError | null}
        onSubmit={(data) => {
          mutation.mutate(data as unknown as CreateAuthorInput, {
            onSuccess: (author) => navigate(ROUTES.authorDetail(author.id)),
          });
        }}
      />
    </div>
  );
}

export { AuthorNewPage };
