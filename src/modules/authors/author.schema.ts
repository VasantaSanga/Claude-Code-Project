import { z } from 'zod';

const currentYear = new Date().getFullYear();

export const CreateAuthorSchema = z
  .object({
    first_name: z.string().min(1, 'first_name is required').max(100),
    last_name: z.string().min(1, 'last_name is required').max(100),
    bio: z.string().max(2000).optional().nullable(),
    birth_year: z.number().int().max(currentYear, `birth_year must be ≤ ${currentYear}`).optional().nullable(),
    death_year: z.number().int().optional().nullable(),
    website: z.string().url('website must be a valid URL').optional().nullable(),
  })
  .refine(
    (data) => {
      if (data.death_year != null && data.birth_year != null) {
        return data.death_year >= data.birth_year;
      }
      return true;
    },
    { message: 'death_year must be ≥ birth_year', path: ['death_year'] }
  );

export const UpdateAuthorSchema = z
  .object({
    first_name: z.string().min(1, 'first_name is required').max(100).optional(),
    last_name: z.string().min(1, 'last_name is required').max(100).optional(),
    bio: z.string().max(2000).optional().nullable(),
    birth_year: z.number().int().max(currentYear, `birth_year must be ≤ ${currentYear}`).optional().nullable(),
    death_year: z.number().int().optional().nullable(),
    website: z.string().url('website must be a valid URL').optional().nullable(),
  })
  .refine(
    (data) => {
      if (data.death_year != null && data.birth_year != null) {
        return data.death_year >= data.birth_year;
      }
      return true;
    },
    { message: 'death_year must be ≥ birth_year', path: ['death_year'] }
  );

export const ListAuthorsQuerySchema = z.object({
  page: z.coerce.number().int().positive('page must be a positive integer').default(1),
  per_page: z.coerce.number().int().min(1, 'per_page must be at least 1').max(100, 'per_page must be at most 100').default(20),
  sort_by: z.enum(['last_name', 'first_name', 'created_at', 'book_count']).default('last_name'),
  sort_order: z.enum(['asc', 'desc']).default('asc'),
  search: z.string().optional(),
});

export const ListAuthorBooksQuerySchema = z.object({
  page: z.coerce.number().int().positive('page must be a positive integer').default(1),
  per_page: z.coerce.number().int().min(1, 'per_page must be at least 1').max(100, 'per_page must be at most 100').default(20),
  sort_by: z.enum(['title', 'published_year', 'date_added', 'rating', 'page_count']).default('date_added'),
  sort_order: z.enum(['asc', 'desc']).default('asc'),
});
