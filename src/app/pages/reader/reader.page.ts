import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BooksService } from '../../services/books.service';
import { Auth } from '@angular/fire/auth';

@Component({
  selector: 'app-reader',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './reader.page.html',
  styleUrls: ['./reader.page.scss']
})
export class ReaderPage implements OnInit {
  book: any = null;
  user: any = null;

  // Controles de lectura
  fontSize = 18;
  underlined = false;
  currentBg = '#ffffff';
  currentFg = '#2d1b69';
  customBg = '#ffffff';
  customFg = '#2d1b69';

  themes = [
    { name: 'Claro', bg: '#ffffff', fg: '#2d1b69' },
    { name: 'Sepia', bg: '#f4f1ed', fg: '#5b4a7d' },
    { name: 'Oscuro', bg: '#1f1a33', fg: '#e9d7fe' },
    { name: 'Alto contr.', bg: '#000000', fg: '#ffff00' }
  ];

  constructor(
    private route: ActivatedRoute,
    private booksSvc: BooksService,
    private auth: Auth
  ) {}

  ngOnInit() {
    this.user = this.auth.currentUser;
    const bookId = this.route.snapshot.paramMap.get('id');
    if (bookId) this.loadBook(bookId);
  }

  loadBook(id: string): void {
    // 1. Intenta desde localStorage (escritos)
    const fromStorage = JSON.parse(localStorage.getItem('books_v1') || '[]');
    const found = fromStorage.find((b: any) => b.id === id);
    if (found) {
      this.book = found;
      return;
    }

    // 2. Si no está, busca en Firestore (registrados)
    this.booksSvc.getBook(id).then(book => {
      if (book) {
        this.book = book;
      } else {
        alert('Libro no encontrado');
      }
    });
  }

  // Controles de lectura
  changeFontSize(delta: number): void {
    const nuevo = this.fontSize + delta;
    if (nuevo >= 14 && nuevo <= 30) this.fontSize = nuevo;
  }

  applyTheme(t: any): void {
    this.currentBg = t.bg;
   
  }

  applyCustom(): void {
    this.currentBg = this.customBg;
    this.currentFg = this.customFg;
  }

  toggleUnderline(): void
  {
    this.underlined = !this.underlined;
  }
}