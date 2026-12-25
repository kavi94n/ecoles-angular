import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';
import { Ecole } from '../../models/ecole';

// Icône des marqueurs (images copiées par angular.json dans le dossier /leaflet)
const icone = L.icon({
  iconUrl: 'leaflet/marker-icon.png',
  iconRetinaUrl: 'leaflet/marker-icon-2x.png',
  shadowUrl: 'leaflet/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41],
});

@Component({
  imports: [],
  selector: 'app-carte',
  styleUrl: './carte.css',
  templateUrl: './carte.html',
})
export class Carte implements AfterViewInit, OnDestroy {
  // Entrée : liste des écoles envoyée par le composant parent
  ecoles = input<Ecole[]>([]);

  // Sortie : on prévient le parent quand l'utilisateur clique sur un marqueur
  ecoleSelectionnee = output<Ecole>();

  // Référence vers la <div #conteneur> qui contiendra la carte
  private conteneur = viewChild.required<ElementRef<HTMLDivElement>>('conteneur');

  private carte?: L.Map;
  private marqueurs = L.layerGroup();

  constructor() {
    // À chaque changement de la liste, on redessine les marqueurs
    effect(() => this.afficherMarqueurs(this.ecoles()));
  }

  ngAfterViewInit(): void {
    // La <div> existe maintenant dans la page : on peut créer la carte
    this.carte = L.map(this.conteneur().nativeElement).setView([48.9386, 2.4614], 14);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(this.carte);

    this.marqueurs.addTo(this.carte);
    this.afficherMarqueurs(this.ecoles());
  }

  private afficherMarqueurs(ecoles: Ecole[]): void {
    if (!this.carte) {
      return; // la carte n'est pas encore créée
    }
    this.marqueurs.clearLayers();
    for (const ecole of ecoles) {
      L.marker([ecole.latitude, ecole.longitude], { icon: icone, title: ecole.nom })
        .on('click', () => this.ecoleSelectionnee.emit(ecole))
        .addTo(this.marqueurs);
    }
  }

  ngOnDestroy(): void {
    this.carte?.remove(); // on libère la carte quand on quitte la page
  }
}
