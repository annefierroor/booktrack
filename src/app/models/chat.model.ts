export interface ChatContact {
  id: string;
  name: string;
  photo?: string;
  status: 'online' | 'offline';
  unread: number;
  lastMessage?: string;
  lastTime?: any;
}

export interface ChatMessage {
  id?: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: any;
  reactions?: string[];
  replyTo?: string;
}