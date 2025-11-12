import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  // Cambia este número por tu número de WhatsApp (con código de país, sin +)
  // Ejemplo: '51987654321' para Perú
  whatsappNumber = '51987654321';
  
  // Mensaje predefinido que se enviará
  whatsappMessage = 'Hola, me gustaría hacer un pedido de pizza orgánica';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  openWhatsApp() {
    if (isPlatformBrowser(this.platformId) && typeof window !== 'undefined') {
      const encodedMessage = encodeURIComponent(this.whatsappMessage);
      const whatsappUrl = `https://wa.me/${this.whatsappNumber}?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
    }
  }
}
