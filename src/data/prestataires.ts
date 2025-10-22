import type { Prestataire } from '../types';

export const prestataires: Prestataire[] = [
  {
    id: 1,
    nom: 'Expertia Maroc',
    type: 'Cabinet expertise',
    contact: 'Hicham Ouali',
    telephone: '+212 522 44 21 08',
    email: 'contact@expertia.ma',
    filialeId: 3
  },
  {
    id: 2,
    nom: 'Atlas Assistance',
    type: 'Assistance 24/7',
    contact: 'Soukaina Mernissi',
    telephone: '+212 661 88 99 77',
    email: 'support@atlasassistance.ma',
    filialeId: 3
  },
  {
    id: 3,
    nom: 'Veritas Industrie',
    type: 'Contrôle technique',
    contact: 'Younes Ait Lahcen',
    telephone: '+212 522 65 47 10',
    email: 'veritas@industrie.ma',
    filialeId: 1
  }
];
