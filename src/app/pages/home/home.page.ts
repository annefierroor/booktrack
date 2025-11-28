import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, from, of } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

import { BookCardComponent } from '../../components/book-card/book-card.component';
import { BooksService } from '../../services/books.service';
import { UserService } from '../../services/user.service';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSelectModule } from '@angular/material/select';

import { Auth } from '@angular/fire/auth';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    BookCardComponent,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatToolbarModule,
    MatSelectModule,
    RouterModule
  ],
  providers: [BooksService, UserService],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit {
  popularBooks$!: Observable<any[]>;
  recommendedBooks$!: Observable<any[]>;
  topReaders$!: Observable<any[]>;

  user: any = null;
  loading = true;

  constructor(
    private books: BooksService,
    private users: UserService,
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    this.user = this.auth.currentUser;

    // 🔥 Convertimos promesas a observables
    this.popularBooks$ = from(this.books.getPopularBooks()).pipe(
      catchError(() => of([])),
      finalize(() => this.checkLoading())
    );

    this.recommendedBooks$ = from(this.books.getRecommendedBooks()).pipe(
      catchError(() => of([])),
      finalize(() => this.checkLoading())
    );

    this.topReaders$ = from(this.users.getTopReaders()).pipe(
      catchError(() => of([])),
      finalize(() => this.checkLoading())
    );
  }

  private checkLoading() {
    // Espera un poco para evitar parpadeos
    setTimeout(() => (this.loading = false), 300);
  }

  logout() {
    this.auth.signOut().then(() => this.router.navigate(['/login']));
  }

  trackById(index: number, item: any) {
    return item._id || index;
  }
}