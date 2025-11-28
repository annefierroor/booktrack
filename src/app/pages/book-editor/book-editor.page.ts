import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BehaviorSubject } from 'rxjs';

/* ----------  INTERFACES  ---------- */
interface Chapter { title: string; content: string; }
interface Book   { id: string; title: string; chapters: Chapter[]; }

@Component({
  selector: 'app-book-editor',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatInputModule,
    MatListModule,
    MatTooltipModule,
    MatSnackBarModule
  ],
  templateUrl: './book-editor.page.html',
  styleUrls: ['./book-editor.page.scss']
})
export class BookEditorPage implements OnInit {
  /* ==========  READER SETTINGS  ========== */
  fontSize     = 18;
  underlined   = false;
  currentBg    = '#ffffff';
  currentFg    = '#2d1b69';
  customBg     = '#ffffff';
  customFg     = '#2d1b69';
  fullBookMode = false;

  themes = [
    { name: 'Claro',     bg: '#ffffff', fg: '#2d1b69' },
    { name: 'Sepia',     bg: '#f4f1ed', fg: '#5b4a7d' },
    { name: 'Oscuro',    bg: '#1f1a33', fg: '#e9d7fe' },
    { name: 'Alto contr.', bg: '#000000', fg: '#ffff00' }
  ];

  /* ==========  ESTADO  ========== */
  private booksSubject = new BehaviorSubject<Book[]>(this.loadFromStorage());
  books$ = this.booksSubject.asObservable();
  activeBookId: string | null = null;
  modalChapter: Chapter | null = null;
  modalIndex = 0;
  editing = false;

  /* ----------  GETTER PARA TEMPLATE  ---------- */
  get maxChapterIndex(): number {
    return this.activeBook ? this.activeBook.chapters.length - 1 : -1;
  }

  constructor(private snack: MatSnackBar) {}

  ngOnInit() {
    const [first] = this.booksSubject.value;
    if (first) this.selectBook(first.id);
  }

  /* ----------  READER METHODS  ---------- */
  changeFontSize(delta: number) {
    const nuevo = this.fontSize + delta;
    if (nuevo >= 14 && nuevo <= 30) this.fontSize = nuevo;
  }

  applyTheme(t: typeof this.themes[0]) {
    this.currentBg = t.bg;
    this.currentFg = t.fg;
  }

  applyCustom() {
    this.currentBg = this.customBg;
    this.currentFg = this.customFg;
  }

  toggleUnderline() {
    this.underlined = !this.underlined;
  }

  /* ----------  BOOKS  ---------- */
  selectBook(id: string) {
    this.activeBookId = id;
  }

  get activeBook(): Book | undefined {
    return this.booksSubject.value.find(b => b.id === this.activeBookId);
  }

  addBook() {
    const title = prompt('Título del nuevo libro:');
    if (!title?.trim()) return;
    const newBook: Book = {
      id: self.crypto.randomUUID(),
      title: title.trim(),
      chapters: []
    };
    const updated = [...this.booksSubject.value, newBook];
    this.booksSubject.next(updated);
    this.saveToStorage(updated);
    this.selectBook(newBook.id);
  }

  deleteBook() {
    if (!this.activeBook || !confirm(`¿Eliminar "${this.activeBook.title}"?`)) return;
    const updated = this.booksSubject.value.filter(b => b.id !== this.activeBookId);
    this.booksSubject.next(updated);
    this.saveToStorage(updated);
    this.activeBookId = updated[0]?.id || null;
  }

  /* ----------  CHAPTERS  ---------- */
  addChapter() {
    const book = this.activeBook;
    if (!book) return;
    book.chapters.push({ title: '', content: '' });
    this.updateBook(book);
    this.openChapterModal(book.chapters.length - 1);
    this.editing = true;
  }

  editChapter(index: number) {
    this.openChapterModal(index);
    this.editing = true;
  }

  deleteChapter(index: number) {
    if (!confirm('¿Eliminar este capítulo?')) return;
    const book = this.activeBook!;
    book.chapters.splice(index, 1);
    this.updateBook(book);
    this.snack.open('Capítulo eliminado', 'Cerrar', { duration: 2000 });
  }

  openChapterModal(index: number) {
    const book = this.activeBook!;
    this.modalIndex = index;
    this.modalChapter = { ...book.chapters[index] };
    this.editing = false;
  }

  saveModalChapter() {
    const book = this.activeBook!;
    book.chapters[this.modalIndex] = { ...this.modalChapter! };
    this.updateBook(book);
    this.snack.open('Capítulo guardado', 'Cerrar', { duration: 2000 });
    this.editing = false;
  }

  closeModal() {
    this.modalChapter = null;
  }

  /* ----------  NAVEGACIÓN  ---------- */
  navigateChapter(delta: number): void {
    if (!this.activeBook) return;
    const newIndex = this.modalIndex + delta;
    if (newIndex < 0 || newIndex >= this.activeBook.chapters.length) return;
    this.modalIndex = newIndex;
    this.modalChapter = { ...this.activeBook.chapters[newIndex] };
  }

  /* ----------  LIBRO COMPLETO  ---------- */
  openFullBook(): void {
    if (!this.activeBook) return;
    this.fullBookMode = true;
    this.editing = false;
    this.modalChapter = null;
  }

  /* ----------  AUX  ---------- */
  private updateBook(book: Book) {
    const updated = this.booksSubject.value.map(b => b.id === book.id ? book : b);
    this.booksSubject.next(updated);
    this.saveToStorage(updated);
  }

  private saveToStorage(books: Book[]) {
    localStorage.setItem('books_v1', JSON.stringify(books));
  }

  private loadFromStorage(): Book[] {
    try {
      return JSON.parse(localStorage.getItem('books_v1') || '[]');
    } catch {
      return [];
    }
  }
}