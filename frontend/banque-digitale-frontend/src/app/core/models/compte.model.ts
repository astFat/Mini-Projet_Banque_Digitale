export enum StatutCompte {
  CREATED = 'CREATED',
  ACTIVATED = 'ACTIVATED',
  SUSPENDED = 'SUSPENDED'
}

export enum TypeCompte {
  COURANT = 'COURANT',
  EPARGNE = 'EPARGNE'
}

export interface CompteBancaire {
  id: number;
  dateCreation: Date;
  solde: number;
  statut: StatutCompte;
  devise: string;
  type: string;
  client: any;
  decouvert?: number;
  tauxInteret?: number;
}

export interface CompteDTO {
  id: number;
  dateCreation: Date;
  solde: number;
  statut: string;
  devise: string;
  type: string;
  decouvert?: number;
  tauxInteret?: number;
  clientId: number;
  clientNom: string;
  clientEmail: string;
}

export interface CreateCompteRequest {
  clientId: number;
  solde: number;
  type: string;
  decouvert?: number;
  tauxInteret?: number;
}
