import { Component, OnInit, AfterViewInit, ElementRef, ViewChild, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, AfterViewInit {
  @ViewChild('navbar') navbar!: ElementRef<HTMLElement>;
  
  mobileMenuOpen = false;

  constructor(
    private scrollService: ScrollService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.scrollService.setupSmoothScroll();
    }
  }

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId) || typeof window === 'undefined') {
      return;
    }

    // Navbar scroll effect - se fusiona con hero cuando está arriba
    window.addEventListener('scroll', () => {
      if (this.navbar) {
        const scrollY = window.scrollY;
        const heroHeight = window.innerHeight;
        
        // Cuando está en el hero (arriba), transparente y fusionado
        if (scrollY < heroHeight * 0.3) {
          this.navbar.nativeElement.classList.remove('scrolled');
        } else {
          // Cuando hace scroll, fondo sólido profesional
          this.navbar.nativeElement.classList.add('scrolled');
        }
      }
    });

    // Cerrar menú móvil al redimensionar la ventana si se vuelve grande
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && this.mobileMenuOpen) {
        this.closeMobileMenu();
      }
    });

    // Cerrar menú móvil al hacer scroll
    window.addEventListener('scroll', () => {
      if (this.mobileMenuOpen) {
        this.closeMobileMenu();
      }
    });
  }

  scrollToSection(sectionId: string) {
    this.scrollService.scrollToSection(sectionId);
    this.closeMobileMenu();
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    
    // Prevenir scroll del body cuando el menú está abierto
    if (isPlatformBrowser(this.platformId) && typeof document !== 'undefined') {
      if (this.mobileMenuOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
  }

  closeMobileMenu() {
    if (this.mobileMenuOpen) {
      this.mobileMenuOpen = false;
      if (isPlatformBrowser(this.platformId) && typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
    }
  }
}
