import type { Contrat, TypeContrat } from '../types';

export const typeContrats: TypeContrat[] = [
  {
    id: 1,
    libelle: 'Flotte automobile',
    parametres: 'Couverture RC, Dommages, Assistance 24/7',
    description: 'Garantie flotte multi-conducteurs pour MT & TCGM.'
  },
  {
    id: 2,
    libelle: 'Multirisque industrielle',
    parametres: 'Incendie, Bris de machines, Perte d’exploitation',
    description: 'Couverture ateliers et équipements critiques.'
  },
  {
    id: 3,
    libelle: 'Transport maritime',
    parametres: 'Marchandises, responsabilité consignataire',
    description: 'Protection transit import/export TCGM.'
  },
  {
    id: 4,
    libelle: 'Responsabilité civile professionnelle',
    parametres: 'RC exploitation, après-livraison, décennale',
    description: 'RC métiers mécaniques et maintenance.'
  }
];

export const contrats: Contrat[] = [
  {
    id: 1,
    numero: 'ATL-CT-2024-001',
    filialeId: 3,
    assureur: 'RMA Watanya',
    typeContratId: 1,
    prime: 1_240_000,
    dureeMois: 12,
    statut: 'Actif',
    biens: [1, 3],
    dateEffet: '2024-01-01',
    dateExpiration: '2024-12-31'
  },
  {
    id: 2,
    numero: 'ATL-CT-2023-014',
    filialeId: 1,
    assureur: 'AXA Assurance',
    typeContratId: 2,
    prime: 890_000,
    dureeMois: 24,
    statut: 'En renégociation',
    biens: [2],
    dateEffet: '2023-05-15',
    dateExpiration: '2025-05-14'
  },
  {
    id: 3,
    numero: 'ATL-CT-2022-033',
    filialeId: 5,
    assureur: 'Wafa Assurance',
    typeContratId: 3,
    prime: 740_000,
    dureeMois: 12,
    statut: 'Actif',
    biens: [3],
    dateEffet: '2024-03-01',
    dateExpiration: '2025-02-28'
  },
  {
    id: 4,
    numero: 'ATL-CT-2020-055',
    filialeId: 2,
    assureur: 'Sanad',
    typeContratId: 4,
    prime: 560_000,
    dureeMois: 36,
    statut: 'Résilié',
    biens: [4],
    dateEffet: '2021-01-01',
    dateExpiration: '2023-12-31'
  }
];
