export type FilialeCode = 'MH' | 'MP' | 'MT' | 'MES' | 'TCGM';

export interface Filiale {
  id: number;
  code: FilialeCode;
  nom: string;
  adresse: string;
  contactPrincipal: string;
  telephone: string;
  email: string;
  siret: string;
  activite: string;
  stats: {
    biensAssures: number;
    contratsActifs: number;
    sinistresOuverts: number;
    primeTotale: number;
  };
}

export interface Role {
  id: number;
  libelle: string;
  permissions: string[];
  description?: string;
  scope: string[];
}

export interface Utilisateur {
  id: number;
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  actif: boolean;
  dateCreation: string;
  lastLogin: string;
  roleId: number;
  filialeId: number;
}

export interface TypeContrat {
  id: number;
  libelle: string;
  parametres: string;
  description?: string;
}

export interface Prestataire {
  id: number;
  nom: string;
  type: string;
  contact: string;
  telephone: string;
  email: string;
  filialeId: number;
}

export interface Bien {
  id: number;
  filialeId: number;
  libelle: string;
  marque: string;
  modele: string;
  localisation: string;
  dateMiseEnService: string;
  statut: 'Actif' | 'Maintenance' | 'Inactive';
  typeContratId: number;
}

export interface Contrat {
  id: number;
  numero: string;
  filialeId: number;
  assureur: string;
  typeContratId: number;
  prime: number;
  dureeMois: number;
  statut: 'Actif' | 'En renégociation' | 'Résilié';
  biens: number[];
  dateEffet: string;
  dateExpiration: string;
}

export interface Sinistre {
  id: number;
  numSinistre: string;
  bienId: number;
  conducteurId: number;
  typeSinistre: string;
  statut: 'Ouvert' | 'En expertise' | 'Clôturé';
  gravite: 'Mineur' | 'Modéré' | 'Critique';
  montantDevis: number;
  montantFacture: number;
  montantRegle: number;
  dateSurvenance: string;
  dateCloture?: string;
  cabinetExpertise: string;
}

export interface Conducteur {
  id: number;
  matricule: string;
  nom: string;
  prenom: string;
  numPermis: string;
  dateExpPermis: string;
  telephone: string;
  email: string;
  filialeId: number;
  actif: boolean;
}

export interface Prime {
  id: number;
  contratId: number;
  dateEcheance: string;
  primeNette: number;
  taxe: number;
  accessoires: number;
  primeTotale: number;
  statut: 'A émettre' | 'En attente' | 'Payée' | 'En retard';
  modePaiement: string;
  referencePaiement?: string;
  datePaiement?: string;
}

export interface Facture {
  id: number;
  numFacture: string;
  numDossier: string;
  contratId: number;
  filialeId: number;
  primeNette: number;
  taxe: number;
  accessoires: number;
  primeTotale: number;
  typeFacture: string;
  agentQuittance: string;
  dateReception: string;
  dateFacture: string;
  etat: 'Réceptionnée' | 'Validée' | 'En litige';
}

export interface Reglement {
  id: number;
  factureId: number;
  numQuittance: string;
  datePaiement: string;
  montant: number;
  mode: string;
  referenceBanque?: string;
}

export interface DashboardKpi {
  id: string;
  label: string;
  value: string;
  trend: 'up' | 'down';
  delta: string;
  secondary?: string;
}
