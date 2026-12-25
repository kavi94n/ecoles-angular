# Créer une application Angular – Écoles du Blanc-Mesnil

Application front-end Angular pour consulter les établissements scolaires du Blanc-Mesnil sur une carte et les contacter.

- Données en temps réel depuis l'API publique « Annuaire de l'Éducation nationale » (data.education.gouv.fr).
- Carte interactive Leaflet (fond OpenStreetMap) avec un marqueur par établissement.
- Clic sur un marqueur : nom, adresse, type et statut de l'établissement, avec un bouton « Contact ».
- Page de contact (`/contact/:id`) avec un formulaire factice validé (Reactive Forms).
- Header et footer présents sur toutes les pages.

## Organisation

```
src/app/
├── components/   header, footer, carte, detail-ecole
├── pages/        accueil, contact
├── services/     ecole-api (appels HTTP à l'API)
└── models/       interface Ecole
```

## Lancer le projet

```
npm install
ng serve
```

Puis ouvrir http://localhost:4200.

## Tests

```
ng test
```

## Technologies

Angular 22 (composants, routing, services, HttpClient, signals, Reactive Forms), TypeScript, Leaflet.
