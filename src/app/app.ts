import { Component } from '@angular/core';
import { Profil } from './profil/profil';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Profil],
  templateUrl: './app.html'
})
export class App {

  // ========================
  // Exercice 1
  // ========================
  prenom: string = 'Ali';
  noteMax: number = 20;
  estEtudiant: boolean = true;

}