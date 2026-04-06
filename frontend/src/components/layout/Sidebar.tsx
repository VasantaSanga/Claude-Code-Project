import { NavLink } from 'react-router';
import { BookOpen, Users, Library, Search, LayoutDashboard, X, BookMarked } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/authors', icon: Users, label: 'Authors' },
  { to: '/books', icon: BookOpen, label: 'Books' },
  { to: '/collections', icon: Library, label: 'Collections' },
  { to: '/search', icon: Search, label: 'Search' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <motion.div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          'fixed top-0 left-0 z-40 h-full w-[var(--sidebar-width)] bg-[var(--sidebar-bg)] flex flex-col transition-transform duration-300 ease-out lg:translate-x-0 overflow-hidden',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Decorative grain texture overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />

        {/* Logo */}
        <div className="relative flex items-center gap-3 px-5 py-5">
          <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-[var(--color-primary)] shadow-lg shadow-[var(--color-primary)]/20">
            <BookMarked className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-base font-semibold text-[var(--sidebar-text-active)]" style={{ fontFamily: 'var(--font-display)' }}>BookShelf</div>
            <div className="text-[10px] text-[var(--sidebar-text)] font-medium tracking-wider">Personal Library</div>
          </div>
          <button className="ml-auto lg:hidden text-[var(--sidebar-text)] hover:text-white transition-colors" onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Divider */}
        <div className="mx-5 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Nav items */}
        <nav className="relative flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 relative overflow-hidden',
                  isActive
                    ? 'bg-[var(--sidebar-active-bg)] text-[var(--color-primary)]'
                    : 'text-[var(--sidebar-text)] hover:bg-[var(--sidebar-hover)] hover:text-[var(--sidebar-text-active)]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[var(--color-primary)]"
                      layoutId="sidebarIndicator"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom reading quote */}
        <div className="relative px-5 pb-5">
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            <p className="text-[11px] text-[var(--sidebar-text)] italic leading-relaxed" style={{ fontFamily: 'var(--font-display)' }}>
              "A reader lives a thousand lives before he dies."
            </p>
            <p className="text-[10px] text-white/30 mt-1.5">— George R.R. Martin</p>
          </div>
        </div>
      </aside>
    </>
  );
}

export { Sidebar };
