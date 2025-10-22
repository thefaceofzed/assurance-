import type { Bien } from '../types';

export const biens: Bien[] = [
  {
    id: 1,
    filialeId: 3,
    libelle: 'Tracteur Scania R500',
    marque: 'Scania',
    modele: 'R500',
    localisation: 'Plateforme logistique Bouskoura',
    dateMiseEnService: '2022-04-01',
    statut: 'Actif',
    typeContratId: 1
  },
  {
    id: 2,
    filialeId: 1,
    libelle: 'Pont roulant 20T',
    marque: 'Konecranes',
    modele: 'X20',
    localisation: 'Atelier Hydra Casablanca',
    dateMiseEnService: '2021-09-15',
    statut: 'Maintenance',
    typeContratId: 2
  },
  {
    id: 3,
    filialeId: 5,
    libelle: 'Remorque frigorifique',
    marque: 'Schmitz Cargobull',
    modele: 'S.KO COOL',
    localisation: 'Port de Casablanca',
    dateMiseEnService: '2020-11-30',
    statut: 'Actif',
    typeContratId: 3
  },
  {
    id: 4,
    filialeId: 2,
    libelle: 'Centre d\'usinage CNC',
    marque: 'Mazak',
    modele: 'Integrex i-200',
    localisation: 'Atelier Sapino',
    dateMiseEnService: '2023-02-11',
    statut: 'Actif',
    typeContratId: 4
  },
  {
    id: 5,
    filialeId: 4,
    libelle: 'Turbine Gaz TG-400',
    marque: 'GE',
    modele: 'TG-400',
    localisation: 'Site Ouarzazate',
    dateMiseEnService: '2019-08-24',
    statut: 'Inactive',
    typeContratId: 2
  }
];
