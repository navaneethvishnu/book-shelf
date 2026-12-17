import mongoose from 'mongoose';
import { mongoUri } from './env.js';

export async function connectDB(): Promise<void> {
  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
}
