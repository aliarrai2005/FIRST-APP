import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  templateUrl: './profil.html'
})
export class Profil {

  nom: string = 'ARRAI';
  prenom: string = 'Ali';
  email: string = 'ali@email.com';
  niveau: string = 'Débutant';

}