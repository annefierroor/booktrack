import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';

@Component({
  selector: 'app-reader',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatIconModule, MatSliderModule],
  templateUrl: './reader.component.html',
  styleUrls: ['./reader.component.scss']
})
export class ReaderComponent {
  @Input() chapters: any[] = [];
  @Input() selectedChapter = 0;
  fontSize = 18;
  darkMode = false;

  toggleDark() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark-reader', this.darkMode);
  }
}