import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'Écoles du Blanc-Mesnil' },
  { path: 'contact/:id', component: Contact, title: 'Contacter un établissement' },
  { path: '**', redirectTo: '' },
];
