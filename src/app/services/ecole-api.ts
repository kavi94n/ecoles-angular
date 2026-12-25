import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { Ecole } from '../models/ecole';

// Forme d'un enregistrement renvoyé par l'API (seulement les champs utiles)
interface EnregistrementApi {
  identifiant_de_l_etablissement: string;
  nom_etablissement: string;
  adresse_1: string | null;
  code_postal: string;
  nom_commune: string;
  type_etablissement: string;
  statut_public_prive: string | null;
  latitude: number | null;
  longitude: number | null;
}

interface ReponseApi {
  total_count: number;
  results: EnregistrementApi[];
}

@Injectable({ providedIn: 'root' })
export class EcoleApi {
  private http = inject(HttpClient);
  private readonly url =
    'https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-annuaire-education/records';
  readonly ville = 'Le Blanc-Mesnil';

  // Toutes les écoles de la ville (appel en temps réel à l'API)
  getEcoles(): Observable<Ecole[]> {
    return this.rechercher(`nom_commune="${this.ville}"`, 100);
  }

  // Une seule école, retrouvée grâce à son identifiant (ex. 0930759V)
  getEcole(id: string): Observable<Ecole | undefined> {
    // Sécurité : un identifiant ne contient que des chiffres et des lettres
    if (!/^[0-9A-Za-z]+$/.test(id)) {
      return of(undefined);
    }
    return this.rechercher(`identifiant_de_l_etablissement="${id}"`, 1).pipe(
      map((ecoles) => ecoles[0])
    );
  }

  // Méthode commune aux deux appels : évite de dupliquer le code
  private rechercher(filtre: string, limite: number): Observable<Ecole[]> {
    const params = new HttpParams().set('where', filtre).set('limit', limite);

    return this.http.get<ReponseApi>(this.url, { params }).pipe(
      map((reponse) =>
        reponse.results
          // On garde les vrais établissements scolaires qui ont une position GPS
          .filter((e) => e.type_etablissement !== 'Service Administratif')
          .filter((e) => e.latitude !== null && e.longitude !== null)
          .map((e) => this.versEcole(e))
      )
    );
  }

  // Transforme un enregistrement de l'API en objet Ecole, plus simple à utiliser
  private versEcole(e: EnregistrementApi): Ecole {
    return {
      id: e.identifiant_de_l_etablissement,
      nom: e.nom_etablissement,
      adresse: e.adresse_1 ?? '',
      codePostal: e.code_postal,
      commune: e.nom_commune,
      type: e.type_etablissement,
      statut: e.statut_public_prive ?? 'Non précisé',
      latitude: e.latitude as number,
      longitude: e.longitude as number,
    };
  }
}
