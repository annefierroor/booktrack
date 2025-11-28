import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; // ← necesario para routerLink
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BookCardComponent } from '../../components/book-card/book-card.component';
import { BooksService } from '../../services/books.service';
import { Auth } from '@angular/fire/auth';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule, // ← agregado para routerLink
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatTooltipModule,
    BookCardComponent
  ],
  providers: [BooksService],
  templateUrl: './books.page.html',
  styleUrls: ['./books.page.scss']
})
export class BooksPage implements OnInit {
  writtenBooks: any[] = [];
  registeredBooks: any[] = [];
  categories = ['Romance', 'Fantasía', 'Ciencia Ficción', 'Terror', 'Suspenso'];
  searchTerm = '';
  selectedCategory = '';
  user: any = null;

  constructor(private booksSvc: BooksService, private auth: Auth) {}

  async ngOnInit() {
    this.user = this.auth.currentUser;
    if (this.user) {
      // Libros escritos (localStorage)
      this.writtenBooks = this.loadWrittenBooks();
      // Libros registrados (Firestore)
      this.registeredBooks = await this.booksSvc.getMyBooks(this.user.uid);
      this.filter();
    }
  }

  /* ----------  CLASIFICACIÓN  ---------- */
  loadWrittenBooks(): any[] {
    try {
      return JSON.parse(localStorage.getItem('books_v1') || '[]');
    } catch {
      return [];
    }
  }

  filter() {
    const filterFn = (b: any) => {
      const byCat = this.selectedCategory ? b.category === this.selectedCategory : true;
      const byTerm = this.searchTerm ? b.title.toLowerCase().includes(this.searchTerm.toLowerCase()) : true;
      return byCat && byTerm;
    };
    this.writtenBooks = this.loadWrittenBooks().filter(filterFn);
    this.registeredBooks = this.registeredBooks.filter(filterFn);
  }

  async deleteBook(id: string) {
    if (!confirm('¿Eliminar este libro?')) return;
    // Borramos de localStorage o Firestore según corresponda
    if (this.writtenBooks.some(b => b.id === id)) {
      const updated = this.writtenBooks.filter(b => b.id !== id);
      localStorage.setItem('books_v1', JSON.stringify(updated));
      this.writtenBooks = updated;
    } else {
      await this.booksSvc.deleteBook(id);
      this.registeredBooks = this.registeredBooks.filter(b => b._id !== id);
    }
    this.filter();
  }

  trackById(index: number, item: any) {
    return item.id || item._id || index;
  }
}