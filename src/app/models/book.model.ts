// src/app/models/book.model.ts
export interface Book {
  id?: string;
  title: string;
  author: string;
  category: string;
  description: string;
  coverImage?: string;
  chapters: Chapter[];
  publishedAt: Date;
  userId: string;
  tags: string[];
  rating: number;
  reads: number;
}

export interface Chapter {
  id?: string;
  title: string;
  content: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}