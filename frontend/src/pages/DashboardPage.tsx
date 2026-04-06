import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import type { Easing } from 'framer-motion';
import { BookOpen, Users, Library, Search, ArrowRight, Star, Bookmark, Clock, TrendingUp, X, Globe, Hash, BookMarked } from 'lucide-react';
import { ROUTES } from '@/lib/constants';
import { useAuthors } from '@/hooks/useAuthors';
import { allBooks, spineColors, langNames, statusConfig, type ShelfBook } from '@/lib/bookData';

const ease: Easing = [0.25, 0.1, 0.25, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

/* Pre-compute stable widths/heights */
const shelfLayout = allBooks.map((_, i) => ({
  width: 28 + (((i * 7 + 13) % 11) / 11) * 14,
  height: 100 + (((i * 11 + 3) % 13) / 13) * 50,
}));

/* ─── Book Spine ─── */
function BookSpine({ book, color, width, height, delay, onClick }: {
  book: ShelfBook; color: string; width: number; height: number; delay: number; onClick: () => void;
}) {
  return (
    <motion.div
      className="relative rounded-t-sm rounded-b-[1px] cursor-pointer select-none overflow-hidden shrink-0 group"
      style={{ backgroundColor: color, width: `${width}px`, height: `${height}px` }}
      initial={{ scaleY: 0, originY: 1 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.6, delay, ease }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      title={`${book.title} — ${book.author}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-black/10" />
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10" />
      <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-black/20" />
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/15 rounded-t-sm" />

      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="text-white/80 font-medium leading-none tracking-wide text-center whitespace-nowrap group-hover:text-white transition-colors"
          style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            fontSize: `${Math.min(9, width * 0.28)}px`,
            fontFamily: 'var(--font-display)',
            maxHeight: `${height - 12}px`,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            textShadow: '0 1px 2px rgba(0,0,0,0.4)',
          }}
        >
          {book.title}
        </span>
      </div>

      {width > 30 && (
        <>
          <div className="absolute top-2 left-1.5 right-1.5 h-[1px] bg-white/10" />
          <div className="absolute bottom-2 left-1.5 right-1.5 h-[1px] bg-white/10" />
        </>
      )}
    </motion.div>
  );
}

/* ─── Book Detail Preview Modal ─── */
function BookPreview({ book, color, onClose }: { book: ShelfBook; color: string; onClose: () => void }) {
  const st = statusConfig[book.status];
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative w-full max-w-lg rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xl overflow-hidden"
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        >
          {/* Color band */}
          <div className="h-2" style={{ backgroundColor: color }} />

          <div className="p-6">
            {/* Header */}
            <div className="flex gap-4 mb-5">
              {/* Mini book cover */}
              <div
                className="shrink-0 w-16 h-24 rounded-lg flex items-center justify-center shadow-lg"
                style={{ backgroundColor: color }}
              >
                <BookMarked className="h-7 w-7 text-white/80" />
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-[var(--color-text)] leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
                  {book.title}
                </h2>
                <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">by {book.author}</p>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium text-white" style={{ backgroundColor: st.color }}>
                    {st.label}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] font-medium">
                    {book.genre}
                  </span>
                </div>
              </div>

              <button
                className="self-start h-8 w-8 flex items-center justify-center rounded-lg hover:bg-[var(--color-bg-tertiary)] text-[var(--color-text-tertiary)] hover:text-[var(--color-text)] transition-colors shrink-0"
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Description */}
            {book.description && (
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5 italic" style={{ fontFamily: 'var(--font-display)' }}>
                "{book.description}"
              </p>
            )}

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <DetailItem icon={Star} label="Rating" value={
                <span className="flex items-center gap-1">
                  {book.rating}
                  <span className="flex">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className={`h-3 w-3 ${s <= Math.floor(book.rating) ? 'text-[var(--color-warning)] fill-[var(--color-warning)]' : s - 0.5 <= book.rating ? 'text-[var(--color-warning)] fill-[var(--color-warning)]/50' : 'text-[var(--color-text-tertiary)]'}`} />
                    ))}
                  </span>
                </span>
              } />
              <DetailItem icon={BookOpen} label="Pages" value={`${book.pages.toLocaleString()} pages`} />
              <DetailItem icon={Globe} label="Language" value={langNames[book.language] ?? book.language} />
              <DetailItem icon={Clock} label="Published" value={book.year ? String(book.year) : '—'} />
              <DetailItem icon={Hash} label="ISBN" value={book.isbn} />
              <DetailItem icon={Bookmark} label="Status" value={st.label} />
            </div>

            {/* Footer */}
            <div className="flex justify-end pt-3 border-t border-[var(--color-border)]">
              <button
                className="text-xs font-medium text-[var(--color-primary)] hover:underline"
                onClick={onClose}
              >
                Close preview
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function DetailItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[var(--color-bg-tertiary)]">
      <Icon className="h-3.5 w-3.5 text-[var(--color-text-tertiary)] mt-0.5 shrink-0" />
      <div>
        <div className="text-[10px] text-[var(--color-text-tertiary)] uppercase tracking-wider">{label}</div>
        <div className="text-xs font-medium text-[var(--color-text)] mt-0.5">{typeof value === 'string' ? value : value}</div>
      </div>
    </div>
  );
}

/* ─── Stat Card ─── */
function StatCard({ icon: Icon, value, label, accent, delay }: {
  icon: React.ElementType; value: string | number; label: string; accent: string; delay: number;
}) {
  return (
    <motion.div
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-5 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-shadow"
      variants={fadeUp}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center justify-center h-10 w-10 rounded-xl" style={{ backgroundColor: `${accent}12` }}>
          <Icon className="h-5 w-5" style={{ color: accent }} />
        </div>
        <TrendingUp className="h-4 w-4 text-[var(--color-text-tertiary)]" />
      </div>
      <motion.div
        className="text-2xl font-bold text-[var(--color-text)]"
        style={{ fontFamily: 'var(--font-display)' }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: delay + 0.2, duration: 0.4, ease }}
      >
        {value}
      </motion.div>
      <div className="text-xs text-[var(--color-text-secondary)] mt-0.5">{label}</div>
    </motion.div>
  );
}

/* ─── Progress Bar ─── */
function ProgressBar({ label, value, max, color, delay }: { label: string; value: number; max: number; color: string; delay: number }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-[var(--color-text-secondary)]">{label}</span>
        <span className="font-medium text-[var(--color-text)]">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-[var(--color-bg-tertiary)] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, delay, ease }}
        />
      </div>
    </div>
  );
}

/* ─── Donut Chart ─── */
function DonutChart({ segments, size = 140 }: { segments: { label: string; value: number; color: string }[]; size?: number }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const stroke = 20;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 shrink-0">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--color-bg-tertiary)" strokeWidth={stroke} />
      {segments.map((seg, i) => {
        const dash = (seg.value / total) * circumference;
        const currentOffset = offset;
        offset += dash;
        return (
          <motion.circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${Math.max(0, dash - 4)} ${circumference - Math.max(0, dash - 4)}`}
            strokeDashoffset={-currentOffset}
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={{ strokeDasharray: `${Math.max(0, dash - 4)} ${circumference - Math.max(0, dash - 4)}` }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.15 }}
          />
        );
      })}
      <text x={size / 2} y={size / 2 - 4} textAnchor="middle" className="fill-[var(--color-text)] rotate-90 origin-center" style={{ fontSize: '24px', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        {total}
      </text>
      <text x={size / 2} y={size / 2 + 14} textAnchor="middle" className="fill-[var(--color-text-tertiary)] rotate-90 origin-center" style={{ fontSize: '10px' }}>
        books
      </text>
    </svg>
  );
}

/* ═══════════════════ Dashboard Page ═══════════════════ */
function DashboardPage() {
  const [selectedBook, setSelectedBook] = useState<{ book: ShelfBook; color: string } | null>(null);
  const { data: authorsData } = useAuthors({ page: 1, per_page: 5, sort_by: 'book_count', sort_order: 'desc' });
  const authorCount = authorsData?.meta.total_items ?? 0;
  const topAuthors = authorsData?.data.slice(0, 5) ?? [];

  const totalBooks = allBooks.length;
  const totalPages = allBooks.reduce((s, b) => s + b.pages, 0);
  const avgRating = +(allBooks.reduce((s, b) => s + b.rating, 0) / totalBooks).toFixed(1);
  const readCount = allBooks.filter(b => b.status === 'read').length;
  const readingCount = allBooks.filter(b => b.status === 'reading').length;
  const unreadCount = allBooks.filter(b => b.status === 'unread').length;
  const currentlyReading = allBooks.filter(b => b.status === 'reading');

  const readingStatus = [
    { label: 'Finished', value: readCount, color: 'var(--chart-2)' },
    { label: 'Reading', value: readingCount, color: 'var(--chart-1)' },
    { label: 'To Read', value: unreadCount, color: 'var(--chart-4)' },
  ];

  const genreCounts = allBooks.reduce<Record<string, number>>((acc, b) => { acc[b.genre] = (acc[b.genre] || 0) + 1; return acc; }, {});
  const genres = Object.entries(genreCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([label, value], i) => ({ label, value, color: `var(--chart-${(i % 6) + 1})` }));

  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      {/* Hero */}
      <motion.div variants={fadeUp} className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-text)] tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
          Your Library
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
          {totalBooks} books across {authorCount} authors — keep reading.
        </p>
      </motion.div>

      {/* Book shelf */}
      <motion.div variants={fadeUp} className="mb-8 rounded-2xl bg-[var(--color-bg-warm)] border border-[var(--color-border)] overflow-hidden">
        <div className="px-5 pt-5 pb-0 overflow-x-auto">
          <div className="flex items-end gap-[3px] min-w-max" style={{ height: '160px' }}>
            {allBooks.map((book, i) => (
              <BookSpine
                key={i}
                book={book}
                color={spineColors[i % spineColors.length]}
                width={shelfLayout[i].width}
                height={shelfLayout[i].height}
                delay={0.05 + i * 0.025}
                onClick={() => setSelectedBook({ book, color: spineColors[i % spineColors.length] })}
              />
            ))}
          </div>
        </div>
        <div className="h-3 bg-gradient-to-b from-[var(--color-border)] to-[var(--color-border-hover)] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_2px_4px_rgba(0,0,0,0.1)]" />
        <div className="px-5 py-2 text-[10px] text-[var(--color-text-tertiary)] text-center">Click a book spine to preview details</div>
      </motion.div>

      {/* Book preview modal */}
      {selectedBook && (
        <BookPreview
          book={selectedBook.book}
          color={selectedBook.color}
          onClose={() => setSelectedBook(null)}
        />
      )}

      {/* Stat cards */}
      <motion.div variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={BookOpen} value={totalBooks} label="Total Books" accent="#c0753a" delay={0.1} />
        <StatCard icon={Users} value={authorCount} label="Authors" accent="#2d6a4f" delay={0.2} />
        <StatCard icon={Library} value={5} label="Collections" accent="#8b5e3c" delay={0.3} />
        <StatCard icon={Bookmark} value={totalPages.toLocaleString()} label="Pages Read" accent="#d4a843" delay={0.4} />
      </motion.div>

      {/* Two-column content */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
        <div className="lg:col-span-3 space-y-6">
          {/* Reading progress */}
          <motion.div variants={fadeUp} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--card-shadow)]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-semibold text-[var(--color-text)]" style={{ fontFamily: 'var(--font-display)' }}>Reading Progress</h2>
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-[var(--color-warning)] fill-[var(--color-warning)]" />
                <span className="text-sm font-bold text-[var(--color-text)]">{avgRating}</span>
                <span className="text-xs text-[var(--color-text-tertiary)]">avg</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <DonutChart segments={readingStatus} size={140} />
              <div className="flex-1 space-y-4 w-full">
                {readingStatus.map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                    <span className="text-xs text-[var(--color-text-secondary)] flex-1">{s.label}</span>
                    <span className="text-sm font-bold text-[var(--color-text)]">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Genre breakdown */}
          <motion.div variants={fadeUp} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--card-shadow)]">
            <h2 className="text-sm font-semibold text-[var(--color-text)] mb-5" style={{ fontFamily: 'var(--font-display)' }}>By Genre</h2>
            <div className="space-y-3">
              {genres.map((g, i) => (
                <ProgressBar key={i} label={g.label} value={g.value} max={Math.max(...genres.map(x => x.value))} color={g.color} delay={0.3 + i * 0.08} />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {/* Top Authors */}
          <motion.div variants={fadeUp} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--card-shadow)]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-[var(--color-text)]" style={{ fontFamily: 'var(--font-display)' }}>Top Authors</h2>
              <Link to={ROUTES.authors} className="text-xs text-[var(--color-primary)] hover:underline no-underline font-medium">View all</Link>
            </div>
            <div className="space-y-2">
              {topAuthors.map((author, i) => (
                <motion.div
                  key={author.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.06, ease }}
                >
                  <Link
                    to={ROUTES.authorDetail(author.id)}
                    className="flex items-center gap-3 p-2.5 -mx-1 rounded-xl hover:bg-[var(--color-bg-tertiary)] transition-colors no-underline group"
                  >
                    <div className="flex items-center justify-center h-9 w-9 rounded-lg text-xs font-bold text-white shrink-0" style={{ backgroundColor: spineColors[i % spineColors.length] }}>
                      {author.first_name[0]}{author.last_name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[var(--color-text)] truncate group-hover:text-[var(--color-primary)] transition-colors">{author.first_name} {author.last_name}</div>
                      <div className="text-[11px] text-[var(--color-text-tertiary)]">{author.book_count} {author.book_count === 1 ? 'book' : 'books'}</div>
                    </div>
                  </Link>
                </motion.div>
              ))}
              {topAuthors.length === 0 && <p className="text-xs text-[var(--color-text-tertiary)] py-4 text-center italic">No authors yet</p>}
            </div>
          </motion.div>

          {/* Currently reading */}
          <motion.div variants={fadeUp} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--card-shadow)]">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-[var(--color-primary)]" />
              <h2 className="text-sm font-semibold text-[var(--color-text)]" style={{ fontFamily: 'var(--font-display)' }}>Currently Reading</h2>
            </div>
            <div className="space-y-2.5">
              {currentlyReading.map((book, i) => {
                const bookIdx = allBooks.indexOf(book);
                return (
                  <motion.button
                    key={i}
                    className="w-full flex items-center gap-3 p-2.5 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border)] transition-colors text-left cursor-pointer"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08, ease }}
                    onClick={() => setSelectedBook({ book, color: spineColors[bookIdx % spineColors.length] })}
                  >
                    <div className="h-8 w-[6px] rounded-full shrink-0" style={{ backgroundColor: spineColors[bookIdx % spineColors.length] }} />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-medium text-[var(--color-text)] truncate block">{book.title}</span>
                      <span className="text-[10px] text-[var(--color-text-tertiary)]">{book.author}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div variants={fadeUp} className="space-y-2">
            {[
              { to: ROUTES.authors, label: 'Browse Authors', icon: Users, available: true },
              { to: ROUTES.books, label: 'Browse Books', icon: BookOpen, available: false },
              { to: ROUTES.search, label: 'Search Library', icon: Search, available: false },
            ].map(({ to, label, icon: Icon, available }, i) => (
              <Link key={i} to={to} className="group flex items-center gap-3 p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:border-[var(--color-primary)]/20 transition-all no-underline">
                <Icon className="h-4 w-4 text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors" />
                <span className="text-xs font-medium text-[var(--color-text)] flex-1">{label}</span>
                {!available && <span className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--color-bg-tertiary)] text-[var(--color-text-tertiary)]">Soon</span>}
                <ArrowRight className="h-3.5 w-3.5 text-[var(--color-text-tertiary)] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export { DashboardPage };
