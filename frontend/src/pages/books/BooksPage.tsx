import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Easing } from 'framer-motion';
import { Search, Star, BookOpen, LayoutGrid, List, BookMarked, Globe, Clock, Hash, Bookmark, X, Filter, SlidersHorizontal } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { allBooks, spineColors, langNames, statusConfig, type ShelfBook } from '@/lib/bookData';

const ease: Easing = [0.25, 0.1, 0.25, 1];

/* ─── Unique values for filters ─── */
const genres = [...new Set(allBooks.map(b => b.genre))].sort();
const languages = [...new Set(allBooks.map(b => b.language))].sort();

type SortKey = 'title' | 'author' | 'rating' | 'year' | 'pages';
type ViewMode = 'grid' | 'list';

/* ─── Book Cover Card ─── */
function BookCard({ book, index, onClick }: { book: ShelfBook; index: number; onClick: () => void }) {
  const color = spineColors[book.id % spineColors.length];
  const st = statusConfig[book.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03, ease }}
      layout
    >
      <button
        onClick={onClick}
        className="w-full text-left group cursor-pointer rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] overflow-hidden shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300 hover:-translate-y-1"
      >
        {/* Book cover area */}
        <div className="relative h-48 overflow-hidden" style={{ backgroundColor: `${color}18` }}>
          {/* Book visual */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-24 h-36 rounded-sm shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-300"
              style={{ backgroundColor: color }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-black/10" />
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-white/15" />
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/15" />
              {/* Title on cover */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
                <span className="text-white/90 text-[10px] font-bold leading-tight" style={{ fontFamily: 'var(--font-display)', textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}>
                  {book.title.length > 40 ? book.title.slice(0, 38) + '…' : book.title}
                </span>
                <div className="h-[1px] w-8 bg-white/20 my-1.5" />
                <span className="text-white/60 text-[8px]" style={{ fontFamily: 'var(--font-display)' }}>
                  {book.author.split(' ').pop()}
                </span>
              </div>
            </div>
          </div>

          {/* Status badge */}
          <div className="absolute top-3 right-3">
            <span className="text-[9px] px-2 py-1 rounded-full font-semibold text-white shadow-md" style={{ backgroundColor: st.color }}>
              {st.label}
            </span>
          </div>

          {/* Rating */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/30 backdrop-blur-sm">
            <Star className="h-3 w-3 text-[var(--color-warning)] fill-[var(--color-warning)]" />
            <span className="text-[11px] font-bold text-white">{book.rating}</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-[var(--color-text)] leading-snug group-hover:text-[var(--color-primary)] transition-colors line-clamp-1" style={{ fontFamily: 'var(--font-display)' }}>
            {book.title}
          </h3>
          <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{book.author}</p>
          <div className="flex items-center gap-2 mt-2.5 flex-wrap">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] font-medium">{book.genre}</span>
            {book.year && <span className="text-[10px] text-[var(--color-text-tertiary)]">{book.year}</span>}
            <span className="text-[10px] text-[var(--color-text-tertiary)]">{book.pages}p</span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

/* ─── List Row ─── */
function BookRow({ book, index, onClick }: { book: ShelfBook; index: number; onClick: () => void }) {
  const color = spineColors[book.id % spineColors.length];
  const st = statusConfig[book.status];

  return (
    <motion.button
      onClick={onClick}
      className="w-full text-left flex items-center gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] hover:border-[var(--color-primary)]/20 transition-all cursor-pointer group"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.02, ease }}
      layout
    >
      {/* Mini spine */}
      <div className="w-3 h-14 rounded-sm shrink-0" style={{ backgroundColor: color }}>
        <div className="w-full h-full bg-gradient-to-r from-white/15 to-black/10 rounded-sm" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-[var(--color-text)] truncate group-hover:text-[var(--color-primary)] transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
          {book.title}
        </h3>
        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{book.author}</p>
      </div>

      {/* Meta */}
      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] font-medium shrink-0 hidden sm:block">{book.genre}</span>

      <div className="flex items-center gap-1 shrink-0">
        <Star className="h-3 w-3 text-[var(--color-warning)] fill-[var(--color-warning)]" />
        <span className="text-xs font-bold text-[var(--color-text)]">{book.rating}</span>
      </div>

      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold text-white shrink-0" style={{ backgroundColor: st.color }}>
        {st.label}
      </span>

      <span className="text-[10px] text-[var(--color-text-tertiary)] w-10 text-right shrink-0 hidden sm:block">{book.pages}p</span>
    </motion.button>
  );
}

/* ─── Book Detail Modal ─── */
function BookDetail({ book, onClose }: { book: ShelfBook; onClose: () => void }) {
  const color = spineColors[book.id % spineColors.length];
  const st = statusConfig[book.status];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      />
      <motion.div
        className="relative w-full max-w-lg rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xl overflow-hidden"
        initial={{ scale: 0.92, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
      >
        <div className="h-2" style={{ backgroundColor: color }} />
        <div className="p-6">
          {/* Header */}
          <div className="flex gap-4 mb-5">
            <div className="shrink-0 w-20 h-28 rounded-lg flex flex-col items-center justify-center shadow-lg relative overflow-hidden" style={{ backgroundColor: color }}>
              <div className="absolute inset-0 bg-gradient-to-r from-white/15 to-black/10" />
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-white/15" />
              <BookMarked className="h-7 w-7 text-white/80 relative z-10" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-[var(--color-text)] leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
                {book.title}
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">by {book.author}</p>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium text-white" style={{ backgroundColor: st.color }}>{st.label}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] font-medium">{book.genre}</span>
                <div className="flex items-center gap-0.5 ml-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className={`h-3 w-3 ${s <= Math.floor(book.rating) ? 'text-[var(--color-warning)] fill-[var(--color-warning)]' : s - 0.5 <= book.rating ? 'text-[var(--color-warning)] fill-[var(--color-warning)]/50' : 'text-[var(--color-text-tertiary)]'}`} />
                  ))}
                  <span className="text-[11px] font-bold text-[var(--color-text)] ml-1">{book.rating}</span>
                </div>
              </div>
            </div>
            <button className="self-start h-8 w-8 flex items-center justify-center rounded-lg hover:bg-[var(--color-bg-tertiary)] text-[var(--color-text-tertiary)] hover:text-[var(--color-text)] transition-colors shrink-0" onClick={onClose}>
              <X className="h-4 w-4" />
            </button>
          </div>

          {book.description && (
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5 italic" style={{ fontFamily: 'var(--font-display)' }}>
              "{book.description}"
            </p>
          )}

          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { icon: BookOpen, label: 'Pages', value: `${book.pages.toLocaleString()}` },
              { icon: Globe, label: 'Language', value: langNames[book.language] ?? book.language },
              { icon: Clock, label: 'Published', value: book.year ? String(book.year) : '—' },
              { icon: Hash, label: 'ISBN', value: book.isbn.slice(-4) + '…' + book.isbn.slice(0, 4) },
              { icon: Bookmark, label: 'Status', value: st.label },
              { icon: Star, label: 'Rating', value: `${book.rating} / 5` },
            ].map(({ icon: Icon, label, value }, i) => (
              <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-[var(--color-bg-tertiary)]">
                <Icon className="h-3.5 w-3.5 text-[var(--color-text-tertiary)] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[9px] text-[var(--color-text-tertiary)] uppercase tracking-wider">{label}</div>
                  <div className="text-[11px] font-medium text-[var(--color-text)] mt-0.5">{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-3 border-t border-[var(--color-border)]">
            <button className="text-xs font-medium text-[var(--color-primary)] hover:underline" onClick={onClose}>Close preview</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Filter Chip ─── */
function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`text-[11px] px-3 py-1.5 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap ${
        active
          ? 'bg-[var(--color-primary)] text-white shadow-sm'
          : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)]'
      }`}
    >
      {label}
    </button>
  );
}

/* ═══════ Books Page ═══════ */
function BooksPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortKey>('title');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedBook, setSelectedBook] = useState<ShelfBook | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredBooks = useMemo(() => {
    let books = [...allBooks];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      books = books.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.includes(q)
      );
    }
    if (selectedGenre) books = books.filter(b => b.genre === selectedGenre);
    if (selectedStatus) books = books.filter(b => b.status === selectedStatus);
    if (selectedLanguage) books = books.filter(b => b.language === selectedLanguage);

    books.sort((a, b) => {
      switch (sortBy) {
        case 'title': return a.title.localeCompare(b.title);
        case 'author': return a.author.localeCompare(b.author);
        case 'rating': return b.rating - a.rating;
        case 'year': return (b.year ?? 0) - (a.year ?? 0);
        case 'pages': return b.pages - a.pages;
        default: return 0;
      }
    });

    return books;
  }, [searchQuery, selectedGenre, selectedStatus, selectedLanguage, sortBy]);

  const activeFilters = [selectedGenre, selectedStatus, selectedLanguage].filter(Boolean).length;

  const clearFilters = () => {
    setSelectedGenre(null);
    setSelectedStatus(null);
    setSelectedLanguage(null);
    setSearchQuery('');
  };

  return (
    <div>
      <PageHeader
        title="Books"
        description={`${allBooks.length} books in your library`}
      />

      {/* Stats strip */}
      <motion.div
        className="flex gap-3 mb-6 overflow-x-auto pb-1"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, ease }}
      >
        {[
          { label: 'All', count: allBooks.length, filter: null },
          { label: 'Reading', count: allBooks.filter(b => b.status === 'reading').length, filter: 'reading' },
          { label: 'Read', count: allBooks.filter(b => b.status === 'read').length, filter: 'read' },
          { label: 'To Read', count: allBooks.filter(b => b.status === 'unread').length, filter: 'unread' },
        ].map(({ label, count, filter }) => (
          <button
            key={label}
            onClick={() => setSelectedStatus(selectedStatus === filter ? null : filter)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all cursor-pointer shrink-0 ${
              selectedStatus === filter
                ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)] text-[var(--color-primary)]'
                : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text)]'
            }`}
          >
            <span className="text-xs font-medium">{label}</span>
            <span className={`text-lg font-bold ${selectedStatus === filter ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`} style={{ fontFamily: 'var(--font-display)' }}>
              {count}
            </span>
          </button>
        ))}
      </motion.div>

      {/* Search + Controls */}
      <motion.div
        className="flex flex-col sm:flex-row gap-3 mb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, ease }}
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-tertiary)]" />
          <input
            type="text"
            placeholder="Search by title, author, or ISBN…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] pl-10 pr-4 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] transition-all"
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant={showFilters ? 'primary' : 'outline'}
            size="md"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {activeFilters > 0 && (
              <span className="h-5 w-5 rounded-full bg-white/20 text-[10px] font-bold flex items-center justify-center">{activeFilters}</span>
            )}
          </Button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="h-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-sm text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
          >
            <option value="title">Sort: Title</option>
            <option value="author">Sort: Author</option>
            <option value="rating">Sort: Rating</option>
            <option value="year">Sort: Year</option>
            <option value="pages">Sort: Pages</option>
          </select>

          <div className="flex rounded-xl border border-[var(--color-border)] overflow-hidden">
            <button onClick={() => setViewMode('grid')} className={`h-10 w-10 flex items-center justify-center transition-colors cursor-pointer ${viewMode === 'grid' ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)]'}`}>
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button onClick={() => setViewMode('list')} className={`h-10 w-10 flex items-center justify-center transition-colors cursor-pointer ${viewMode === 'list' ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)]'}`}>
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Expandable filter panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            className="mb-6 p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[var(--card-shadow)]"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-[var(--color-text-secondary)]" />
                <span className="text-xs font-semibold text-[var(--color-text)]">Filters</span>
              </div>
              {activeFilters > 0 && (
                <button onClick={clearFilters} className="text-[11px] text-[var(--color-primary)] hover:underline cursor-pointer">
                  Clear all
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider">Genre</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {genres.map(g => (
                    <Chip key={g} label={g} active={selectedGenre === g} onClick={() => setSelectedGenre(selectedGenre === g ? null : g)} />
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider">Language</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {languages.map(l => (
                    <Chip key={l} label={langNames[l] ?? l} active={selectedLanguage === l} onClick={() => setSelectedLanguage(selectedLanguage === l ? null : l)} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results info */}
      {(searchQuery || activeFilters > 0) && (
        <motion.div
          className="flex items-center gap-2 mb-4 text-xs text-[var(--color-text-secondary)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span>Showing {filteredBooks.length} of {allBooks.length} books</span>
          {activeFilters > 0 && (
            <button onClick={clearFilters} className="text-[var(--color-primary)] hover:underline cursor-pointer">Clear filters</button>
          )}
        </motion.div>
      )}

      {/* Book grid/list */}
      {filteredBooks.length === 0 ? (
        <motion.div
          className="flex flex-col items-center justify-center py-20 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <BookOpen className="h-12 w-12 text-[var(--color-text-tertiary)] mb-4" />
          <h3 className="text-base font-semibold text-[var(--color-text)]" style={{ fontFamily: 'var(--font-display)' }}>No books found</h3>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">Try adjusting your search or filters</p>
          <Button variant="outline" className="mt-4" onClick={clearFilters}>Clear all filters</Button>
        </motion.div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredBooks.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} onClick={() => setSelectedBook(book)} />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredBooks.map((book, i) => (
            <BookRow key={book.id} book={book} index={i} onClick={() => setSelectedBook(book)} />
          ))}
        </div>
      )}

      {/* Detail modal */}
      <AnimatePresence>
        {selectedBook && <BookDetail book={selectedBook} onClose={() => setSelectedBook(null)} />}
      </AnimatePresence>
    </div>
  );
}

export { BooksPage };
