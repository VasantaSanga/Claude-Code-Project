import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Plus, Users, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/layout/PageHeader';
import { AuthorCard } from '@/components/authors/AuthorCard';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Pagination } from '@/components/ui/Pagination';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorAlert } from '@/components/ui/ErrorAlert';
import { useAuthors } from '@/hooks/useAuthors';
import { useDebounce } from '@/hooks/useDebounce';
import { ROUTES } from '@/lib/constants';

const sortOptions = [
  { value: 'last_name', label: 'Last Name' },
  { value: 'first_name', label: 'First Name' },
  { value: 'created_at', label: 'Date Added' },
  { value: 'book_count', label: 'Book Count' },
];

function AuthorsListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const sortBy = (searchParams.get('sort_by') as 'last_name' | 'first_name' | 'created_at' | 'book_count') || 'last_name';
  const sortOrder = (searchParams.get('sort_order') as 'asc' | 'desc') || 'asc';
  const searchParam = searchParams.get('search') || '';

  const [searchInput, setSearchInput] = useState(searchParam);
  const debouncedSearch = useDebounce(searchInput);

  const { data, isLoading, error } = useAuthors({
    page,
    per_page: 12,
    sort_by: sortBy,
    sort_order: sortOrder,
    search: debouncedSearch || undefined,
  });

  const updateParams = (updates: Record<string, string>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    if (updates.search !== undefined || updates.sort_by || updates.sort_order) {
      next.set('page', '1');
    }
    setSearchParams(next);
  };

  return (
    <div>
      <PageHeader
        title="Authors"
        description="Manage your library's authors"
        action={
          <Link to={ROUTES.authorNew}>
            <Button><Plus className="h-4 w-4" /> Add Author</Button>
          </Link>
        }
      />

      {/* Filters bar */}
      <motion.div
        className="flex flex-col sm:flex-row gap-3 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
      >
        <div className="relative sm:max-w-xs flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-tertiary)]" />
          <input
            placeholder="Search authors..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              updateParams({ search: e.target.value });
            }}
            className="w-full h-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] pl-10 pr-4 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] transition-all"
          />
        </div>
        <div className="flex gap-2">
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={(e) => updateParams({ sort_by: e.target.value })}
            className="w-40"
          />
          <Select
            options={[
              { value: 'asc', label: 'Ascending' },
              { value: 'desc', label: 'Descending' },
            ]}
            value={sortOrder}
            onChange={(e) => updateParams({ sort_order: e.target.value })}
            className="w-36"
          />
        </div>
      </motion.div>

      {isLoading && <Spinner className="py-16" />}
      {error && <ErrorAlert error={error} />}

      {data && data.data.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <EmptyState
            icon={Users}
            title="No authors found"
            description={debouncedSearch ? 'Try a different search term' : 'Get started by adding your first author'}
            action={
              !debouncedSearch && (
                <Link to={ROUTES.authorNew}>
                  <Button><Plus className="h-4 w-4" /> Add Author</Button>
                </Link>
              )
            }
          />
        </motion.div>
      )}

      {data && data.data.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {data.data.map((author, i) => (
              <AuthorCard key={author.id} author={author} index={i} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Pagination meta={data.meta} onPageChange={(p) => updateParams({ page: String(p) })} />
          </motion.div>
        </>
      )}
    </div>
  );
}

export { AuthorsListPage };
