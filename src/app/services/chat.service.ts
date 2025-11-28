import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove
} from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private firestore: Firestore, private auth: Auth) {}

  // Escuchar mensajes entre dos usuarios
  listenMessages(chatId: string, callback: (msgs: any[]) => void) {
    const q = query(
      collection(this.firestore, 'chats', chatId, 'messages'),
      orderBy('timestamp', 'asc')
    );
    return onSnapshot(q, snap =>
      callback(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );
  }

  // Enviar mensaje
  async sendMessage(chatId: string, content: string) {
    const user = this.auth.currentUser!;
    await addDoc(collection(this.firestore, 'chats', chatId, 'messages'), {
      senderId: user.uid,
      senderName: user.displayName || user.email,
      content,
      timestamp: serverTimestamp(),
      reactions: []
    });
  }

  // Reaccionar
  async toggleReaction(chatId: string, msgId: string, emoji: string) {
    const user = this.auth.currentUser!;
    const ref = doc(this.firestore, 'chats', chatId, 'messages', msgId);
    await updateDoc(ref, {
      reactions: arrayUnion(`${user.uid}:${emoji}`)
    });
  }

  // Eliminar mensaje
  async deleteMessage(chatId: string, msgId: string) {
    // Implementar soft-delete o borrar doc
  }
}