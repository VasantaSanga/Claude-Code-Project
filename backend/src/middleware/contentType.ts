import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

export function enforceJsonContentType(req: Request, _res: Response, next: NextFunction): void {
  const contentType = req.headers['content-type'];
  if (!contentType || !contentType.includes('application/json')) {
    next(AppError.badRequest('Content-Type must be application/json'));
    return;
  }
  next();
}
