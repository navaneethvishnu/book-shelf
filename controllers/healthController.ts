import type { NextFunction, Request, Response } from 'express';

export function getHealth(
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  try {
    res.status(200).json({
      status: 'ok',
      message: 'Express server is running',
    });
  } catch (error) {
    next(error);
  }
}
