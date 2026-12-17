import type { Types } from 'mongoose';

export interface IBook {
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  coverImage: string;
  createdBy: Types.ObjectId;
}
