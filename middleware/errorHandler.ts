import type { NextFunction, Request, Response } from 'express';

export function errorHandler(
  err: Error & { statusCode?: number },
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  res.status(err.statusCode || 500).json({
    error: err.message || 'Internal Server Error',
  });
}
