import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import type { ApiError } from '@/types/common';

interface AuthorFormValues {
  first_name: string;
  last_name: string;
  bio: string;
  birth_year: string;
  death_year: string;
  website: string;
}

interface AuthorFormProps {
  defaultValues?: {
    first_name?: string;
    last_name?: string;
    bio?: string;
    birth_year?: number | null;
    death_year?: number | null;
    website?: string;
  };
  onSubmit: (data: Record<string, unknown>) => void;
  loading?: boolean;
  error?: ApiError | null;
  submitLabel?: string;
}

function AuthorForm({ defaultValues, onSubmit, loading, error, submitLabel = 'Save' }: AuthorFormProps) {
  const { register, handleSubmit, formState: { errors }, setError } = useForm<AuthorFormValues>({
    defaultValues: {
      first_name: defaultValues?.first_name ?? '',
      last_name: defaultValues?.last_name ?? '',
      bio: defaultValues?.bio ?? '',
      birth_year: defaultValues?.birth_year != null ? String(defaultValues.birth_year) : '',
      death_year: defaultValues?.death_year != null ? String(defaultValues.death_year) : '',
      website: defaultValues?.website ?? '',
    },
  });

  const handleFormSubmit = (data: AuthorFormValues) => {
    if (!data.first_name.trim()) {
      setError('first_name', { message: 'First name is required' });
      return;
    }
    if (!data.last_name.trim()) {
      setError('last_name', { message: 'Last name is required' });
      return;
    }

    const cleaned: Record<string, unknown> = {
      first_name: data.first_name.trim(),
      last_name: data.last_name.trim(),
    };

    if (data.bio.trim()) cleaned.bio = data.bio.trim();
    if (data.birth_year) {
      const num = parseInt(data.birth_year, 10);
      if (isNaN(num)) { setError('birth_year', { message: 'Must be a number' }); return; }
      cleaned.birth_year = num;
    }
    if (data.death_year) {
      const num = parseInt(data.death_year, 10);
      if (isNaN(num)) { setError('death_year', { message: 'Must be a number' }); return; }
      cleaned.death_year = num;
    }
    if (data.website.trim()) cleaned.website = data.website.trim();

    onSubmit(cleaned);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5 max-w-xl">
      {error && (
        <div className="rounded-lg border border-[var(--color-danger)] bg-red-50 dark:bg-red-950 p-3">
          <p className="text-sm text-[var(--color-danger)]">{error.message}</p>
          {error.details?.map((d, i) => (
            <p key={i} className="text-xs text-[var(--color-danger)] mt-1">{d.field}: {d.message}</p>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="first_name"
          label="First Name *"
          placeholder="e.g. Jane"
          error={errors.first_name?.message}
          {...register('first_name', { required: 'First name is required', maxLength: { value: 100, message: 'Max 100 characters' } })}
        />
        <Input
          id="last_name"
          label="Last Name *"
          placeholder="e.g. Austen"
          error={errors.last_name?.message}
          {...register('last_name', { required: 'Last name is required', maxLength: { value: 100, message: 'Max 100 characters' } })}
        />
      </div>

      <Textarea
        id="bio"
        label="Biography"
        placeholder="A short biography..."
        rows={4}
        error={errors.bio?.message}
        {...register('bio', { maxLength: { value: 2000, message: 'Max 2000 characters' } })}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="birth_year"
          label="Birth Year"
          type="number"
          placeholder="e.g. 1775"
          error={errors.birth_year?.message}
          {...register('birth_year')}
        />
        <Input
          id="death_year"
          label="Death Year"
          type="number"
          placeholder="e.g. 1817"
          error={errors.death_year?.message}
          {...register('death_year')}
        />
      </div>

      <Input
        id="website"
        label="Website"
        type="url"
        placeholder="https://example.com"
        error={errors.website?.message}
        {...register('website')}
      />

      <div className="flex justify-end gap-3 pt-4">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

export { AuthorForm };
