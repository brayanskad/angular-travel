import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-trending',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-trending.html',
  styleUrls: ['./top-trending.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopTrending {
  tours = [
    { img: 'image.png', path: 'top-trending', pais: 'Paris, France', titulo: 'Centipede Tour - Guided Arizona Desert Tour by ATV', avaliacoes: '4.8(243)', dias: '4 days', preco: '$771' },
    { img: 'image (1).png', path: 'top-trending', pais: 'New York, USA', titulo: 'Molokini and Turtle Town Snorkeling Adventure', avaliacoes: '4.8(243)', dias: '4 days', preco: '$225' },
    { img: 'image (2).png', path: 'top-trending', pais: 'London, UK', titulo: 'Westminster Walking Tour & Westminster Abbey EntryV', avaliacoes: '4.8(243)', dias: '4 days', preco: '$943' },
    { img: 'image (3).png', path: 'top-trending', pais: 'New York, USA', titulo: 'All Inclusive Ultimate Circle Island Day Tour with Lunch', avaliacoes: '4.8(243)', dias: '4 days', preco: '$771' }
  ];
}
