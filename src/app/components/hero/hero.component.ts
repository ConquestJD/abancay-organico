import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  instagramUrl = 'https://www.instagram.com/abancayorganico/'; // Cambia esta URL por tu Instagram real

  constructor(
    private scrollService: ScrollService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  scrollToMenu() {
    this.scrollService.scrollToSection('menu');
  }

  scrollToAbout() {
    this.scrollService.scrollToSection('nosotros');
  }

  openInstagram() {
    if (isPlatformBrowser(this.platformId) && typeof window !== 'undefined') {
      window.open(this.instagramUrl, '_blank');
    }
  }
}