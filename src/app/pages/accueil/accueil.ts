import { Component, OnInit, inject, signal } from '@angular/core';
import { EcoleApi } from '../../services/ecole-api';
import { Ecole } from '../../models/ecole';
import { Carte } from '../../components/carte/carte';
import { DetailEcole } from '../../components/detail-ecole/detail-ecole';

@Component({
  imports: [Carte, DetailEcole],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil implements OnInit {
  private ecoleApi = inject(EcoleApi);

  ecoles = signal<Ecole[]>([]);
  ecoleChoisie = signal<Ecole | null>(null);
  chargement = signal(true);
  erreur = signal(false);

  ngOnInit(): void {
    this.ecoleApi.getEcoles().subscribe({
      next: (ecoles) => {
        this.ecoles.set(ecoles);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set(true);
        this.chargement.set(false);
      },
    });
  }

  // Appelée quand la carte signale un clic sur un marqueur
  choisir(ecole: Ecole): void {
    this.ecoleChoisie.set(ecole);
  }
}
