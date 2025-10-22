import type { Sinistre } from '../types';

export const sinistres: Sinistre[] = [
  {
    id: 1,
    numSinistre: 'SIN-2024-087',
    bienId: 1,
    conducteurId: 1,
    typeSinistre: 'Collision',
    statut: 'En expertise',
    gravite: 'Modéré',
    montantDevis: 180_000,
    montantFacture: 0,
    montantRegle: 0,
    dateSurvenance: '2024-09-17',
    cabinetExpertise: 'Expertia Maroc'
  },
  {
    id: 2,
    numSinistre: 'SIN-2024-041',
    bienId: 3,
    conducteurId: 2,
    typeSinistre: 'Avarie marchandises',
    statut: 'Ouvert',
    gravite: 'Critique',
    montantDevis: 320_000,
    montantFacture: 295_000,
    montantRegle: 150_000,
    dateSurvenance: '2024-06-30',
    cabinetExpertise: 'Atlas Expertise'
  },
  {
    id: 3,
    numSinistre: 'SIN-2023-119',
    bienId: 2,
    conducteurId: 3,
    typeSinistre: 'Bris de machine',
    statut: 'Clôturé',
    gravite: 'Mineur',
    montantDevis: 95_000,
    montantFacture: 90_000,
    montantRegle: 90_000,
    dateSurvenance: '2023-11-08',
    cabinetExpertise: 'Bureau Veritas',
    dateCloture: '2024-01-12'
  },
  {
    id: 4,
    numSinistre: 'SIN-2024-102',
    bienId: 4,
    conducteurId: 3,
    typeSinistre: 'Incendie atelier',
    statut: 'En expertise',
    gravite: 'Critique',
    montantDevis: 450_000,
    montantFacture: 0,
    montantRegle: 0,
    dateSurvenance: '2024-08-22',
    cabinetExpertise: 'Veritas Industrie'
  },
  {
    id: 5,
    numSinistre: 'SIN-2024-064',
    bienId: 5,
    conducteurId: 2,
    typeSinistre: 'Panne critique',
    statut: 'Ouvert',
    gravite: 'Modéré',
    montantDevis: 120_000,
    montantFacture: 0,
    montantRegle: 0,
    dateSurvenance: '2024-07-10',
    cabinetExpertise: 'Atlas Expertise'
  }
];
