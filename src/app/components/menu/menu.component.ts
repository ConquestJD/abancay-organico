import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MenuItem {
  name: string;
  description?: string;
  price: string;
  delay: string;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  menuItems: MenuItem[] = [
    {
      name: 'Pizza Margarita',
      description: 'Masa madre, tomate orgánico, mozzarella, oliva extra virgen, sal de maras.',
      price: 'S/ 25.00',
      delay: '0.1s'
    },
    {
      name: 'Pizza Americana',
      description: 'Masa madre, tomate orgánico, mozzarella, pepperoni artesanal.',
      price: 'S/ 30.00',
      delay: '0.2s'
    },
    {
      name: 'Pizza Jamones',
      description: 'Masa madre, tomate orgánico, mozzarella, jamón serrano de calidad premium.',
      price: 'S/ 30.00',
      delay: '0.3s'
    },
    {
      name: 'Pizza Salame',
      description: 'Masa madre, tomate orgánico, mozzarella, salame italiano artesanal.',
      price: 'S/ 35.00',
      delay: '0.4s'
    },
    {
      name: 'Pizza Cabrita',
      description: 'Masa madre, tomate orgánico, mozzarella, queso de cabra cremoso.',
      price: 'S/ 30.00',
      delay: '0.5s'
    },
    {
      name: 'Pizza Chorizo',
      description: 'Masa madre, tomate orgánico, mozzarella, chorizo artesanal de Abancay.',
      price: 'S/ 30.00',
      delay: '0.6s'
    },
    {
      name: 'Pizza Cabanossi',
      description: 'Masa madre, tomate orgánico, mozzarella, cabanossi ahumado.',
      price: 'S/ 30.00',
      delay: '0.7s'
    },
    {
      name: 'Pizza Hawaiana',
      description: 'Masa madre, tomate orgánico, mozzarella, jamón, piña fresca orgánica.',
      price: 'S/ 30.00',
      delay: '0.8s'
    },
    {
      name: 'Pan al ajo',
      description: 'Pan artesanal de masa madre horneado con ajo, perejil y aceite de oliva extra virgen.',
      price: 'S/ 15.00',
      delay: '0.9s'
    }
  ];
}
