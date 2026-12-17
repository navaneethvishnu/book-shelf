import 'dotenv/config';
import type { SignOptions } from 'jsonwebtoken';

export const port = Number(process.env.PORT) || 3000;
export const nodeEnv = process.env.NODE_ENV || 'development';
export const mongoUri =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/express_authentication';
export const jwtSecret = process.env.JWT_SECRET || 'dev-secret-key';
export const jwtExpiresIn = (process.env.JWT_EXPIRES_IN ||
  '1d') as SignOptions['expiresIn'];
