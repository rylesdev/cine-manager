import { Component } from '@angular/core';
import {Film, FilmCard} from '../film-card/film-card';
import {FormsModule} from '@angular/forms';
import {FilmService} from '../film-service/film-service';
import {filter, Subscription} from 'rxjs';

@Component({
  imports: [FilmCard, FormsModule],
  selector: 'app-liste',
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  films: Film[] = [];
  recherche: string = '';
  sub!: Subscription;

  constructor(private filmService: FilmService) {
    console.log("Constructor en cours");
  }

  ngOnInit() {
    this.sub = this.filmService.getFilms().subscribe({
      next: v => this.films = v,
      complete: () => console.log("Terminé")
    });

    console.log("NgOnInit en cours");
  }

  ngOnDestroy() {
    this.sub.unsubscribe();

    console.log("NgOnDestroy en cours");
  }

  favorisFilm(id: number): void {
    this.filmService.favorisFilm(id);
  }

  supprimerFilm(id: number): void {
    this.filmService.supprimerFilm(id);
    this.filmService.getFilms().subscribe({
      next: v => this.films = v
    });
  }

  incrementerNote(id: number): void {
    this.filmService.incrementerNote(id);
  }

  filmFiltres(): Film[] {
    const texte = this.recherche.trim();
    return this.films.filter(f => f.titre.includes(texte));
  }
}
