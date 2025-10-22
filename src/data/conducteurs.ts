import type { Conducteur } from '../types';

export const conducteurs: Conducteur[] = [
  {
    id: 1,
    matricule: 'COND-102',
    nom: 'Habibi',
    prenom: 'Rachid',
    numPermis: 'MA-456789',
    dateExpPermis: '2026-05-18',
    telephone: '+212 667 12 35 66',
    email: 'rachid.habibi@atlantasand.ma',
    filialeId: 3,
    actif: true
  },
  {
    id: 2,
    matricule: 'COND-145',
    nom: 'Essaid',
    prenom: 'Sofia',
    numPermis: 'MA-225478',
    dateExpPermis: '2027-11-02',
    telephone: '+212 665 88 42 11',
    email: 'sofia.essaid@atlantasand.ma',
    filialeId: 5,
    actif: true
  },
  {
    id: 3,
    matricule: 'COND-201',
    nom: 'Amrani',
    prenom: 'Hamza',
    numPermis: 'MA-775420',
    dateExpPermis: '2025-07-29',
    telephone: '+212 661 99 33 70',
    email: 'hamza.amrani@atlantasand.ma',
    filialeId: 2,
    actif: true
  }
];
