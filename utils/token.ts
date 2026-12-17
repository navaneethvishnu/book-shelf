import jwt from 'jsonwebtoken';
import { jwtSecret, jwtExpiresIn } from '../config/env.js';

export interface TokenPayload {
  id: string;
  email: string;
}

export function createToken(id: string, email: string): string {
  return jwt.sign({ id, email }, jwtSecret, { expiresIn: jwtExpiresIn });
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, jwtSecret) as TokenPayload;
}
