import type { Facture, Prime, Reglement } from '../types';

export const primes: Prime[] = [
  {
    id: 1,
    contratId: 1,
    dateEcheance: '2024-12-31',
    primeNette: 980_000,
    taxe: 120_000,
    accessoires: 40_000,
    primeTotale: 1_140_000,
    statut: 'En attente',
    modePaiement: 'Virement'
  },
  {
    id: 2,
    contratId: 2,
    dateEcheance: '2025-05-14',
    primeNette: 650_000,
    taxe: 90_000,
    accessoires: 25_000,
    primeTotale: 765_000,
    statut: 'A émettre',
    modePaiement: 'Chèque'
  },
  {
    id: 3,
    contratId: 3,
    dateEcheance: '2025-02-28',
    primeNette: 560_000,
    taxe: 72_000,
    accessoires: 18_000,
    primeTotale: 650_000,
    statut: 'Payée',
    modePaiement: 'Virement',
    referencePaiement: 'VIR-2024-873',
    datePaiement: '2024-09-12'
  }
];

export const factures: Facture[] = [
  {
    id: 1,
    numFacture: 'FAC-2024-198',
    numDossier: 'DOS-ATL-874',
    contratId: 1,
    filialeId: 3,
    primeNette: 480_000,
    taxe: 60_000,
    accessoires: 15_000,
    primeTotale: 555_000,
    typeFacture: 'Quittance',
    agentQuittance: 'S. Mahfoud',
    dateReception: '2024-08-05',
    dateFacture: '2024-07-30',
    etat: 'Validée'
  },
  {
    id: 2,
    numFacture: 'FAC-2024-121',
    numDossier: 'DOS-ATL-742',
    contratId: 3,
    filialeId: 5,
    primeNette: 280_000,
    taxe: 35_000,
    accessoires: 9_000,
    primeTotale: 324_000,
    typeFacture: 'Quittance',
    agentQuittance: 'L. Naji',
    dateReception: '2024-05-20',
    dateFacture: '2024-05-12',
    etat: 'Réceptionnée'
  }
];

export const reglements: Reglement[] = [
  {
    id: 1,
    factureId: 1,
    numQuittance: 'REG-2024-441',
    datePaiement: '2024-08-28',
    montant: 555_000,
    mode: 'Virement',
    referenceBanque: 'SWIFT-SGMB-994'
  },
  {
    id: 2,
    factureId: 2,
    numQuittance: 'REG-2024-398',
    datePaiement: '2024-06-18',
    montant: 150_000,
    mode: 'Traite',
    referenceBanque: 'SGMB-TRT-559'
  }
];
