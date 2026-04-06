import { AlertTriangle } from 'lucide-react';
import type { ApiError } from '@/types/common';

interface ErrorAlertProps {
  error: ApiError | Error | unknown;
}

function getErrorMessage(error: unknown): string {
  if (!error) return 'An unexpected error occurred';
  if (typeof error === 'object' && 'message' in error) {
    return (error as { message: string }).message;
  }
  return 'An unexpected error occurred';
}

function ErrorAlert({ error }: ErrorAlertProps) {
  return (
    <div className="rounded-lg border border-[var(--color-danger)] bg-red-50 dark:bg-red-950 p-4 flex items-start gap-3">
      <AlertTriangle className="h-5 w-5 text-[var(--color-danger)] shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-medium text-[var(--color-danger)]">Error</p>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">{getErrorMessage(error)}</p>
      </div>
    </div>
  );
}

export { ErrorAlert };
