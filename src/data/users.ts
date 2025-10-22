import type { Utilisateur } from '../types';

export const mockUsers: Utilisateur[] = [
  {
    id: 1,
    matricule: 'ATL001',
    nom: 'El Idrissi',
    prenom: 'Nadia',
    email: 'nadia.elidrissi@atlantasand.ma',
    telephone: '+212 661 22 33 44',
    actif: true,
    dateCreation: '2023-03-15',
    lastLogin: '2025-10-18',
    roleId: 1,
    filialeId: 1
  },
  {
    id: 2,
    matricule: 'ATL017',
    nom: 'Belkadi',
    prenom: 'Youssef',
    email: 'youssef.belkadi@atlantasand.ma',
    telephone: '+212 664 12 45 88',
    actif: true,
    dateCreation: '2022-11-08',
    lastLogin: '2025-10-15',
    roleId: 2,
    filialeId: 2
  },
  {
    id: 3,
    matricule: 'ATL032',
    nom: 'Benbachir',
    prenom: 'Salma',
    email: 'salma.benbachir@atlantasand.ma',
    telephone: '+212 661 77 20 10',
    actif: true,
    dateCreation: '2023-07-02',
    lastLogin: '2025-10-17',
    roleId: 3,
    filialeId: 3
  },
  {
    id: 4,
    matricule: 'ATL046',
    nom: 'Tazi',
    prenom: 'Imane',
    email: 'imane.tazi@atlantasand.ma',
    telephone: '+212 665 90 77 32',
    actif: true,
    dateCreation: '2024-01-11',
    lastLogin: '2025-10-20',
    roleId: 2,
    filialeId: 5
  },
  {
    id: 5,
    matricule: 'ATL058',
    nom: 'Zerhouni',
    prenom: 'Karim',
    email: 'karim.zerhouni@atlantasand.ma',
    telephone: '+212 667 40 55 90',
    actif: false,
    dateCreation: '2021-09-04',
    lastLogin: '2025-09-30',
    roleId: 4,
    filialeId: 4
  }
];
