export interface ValidationDetail {
  field: string;
  message: string;
}

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly details?: ValidationDetail[]
  ) {
    super(message);
    this.name = 'AppError';
    Object.setPrototypeOf(this, new.target.prototype);
  }

  static notFound(resource: string, id?: unknown): AppError {
    const msg = id !== undefined
      ? `${resource} with id ${id} not found`
      : `${resource} not found`;
    return new AppError(404, 'NOT_FOUND', msg);
  }

  static conflict(message: string): AppError {
    return new AppError(409, 'CONFLICT', message);
  }

  static dependencyExists(message: string): AppError {
    return new AppError(409, 'DEPENDENCY_EXISTS', message);
  }

  static validation(details: ValidationDetail[]): AppError {
    return new AppError(422, 'VALIDATION_ERROR', 'Validation failed', details);
  }

  static badRequest(message: string): AppError {
    return new AppError(400, 'BAD_REQUEST', message);
  }

  static internal(message = 'An unexpected error occurred'): AppError {
    return new AppError(500, 'INTERNAL_ERROR', message);
  }
}
