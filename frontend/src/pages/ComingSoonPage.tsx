import { BookOpen } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface ComingSoonPageProps {
  title: string;
  description?: string;
}

const spineColors = ['#8b5e3c', '#2d6a4f', '#c0753a', '#6b4226', '#4a7c59'];

function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Mini bookshelf animation */}
      <div className="flex items-end gap-[3px] mb-8 p-4 rounded-xl bg-[var(--color-bg-warm)] border border-[var(--color-border)]">
        {[70, 55, 80, 60, 75, 50, 65].map((h, i) => (
          <motion.div
            key={i}
            className="rounded-sm"
            style={{ backgroundColor: spineColors[i % spineColors.length], width: '14px', height: `${h}px` }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-sm" />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="flex items-center justify-center h-14 w-14 rounded-2xl bg-[var(--color-primary-light)] mb-5"
        animate={{ rotate: [0, -3, 3, 0] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
      >
        <BookOpen className="h-7 w-7 text-[var(--color-primary)]" />
      </motion.div>
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>{title}</h1>
      <p className="text-sm text-[var(--color-text-secondary)] max-w-sm mb-8">
        {description || 'This section is being crafted. The backend API for this module is not yet implemented.'}
      </p>
      <Link to="/">
        <Button variant="outline">Back to Library</Button>
      </Link>
    </motion.div>
  );
}

export { ComingSoonPage };
