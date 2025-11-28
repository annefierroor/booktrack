import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
  { path: 'register', loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage) },
  { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage), canActivate: [authGuard] },
  { path: 'books', loadComponent: () => import('./pages/books/books.page').then(m => m.BooksPage), canActivate: [authGuard] },
  { path: 'register-book', loadComponent: () => import('./pages/register-book/register-book.page').then(m => m.RegisterBookPage), canActivate: [authGuard] },
  { path: 'forum', loadComponent: () => import('./pages/forum/forum.page').then(m => m.ForumPage), canActivate: [authGuard] },
  { path: 'chat', loadComponent: () => import('./pages/chat/chat.page').then(m => m.ChatPage), canActivate: [authGuard] },
  { path: 'reader/:id', loadComponent: () => import('./pages/reader/reader.page').then(m => m.ReaderPage), canActivate: [authGuard] },
  { path: 'profile', loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage), canActivate: [authGuard] },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact.page').then(m => m.ContactPage) },
  { path: 'support', loadComponent: () => import('./pages/support/support.page').then(m => m.SupportPage) },

  // ✅ NUEVA RUTA: abre el libro al hacer clic en "Leer"
  {
    path: 'book-editor/:id',
    loadComponent: () => import('./pages/book-editor/book-editor.page').then(m => m.BookEditorPage),
    canActivate: [authGuard]
  }
];