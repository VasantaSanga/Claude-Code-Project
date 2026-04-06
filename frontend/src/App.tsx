import { BrowserRouter, Routes, Route } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { AuthorsListPage } from '@/pages/authors/AuthorsListPage';
import { AuthorDetailPage } from '@/pages/authors/AuthorDetailPage';
import { AuthorNewPage } from '@/pages/authors/AuthorNewPage';
import { AuthorEditPage } from '@/pages/authors/AuthorEditPage';
import { BooksPage } from '@/pages/books/BooksPage';
import { ComingSoonPage } from '@/pages/ComingSoonPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/authors" element={<AuthorsListPage />} />
            <Route path="/authors/new" element={<AuthorNewPage />} />
            <Route path="/authors/:id" element={<AuthorDetailPage />} />
            <Route path="/authors/:id/edit" element={<AuthorEditPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/collections" element={<ComingSoonPage title="Collections" description="Collection management is coming soon. The backend API for collections is not yet implemented." />} />
            <Route path="/collections/*" element={<ComingSoonPage title="Collections" />} />
            <Route path="/search" element={<ComingSoonPage title="Search" description="Unified search is coming soon. The backend API for search is not yet implemented." />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
