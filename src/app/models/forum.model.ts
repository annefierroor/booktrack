export interface Post {
  id?: string;
  title: string;
  content: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  createdAt: any;
  updatedAt?: any;
  spoilers: boolean;
  reactions: Record<string, string[]>; // emoji → [uid1, uid2, ...]
  comments: Comment[];
}

export interface Comment {
  id?: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  content: string;
  createdAt: any;
  replies?: Comment[];
}