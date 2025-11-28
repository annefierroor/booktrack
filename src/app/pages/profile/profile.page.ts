import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Auth } from '@angular/fire/auth';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    RouterModule
  ],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage implements OnInit {
  user: any = null;

  bio = 'Explorando mundos, una página a la vez.';

  stats = {
    booksRead: 12,
    chaptersWritten: 34,
    points: 1280,
    daysStreak: 7
  };

  expCurrent = 880;
  expNext = 1000;
  expPercent = (this.expCurrent / this.expNext) * 100;

  currentYear = new Date().getFullYear();
  yearlyGoal = 24;
  goalPercent = Math.min((this.stats.booksRead / this.yearlyGoal) * 100, 100);

  badges = [
    { name: 'Primera lectura', icon: 'assets/badges/book-open.svg' },
    { name: 'Racha 7 días', icon: 'assets/badges/fire.svg' }
  ];

  constructor(private auth: Auth) {}

  ngOnInit() {
    this.user = this.auth.currentUser;
  }
}