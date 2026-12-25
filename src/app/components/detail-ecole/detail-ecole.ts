import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Ecole } from '../../models/ecole';

@Component({
  imports: [RouterLink],
  selector: 'app-detail-ecole',
  styleUrl: './detail-ecole.css',
  templateUrl: './detail-ecole.html',
})
export class DetailEcole {
  // L'école à afficher, ou null si aucun marqueur n'a été cliqué
  ecole = input<Ecole | null>(null);
}
