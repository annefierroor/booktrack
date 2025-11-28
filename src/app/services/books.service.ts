import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  updateDoc,
  deleteDoc
} from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class BooksService {
  constructor(private firestore: Firestore) {}

  /* ----------  CRUD BÁSICO  ---------- */

  async createBook(data: any): Promise<string> {
    const ref = await addDoc(collection(this.firestore, 'books'), data);
    return ref.id;
  }

  async getBook(id: string): Promise<any> {
    const snap = await getDoc(doc(this.firestore, `books/${id}`));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  }

  async getMyBooks(userId: string): Promise<any[]> {
    const q = query(
      collection(this.firestore, 'books'),
      where('userId', '==', userId),
      orderBy('publishedAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async getPopularBooks(): Promise<any[]> {
    const q = query(collection(this.firestore, 'books'), orderBy('reads', 'desc'), limit(10));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async getRecommendedBooks(): Promise<any[]> {
    const q = query(collection(this.firestore, 'books'), limit(10));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  /* ----------  NUEVOS  ---------- */
  async deleteBook(id: string): Promise<void> {
    await deleteDoc(doc(this.firestore, 'books', id));
  }

  async updateChapters(bookId: string, chapters: any[]): Promise<void> {
    const ref = doc(this.firestore, 'books', bookId);
    await updateDoc(ref, { chapters });
  }

  async updateBook(bookId: string, data: Partial<{ title: string; author: string }>): Promise<void> {
    const ref = doc(this.firestore, 'books', bookId);
    await updateDoc(ref, data);
  }
}