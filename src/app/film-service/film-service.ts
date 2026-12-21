import { Injectable } from '@angular/core';
import { Film } from './film-card/film-card';
import {Observable} from 'rxjs';

@Injectable({providedIn:'root'})
export class FilmService {
  films: Film[] = [];

  constructor() {
    this.films.push(
      {
        identifiant: 1,
        titre: 'Inception',
        image: 'https://placehold.co/300x450?text=Inception',
        annee: '2010',
        note: 8.8,
        favoris: false,
        date: '2010-07-16'
      },
      {
        identifiant: 2,
        titre: 'Interstellar',
        image: 'https://placehold.co/300x450?text=Interstellar',
        annee: '2014',
        note: 8.7,
        favoris: false,
        date: '2014-11-07'
      },
      {
        identifiant: 3,
        titre: 'Matrix',
        image: 'https://placehold.co/300x450?text=Matrix',
        annee: '1999',
        note: 8.7,
        favoris: false,
        date: '1999-03-31'
      },
      {
        identifiant: 4,
        titre: 'Le Voyage de Chihiro',
        image: 'https://placehold.co/300x450?text=Chihiro',
        annee: '2001',
        note: 8.6,
        favoris: false,
        date: '2001-07-20'
      },
      {
        identifiant: 5,
        titre: 'Parasite',
        image: 'https://placehold.co/300x450?text=Parasite',
        annee: '2019',
        note: 8.5,
        favoris: false,
        date: '2019-05-30'
      }
    );
  }

  setFavoris(id: number): void {
    const film = this.films.find(f => f.identifiant === id)
    if (film) {
      film.favoris=true;
    }
  }

  supprimerFilm(id: number): void {
    this.films = this.films.filter(f => f.identifiant !== id);
  }

  incrementerNote(id:number): void {
    const film = this.films.find(f => f.identifiant === id);
    if (film) {
      film.note++;
    }
  }

  getFilms(): Observable<Film[]> {
    const obs$ = new Observable<Film[]>(subscriber => {
      setTimeout(() => subscriber.next(this.films), 2000);
    });
    return obs$;
  }
}
