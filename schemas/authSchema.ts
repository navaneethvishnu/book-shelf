import { z } from 'zod';
import { isValidGmail } from '../utils/validation.js';

export const signupSchema = z.object({
  name: z
    .string({ error: 'Name, email, and password are required' })
    .trim()
    .min(1, 'Name, email, and password are required'),
  email: z
    .string({ error: 'Name, email, and password are required' })
    .trim()
    .min(1, 'Name, email, and password are required')
    .refine(isValidGmail, 'Email must be a valid @gmail.com address'),
  password: z
    .string({ error: 'Name, email, and password are required' })
    .min(1, 'Name, email, and password are required'),
});

export const loginSchema = z.object({
  email: z
    .string({ error: 'Email and password are required' })
    .trim()
    .min(1, 'Email and password are required')
    .refine(isValidGmail, 'Email must be a valid @gmail.com address'),
  password: z
    .string({ error: 'Email and password are required' })
    .min(1, 'Email and password are required'),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
