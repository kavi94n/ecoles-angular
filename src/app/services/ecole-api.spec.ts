import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EcoleApi } from './ecole-api';

describe('EcoleApi', () => {
  let service: EcoleApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EcoleApi);
    http = TestBed.inject(HttpTestingController);
  });

  it('transforme la réponse de l API et retire les services administratifs', () => {
    let resultat: unknown[] = [];
    service.getEcoles().subscribe((ecoles) => (resultat = ecoles));

    const requete = http.expectOne((r) => r.url.includes('fr-en-annuaire-education'));
    expect(requete.request.params.get('where')).toBe('nom_commune="Le Blanc-Mesnil"');
    requete.flush({
      total_count: 2,
      results: [
        {
          identifiant_de_l_etablissement: '0930759V',
          nom_etablissement: 'Ecole élémentaire Victor Hugo',
          adresse_1: '123 rue Maxime Gorki',
          code_postal: '93150',
          nom_commune: 'Le Blanc-Mesnil',
          type_etablissement: 'Ecole',
          statut_public_prive: 'Public',
          latitude: 48.94,
          longitude: 2.45,
        },
        {
          identifiant_de_l_etablissement: '0931039Z',
          nom_etablissement: "Circonscription d'inspection",
          adresse_1: null,
          code_postal: '93150',
          nom_commune: 'Le Blanc-Mesnil',
          type_etablissement: 'Service Administratif',
          statut_public_prive: null,
          latitude: 48.93,
          longitude: 2.46,
        },
      ],
    });

    expect(resultat).toEqual([
      {
        id: '0930759V',
        nom: 'Ecole élémentaire Victor Hugo',
        adresse: '123 rue Maxime Gorki',
        codePostal: '93150',
        commune: 'Le Blanc-Mesnil',
        type: 'Ecole',
        statut: 'Public',
        latitude: 48.94,
        longitude: 2.45,
      },
    ]);
  });

  it('refuse un identifiant suspect sans appeler l API', () => {
    let resultat: unknown = 'non défini';
    service.getEcole('x" OR 1=1').subscribe((ecole) => (resultat = ecole));
    http.expectNone(() => true);
    expect(resultat).toBeUndefined();
  });
});
