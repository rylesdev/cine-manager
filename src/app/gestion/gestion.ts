import { Component } from '@angular/core';
import {FormControl, FormGroup, FormsModule, Validators} from '@angular/forms';

@Component({
  imports: [
    FormsModule
  ],
  selector: 'app-gestion',
  styleUrl: './gestion.css',
  templateUrl: './gestion.html',
})
export class Gestion {
  public film = {
    identifiant: '',
    titre: '',
    image: '',
    annee: '',
    note: '',
    favoris: '',
    date: ''
  };

  public onSubmit() {
    alert('Film enregistré');
  }
}
