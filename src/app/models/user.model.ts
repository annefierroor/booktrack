// src/app/models/user.model.ts
export interface User {
  id?: string;
  email: string;
  username: string;
  fullName: string;
  avatar?: string;
  preferences: string[];
  readingStats: ReadingStats;
  createdAt: Date;
}

export interface ReadingStats {
  booksRead: number;
  chaptersRead: number;
  readingTime: number;
  points: number;
  level: number;
}