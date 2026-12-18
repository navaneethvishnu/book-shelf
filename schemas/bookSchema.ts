import mongoose from 'mongoose';
import { z } from 'zod';

export const bookBodySchema = z.object({
  title: z
    .string({ error: 'Title, author, genre, and publishedYear are required' })
    .trim()
    .min(1, 'Title, author, genre, and publishedYear are required')
    .refine((val) => val.length > 2, 'Title must be greater than 2 characters'),
  author: z
    .string({ error: 'Title, author, genre, and publishedYear are required' })
    .trim()
    .min(1, 'Title, author, genre, and publishedYear are required'),
  genre: z
    .string({ error: 'Title, author, genre, and publishedYear are required' })
    .trim()
    .min(1, 'Title, author, genre, and publishedYear are required'),
  publishedYear: z.preprocess(
    (val) => {
      if (val === undefined || val === null || val === '') return undefined;
      return Number(val);
    },
    z
      .number({
        error: (issue) =>
          issue.input === undefined
            ? 'Title, author, genre, and publishedYear are required'
            : 'Published year must be a valid number',
      })
      .refine((n) => !Number.isNaN(n), 'Published year must be a valid number'),
  ),
});

export const bookIdParamSchema = z.object({
  id: z
    .string()
    .refine((val) => mongoose.Types.ObjectId.isValid(val), 'Invalid book ID'),
});

export type BookBodyInput = z.infer<typeof bookBodySchema>;
