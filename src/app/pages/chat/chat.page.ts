import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Auth } from '@angular/fire/auth';
import { ChatService } from '../../services/chat.service';
import { Unsubscribe } from 'firebase/firestore';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatListModule,
    MatBadgeModule,
    MatSnackBarModule
  ],
  providers: [ChatService],
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss']
})
export class ChatPage implements OnInit, OnDestroy {
  contacts: any[] = [];
  activeContact: any = null;
  messages: any[] = [];
  newMsg = '';
  user: any = null;
  private unsub!: Unsubscribe;

  constructor(
    private chat: ChatService,
    private auth: Auth,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.user = this.auth.currentUser;
    this.loadContacts();
  }

  ngOnDestroy() {
    this.unsub?.();
  }

  loadContacts() {
    this.contacts = [
      { id: 'system', name: 'BookTrack Bot', photo: '', status: 'online', unread: 0 },
      { id: 'user2', name: 'Lector Anónimo', photo: '', status: 'online', unread: 2 }
    ];
  }

  selectContact(contact: any) {
    this.activeContact = contact;
    this.unsub?.();
    const chatId = this.getChatId(this.user!.uid, contact.id);
    this.unsub = this.chat.listenMessages(chatId, msgs => (this.messages = msgs));
  }

  getChatId(uid1: string, uid2: string): string {
    return uid1 < uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
  }

  sendMessage() {
    if (!this.newMsg.trim() || !this.activeContact) return;
    const chatId = this.getChatId(this.user!.uid, this.activeContact.id);
    this.chat.sendMessage(chatId, this.newMsg);
    this.newMsg = '';
  }

  getAvatar(name: string): string {
    return name.charAt(0).toUpperCase();
  }

  isOnline(contact: any): boolean {
    return contact.status === 'online';
  }

  // ✅ Métodos agregados
  replyTo(msg: any) {
    this.newMsg = `@${msg.senderName} ${msg.content.substring(0, 20)}... `;
  }

  async deleteMsg(msg: any) {
    if (msg.senderId !== this.user?.uid) return;
    const chatId = this.getChatId(this.user!.uid, this.activeContact!.id);
    if (confirm('¿Eliminar este mensaje?')) {
      // Aquí iría: await this.chat.deleteMessage(chatId, msg.id);
      this.snack.open('Mensaje eliminado', 'Cerrar', { duration: 2000 });
    }
  }

  toggleReaction(msg: any) {
    const chatId = this.getChatId(this.user!.uid, this.activeContact!.id);
    this.chat.toggleReaction(chatId, msg.id, '👍');
  }
}