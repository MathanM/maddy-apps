import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';

export interface AppData {
  id: string;
  title: string;
  description: string;
  iconUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
}

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './app-card.component.html',
  styleUrl: './app-card.component.scss'
})
export class AppCardComponent {
  @Input() app!: AppData;
}

