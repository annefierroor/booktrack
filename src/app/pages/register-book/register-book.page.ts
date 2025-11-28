import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { BooksService } from '../../services/books.service';
import { Router, RouterModule } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Auth } from '@angular/fire/auth';
import { getDownloadURL, getStorage, ref, uploadBytes } from '@angular/fire/storage';

@Component({
  selector: 'app-register-book',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatIconModule,
    RouterModule,
    MatSnackBarModule
  ],
  providers: [BooksService],
  templateUrl: './register-book.page.html',
  styleUrls: ['./register-book.page.scss']
})
export class RegisterBookPage {
  form: FormGroup;
  categories = ['Romance', 'Fantasía', 'Ciencia Ficción', 'Terror', 'Suspenso', 'Histórica', 'Juvenil', 'Autoayuda', 'Negocios', 'Poesía'];
  pdfFile: File | null = null;
  pdfUrl: string | null = null;

  constructor(
    private fb: FormBuilder,
    private books: BooksService,
    private router: Router,
    private snack: MatSnackBar,
    private auth: Auth
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      category: ['', Validators.required],
      description: ['', Validators.required],
      tags: ['']
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      this.pdfFile = file;
      this.snack.open('PDF seleccionado', 'Cerrar', { duration: 2000 });
    } else {
      this.snack.open('Por favor selecciona un archivo PDF', 'Cerrar', { duration: 3000 });
    }
  }

  async uploadPdf(): Promise<string | null> {
    if (!this.pdfFile) return null;
    const storage = getStorage();
    const user = this.auth.currentUser!;
    const path = `books/${user.uid}/${Date.now()}_${this.pdfFile.name}`;
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, this.pdfFile);
    return await getDownloadURL(storageRef);
  }

  async submit() {
    if (this.form.invalid) return;

    const user = this.auth.currentUser;
    if (!user) {
      this.snack.open('Debes estar logueado', 'Cerrar', { duration: 3000 });
      return;
    }

    this.snack.open('Subiendo libro...', 'Cerrar', { duration: 3000 });

    const pdfUrl = await this.uploadPdf();

    const bookData = {
      ...this.form.value,
      userId: user.uid,
      userEmail: user.email,
      chapters: [],
      publishedAt: new Date(),
      reads: 0,
      rating: 0,
      pdfUrl
    };

    const id = await this.books.createBook(bookData);
    this.snack.open('Libro creado', 'Cerrar', { duration: 3000 });
    this.router.navigate(['/books', id]);
  }
}