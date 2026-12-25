// Forme d'une école telle que l'application l'utilise
export interface Ecole {
  id: string;
  nom: string;
  adresse: string;
  codePostal: string;
  commune: string;
  type: string;
  statut: string;
  latitude: number;
  longitude: number;
}