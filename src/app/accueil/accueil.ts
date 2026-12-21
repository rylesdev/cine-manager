import { Component } from '@angular/core';
import { FilmService } from '../film-service/film-service';
import { Film } from '../film-card/film-card';

@Component({
  imports: [],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {
  film: Film | null = null;

  constructor(private filmService: FilmService) {}

  ngOnInit(): void {
    this.film = this.filmService.dernierFilm();
  }
}
