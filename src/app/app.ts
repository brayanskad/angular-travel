import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu';
import { Banner } from './banner/banner';
import { Tourz } from "./tourz/tourz";
import { Carrosel } from "./carrosel/carrosel";
import { ToursPopular } from "./tours-popular/tours-popular";
import { Oferta } from "./oferta/oferta";
import { TopTrending } from "./top-trending/top-trending";
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, Banner, Tourz, Carrosel, ToursPopular, Footer, Oferta, TopTrending],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-travel');
}
