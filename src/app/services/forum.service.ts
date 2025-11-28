import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
  deleteDoc
} from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';
import { Post } from '../models/forum.model';

@Injectable({ providedIn: 'root' })
export class ForumService {
  constructor(private firestore: Firestore, private auth: Auth) {}

  // Escuchar posts en tiempo real
  listenPosts(callback: (posts: any[]) => void) {
    const q = query(
      collection(this.firestore, 'forumPosts'),
      orderBy('createdAt', 'desc')
    );
    return onSnapshot(q, snap =>
      callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))))
    ;
  }

  // Crear post
  async createPost(data: Omit<Post, 'id' | 'createdAt' | 'comments'>) {
    const user = this.auth.currentUser!;
    await addDoc(collection(this.firestore, 'forumPosts'), {
      ...data,
      userId: user.uid,
      userName: user.displayName || user.email,
      userPhoto: user.photoURL || '',
      createdAt: serverTimestamp(),
      reactions: {},
      comments: []
    });
  }

  // Reaccionar
  async toggleReaction(postId: string, emoji: string) {
    const user = this.auth.currentUser!;
    const ref = doc(this.firestore, 'forumPosts', postId);
    const field = `reactions.${emoji}`;
    await updateDoc(ref, {
      [field]: arrayUnion(user.uid)
    });
  }

  // Comentar
  async addComment(postId: string, content: string) {
    const user = this.auth.currentUser!;
    const ref = doc(this.firestore, 'forumPosts', postId);
    const comment = {
      id: Math.random().toString(36).slice(2),
      userId: user.uid,
      userName: user.displayName || user.email,
      userPhoto: user.photoURL || '',
      content,
      createdAt: serverTimestamp()
    };
    await updateDoc(ref, { comments: arrayUnion(comment) });
  }

  // Eliminar post (solo propietario)
  async deletePost(postId: string) {
    await deleteDoc(doc(this.firestore, 'forumPosts', postId));
  }
}