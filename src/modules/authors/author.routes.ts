import { Router } from 'express';
import { enforceJsonContentType } from '../../middleware/contentType';
import {
  createAuthor,
  deleteAuthor,
  getAuthor,
  listAuthorBooks,
  listAuthors,
  updateAuthor,
} from './author.controller';

const router = Router();

router.get('/', listAuthors);
router.post('/', enforceJsonContentType, createAuthor);
router.get('/:id', getAuthor);
router.put('/:id', enforceJsonContentType, updateAuthor);
router.delete('/:id', deleteAuthor);
router.get('/:id/books', listAuthorBooks);

export default router;
