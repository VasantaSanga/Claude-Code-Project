import { Request, Response } from 'express';
import { AppError } from '../../errors/AppError';
import { asyncHandler } from '../../utils/asyncHandler';
import * as service from './author.service';
import {
  CreateAuthorSchema,
  ListAuthorBooksQuerySchema,
  ListAuthorsQuerySchema,
  UpdateAuthorSchema,
} from './author.schema';

function parseId(param: string): number {
  const id = parseInt(param, 10);
  if (isNaN(id)) throw AppError.badRequest('Invalid author ID');
  return id;
}

export const listAuthors = asyncHandler(async (req: Request, res: Response) => {
  const query = ListAuthorsQuerySchema.parse(req.query);
  const result = await service.list(query);
  res.json(result);
});

export const getAuthor = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const author = await service.getById(id);
  res.json({ data: author });
});

export const createAuthor = asyncHandler(async (req: Request, res: Response) => {
  const input = CreateAuthorSchema.parse(req.body);
  const author = await service.create(input);
  res.status(201).json({ data: author });
});

export const updateAuthor = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const input = UpdateAuthorSchema.parse(req.body);
  const author = await service.update(id, input);
  res.json({ data: author });
});

export const deleteAuthor = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  await service.remove(id);
  res.status(204).send();
});

export const listAuthorBooks = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  const query = ListAuthorBooksQuerySchema.parse(req.query);
  const result = await service.listBooksByAuthor(id, query);
  res.json(result);
});
