import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FilmService } from '../film-service/film-service';
import { Film } from '../film-card/film-card';
import { Router } from '@angular/router';

interface FilmFormValues {
  identifiant: number | null;
  titre: string;
  image: string;
  annee: number | null;
  note: number | null;
  date: string;
  favoris: boolean;
}

@Component({
  imports: [ReactiveFormsModule, FormsModule],
  selector: 'app-gestion',
  styleUrl: './gestion.css',
  templateUrl: './gestion.html',
})
export class Gestion {
  constructor(private filmService: FilmService, private router: Router) {}

  masqueImage: boolean = false;

  filmTemplateDriven: FilmFormValues = {
    identifiant: null,
    titre: '',
    image: '',
    annee: null,
    note: null,
    date: '',
    favoris: false,
  };

  filmFormReactif = new FormGroup({
    identifiant: new FormControl<number | null>(null, Validators.required),
    titre: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),
    image: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),
    annee: new FormControl<number | null>(null, Validators.required),
    note: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(10),
    ]),
    date: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),
    favoris: new FormControl(false, { nonNullable: true }),
  });

  onSubmitTemplateDriven(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const film = this.creerFilm(this.filmTemplateDriven);
    if (film) this.filmService.ajouterFilm(film);
  }

  onSubmitReactif(): void {
    const form = this.filmFormReactif;

    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }

    const film = this.creerFilm(form.getRawValue());
    if (!film) return;

    this.filmService.ajouterFilm(film);
    form.reset({
      identifiant: null,
      titre: '',
      image: '',
      annee: null,
      note: null,
      date: '',
      favoris: false,
    });

    this.masqueImage = false;
    const image = form.controls.image
    image.setValidators(Validators.required);
    image.updateValueAndValidity();

    alert("Formulaire soumi");
    this.router.navigate(['/accueil']);
  }

  private creerFilm(v: FilmFormValues): Film | null {
    if (v.identifiant === null || v.annee === null || v.note === null) return null;

    const film: Film = {
      identifiant: v.identifiant,
      titre: v.titre,
      image: v.image,
      annee: v.annee,
      note: v.note,
      date: v.date,
      favoris: v.favoris,
    };

    return film;
  }

  changeVisibilite(): void {
    this.masqueImage = !this.masqueImage;

    const image = this.filmFormReactif.controls.image;

    if (this.masqueImage) {
      image.setValue('');
      image.clearValidators();
    } else {
      image.setValidators(Validators.required);
    }

    image.updateValueAndValidity();
  }
}
