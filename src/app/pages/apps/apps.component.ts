import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { AppCardComponent, AppData } from '../../components/app-card/app-card.component';

@Component({
  selector: 'app-apps',
  standalone: true,
  imports: [CommonModule, HeaderComponent, AppCardComponent],
  templateUrl: './apps.component.html',
  styleUrl: './apps.component.scss'
})
export class AppsComponent {
  apps: AppData[] = [
    {
      id: 'smart-life-insure-calculator',
      title: 'Smart Life Insure Calculator',
      description: 'Smart Life Insure Calculator is a powerful and user-friendly app designed for insurance agents, development officers, and individuals to calculate premiums, maturity benefits, and generate detailed policy reports. Whether you\'re an LIC agent or someone exploring life insurance policies, this app simplifies complex calculations and helps you create and share policy plans seamlessly.',
      appStoreUrl: 'https://apps.apple.com/in/app/smart-life-insure/id6455375958',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.GG_Noob.life_insure_smart'
    }
    // Add more apps here as needed
  ];
}

