import { Link } from 'react-router';
import { BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { formatAuthorName, formatLifespan, truncate } from '@/lib/formatters';
import { ROUTES } from '@/lib/constants';
import type { Author } from '@/types/author';

const accentColors = ['#8b5e3c', '#2d6a4f', '#c0753a', '#6b4226', '#4a7c59', '#a0652e'];

interface AuthorCardProps {
  author: Author;
  index?: number;
}

function AuthorCard({ author, index = 0 }: AuthorCardProps) {
  const accent = accentColors[index % accentColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link to={ROUTES.authorDetail(author.id)} className="block no-underline group">
        <div className="relative h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] overflow-hidden shadow-[var(--card-shadow)] transition-all duration-300 group-hover:shadow-[var(--card-shadow-hover)] group-hover:-translate-y-1">
          {/* Color accent bar */}
          <div className="h-1 w-full" style={{ backgroundColor: accent }} />

          <div className="p-5">
            <div className="flex items-start gap-3">
              <div
                className="flex items-center justify-center h-11 w-11 rounded-xl text-white text-sm font-bold shrink-0 transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: accent }}
              >
                {author.first_name[0]}{author.last_name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-[var(--color-text)] truncate group-hover:text-[var(--color-primary)] transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                  {formatAuthorName(author.first_name, author.last_name)}
                </h3>
                {(author.birth_year || author.death_year) && (
                  <p className="text-[11px] text-[var(--color-text-tertiary)] mt-0.5">
                    {formatLifespan(author.birth_year, author.death_year)}
                  </p>
                )}
              </div>
            </div>
            <div className="mt-3">
              {author.bio ? (
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed line-clamp-2">
                  {truncate(author.bio, 100)}
                </p>
              ) : (
                <p className="text-xs text-[var(--color-text-tertiary)] italic">No biography</p>
              )}
              <div className="mt-3 flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-[var(--color-text-tertiary)]" />
                <Badge>
                  {author.book_count} {author.book_count === 1 ? 'book' : 'books'}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export { AuthorCard };
