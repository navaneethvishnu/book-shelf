import 'dotenv/config';
import type { SignOptions } from 'jsonwebtoken';
import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  MONGO_URI: z
    .string()
    .min(1)
    .default('mongodb://127.0.0.1:27017/express_authentication'),
  JWT_SECRET: z.string().min(1).default('dev-secret-key'),
  JWT_EXPIRES_IN: z.string().min(1).default('1d'),
});

const env = envSchema.parse(process.env);

export const port = env.PORT;
export const nodeEnv = env.NODE_ENV;
export const mongoUri = env.MONGO_URI;
export const jwtSecret = env.JWT_SECRET;
export const jwtExpiresIn = env.JWT_EXPIRES_IN as SignOptions['expiresIn'];
