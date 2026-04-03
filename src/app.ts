import express from 'express';
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFound';
import authorRoutes from './modules/authors/author.routes';

export function createApp() {
  const app = express();
  app.use(express.json());

  app.use('/api/authors', authorRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
