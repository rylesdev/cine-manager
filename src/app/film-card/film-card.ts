import {Component, EventEmitter, Injectable, Input, Output, SimpleChanges} from '@angular/core';
import {DatePipe, NgClass, UpperCasePipe} from '@angular/common';
import {AppreciationPipe} from '../pipe/appreciation-pipe';

@Component({
  imports: [UpperCasePipe, DatePipe, AppreciationPipe, NgClass],
  selector: 'app-film-card',
  styleUrl: './film-card.css',
  templateUrl: './film-card.html',
})
export class FilmCard {
  @Input() film!: Film;
  @Output() favoris = new EventEmitter<number>();
  @Output() supprimer = new EventEmitter<number>();
  @Output() incrementer = new EventEmitter<number>();

  constructor() {
    console.log('Constructor en cours');
  }

  ngOnInit() {
    console.log('NgOnInit en cours');
  }

  ngOnChanges(changes: SimpleChanges) {
    for (let propName in changes) {
      let change = changes[propName];
      let curVal = JSON.stringify(change.currentValue);
      let prevVal = JSON.stringify(change.previousValue);

      console.log('Valeur actuelle' + curVal);
      console.log('Valeur précédente' + prevVal);
    }

    console.log('NgOnChanges en cours');
  }

  ngOnDestroy() {
    console.log('NgOnDestroy en cours');
  }

  favorisFilm(id: number): void {
    this.favoris.emit(id);
  }

  supprimerFilm(id: number): void {
    this.supprimer.emit(id);
  }

  incrementerNote(id: number): void {
    this.incrementer.emit(id);
  }
}


export interface Film {
  identifiant: number;
  titre: string;
  image: string;
  annee: number;
  note: number;
  favoris: boolean;
  date: string;
}
