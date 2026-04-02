import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carrosel',
  imports: [CommonModule],
  templateUrl: './carrosel.html',
  styleUrl: './carrosel.css',
})
export class Carrosel {
  tours = [
    { pais: 'Paris', tours: '500+ Tours', img: 'Paris.png' },
    { pais: 'Singapura', tours: '300+ Tours', img: 'Singapura.png' },
    { pais: 'Roma', tours: '400+ Tours', img: 'Roma.png' },
    { pais: 'Bangkok', tours: '100+ Tours', img: 'Bangkok.png' },
    { pais: 'Bali', tours: '600+ Tours', img: 'Bali.png' },
    { pais: 'Phuket', tours: '200+ Tours', img: 'phuket.png' },
    { pais: 'Tokyo', tours: '700+ Tours', img: 'tokyo.png' },
    { pais: 'Cappadocia', tours: '900+ Tours', img: 'Cappadocia.png' }
  ];
}
