import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EcoleApi } from '../../services/ecole-api';
import { Ecole } from '../../models/ecole';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact implements OnInit {
  private ecoleApi = inject(EcoleApi);
  private fb = inject(FormBuilder);

  // Rempli automatiquement par le routeur depuis l'adresse /contact/:id
  id = input.required<string>();

  ecole = signal<Ecole | undefined>(undefined);
  chargement = signal(true);
  envoye = signal(false);

  // Le formulaire et ses règles de validation
  formulaire = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    objet: ['', [Validators.required, Validators.maxLength(100)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    cgu: [false, Validators.requiredTrue],
  });

  ngOnInit(): void {
    this.ecoleApi.getEcole(this.id()).subscribe({
      next: (ecole) => {
        this.ecole.set(ecole);
        this.chargement.set(false);
      },
      error: () => this.chargement.set(false),
    });
  }

  // Un champ est en erreur s'il est invalide ET que l'utilisateur l'a touché
  enErreur(champ: keyof typeof this.formulaire.controls): boolean {
    const controle = this.formulaire.controls[champ];
    return controle.invalid && controle.touched;
  }

  envoyer(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched(); // affiche toutes les erreurs
      return;
    }
    // Formulaire factice : aucun envoi réel, on affiche seulement une confirmation
    this.envoye.set(true);
    this.formulaire.reset();
  }
}
