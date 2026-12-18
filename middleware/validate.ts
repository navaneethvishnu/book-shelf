import type { NextFunction, Request, Response } from 'express';
import type { z } from 'zod';

type ValidationTarget = 'body' | 'params';

export function validate<T extends z.ZodType>(
  schema: T,
  target: ValidationTarget = 'body',
) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[target]);
    if (!result.success) {
      const message = result.error.issues[0]?.message || 'Validation failed';
      res.status(400).json({ error: message });
      return;
    }

    if (target === 'body') {
      req.body = result.data;
    } else {
      req.params = result.data as Request['params'];
    }

    next();
  };
}
