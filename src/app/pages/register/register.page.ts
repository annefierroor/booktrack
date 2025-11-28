import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips'; // ← AGREGADO
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatChipsModule,
    RouterModule,
    MatSnackBarModule
  ],
  providers: [AuthService],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss']
})
export class RegisterPage {
  accountForm: FormGroup;
  preferencesForm: FormGroup;
  categories = [
    'Romance', 'Fantasía', 'Ciencia Ficción', 'Terror', 'Suspenso',
    'Histórica', 'Juvenil', 'Autoayuda', 'Negocios', 'Poesía'
  ];

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {
    this.accountForm = this.fb.group({
      fullName: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatch });

    this.preferencesForm = this.fb.group({
      selectedCategories: [[]]
    });
  }

  passwordMatch(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  toggleCategory(cat: string) {
    const selected = this.preferencesForm.value.selectedCategories;
    const idx = selected.indexOf(cat);
    if (idx > -1) selected.splice(idx, 1);
    else selected.push(cat);
    this.preferencesForm.patchValue({ selectedCategories: selected });
  }

  async register() {
    const { email, password, fullName, username } = this.accountForm.value;
    const selected = this.preferencesForm.value.selectedCategories;
    try {
      await this.auth.register(email, password, {
        fullName, username, preferences: selected,
        readingStats: { booksRead: 0, chaptersRead: 0, readingTime: 0, points: 0, level: 1 },
        createdAt: new Date()
      });
      this.router.navigate(['/home']);
    } catch (err: any) {
      this.snack.open(err.message, 'Cerrar', { duration: 3000 });
    }
  }
}