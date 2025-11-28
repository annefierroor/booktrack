import { Injectable } from '@angular/core';
import { Firestore, collection, getDocs, query, orderBy, limit } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private firestore: Firestore) {}

  async getTopReaders() {
    const q = query(collection(this.firestore, 'users'), orderBy('readingStats.points', 'desc'), limit(10));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }
}