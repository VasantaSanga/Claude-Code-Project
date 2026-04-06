import { FileQuestion } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

function NotFoundPage() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-24 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="flex items-center justify-center h-20 w-20 rounded-2xl bg-[var(--color-bg-tertiary)] mb-6"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <FileQuestion className="h-10 w-10 text-[var(--color-text-tertiary)]" />
      </motion.div>
      <h1 className="text-5xl font-bold text-[var(--color-text)] mb-2">404</h1>
      <p className="text-sm text-[var(--color-text-secondary)] max-w-md mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/">
        <Button variant="outline">Go Home</Button>
      </Link>
    </motion.div>
  );
}

export { NotFoundPage };
