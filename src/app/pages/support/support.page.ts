import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './support.page.html',
  styleUrls: ['./support.page.scss']
})
export class SupportPage {}