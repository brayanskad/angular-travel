import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tours-popular',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tours-popular.html',
  styleUrls: ['./tours-popular.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToursPopular {
  tours = [
    { img: '1.png', pais: 'Paris, France', titulo: 'Centipede Tour - Guided Arizona Desert Tour by ATV', avaliacoes: '4.8(243)', dias: '4 days', preco: '$189.25' },
    { img: '2.png', pais: 'New York, USA', titulo: 'Molokini and Turtle Town Snorkeling Adventure Aboard', avaliacoes: '4.8(243)', dias: '4 days', preco: '$225' },
    { img: '3.png', pais: 'London, UK', titulo: 'Westminster Walking Tour & Westminster Abbey EntryV', avaliacoes: '4.8(243)', dias: '4 days', preco: '$943' },
    { img: '4.png', pais: 'New York, USA', titulo: 'All Inclusive Ultimate Circle Island Day Tour with Lunch', avaliacoes: '4.8(243)', dias: '4 days', preco: '$771' },
    { img: '5.png', pais: 'Paris, France', titulo: 'Space Center Houston Admission Ticket', avaliacoes: '4.8(243)', dias: '4 days', preco: '$189.25' },
    { img: '6.png', pais: 'New York, USA', titulo: 'Clear Kayak Tour of Shell Key Preserve and Tampa Bay Area', avaliacoes: '4.8(243)', dias: '4 days', preco: '$225' },
    { img: '7.png', pais: 'London, UK', titulo: 'History and Hauntings of Salem Guided Walking Tour', avaliacoes: '4.8(243)', dias: '4 days', preco: '$943' },
    { img: '8.png', pais: 'New York, USA', titulo: 'Mauna Kea Summit Sunset and Stars Free Astro Photos', avaliacoes: '4.8(243)', dias: '4 days', preco: '$771' }
  ];
}
