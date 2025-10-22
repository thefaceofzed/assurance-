import type { Filiale } from '../types';

export const filiales: Filiale[] = [
  {
    id: 1,
    code: 'MH',
    nom: 'Menara Holding',
    adresse: '45 Boulevard Hassan II, Casablanca',
    contactPrincipal: 'Nadia El Idrissi',
    telephone: '+212 522 45 78 90',
    email: 'contact.mh@atlantasand.ma',
    siret: '552 487 963 00018',
    activite: 'Maintenance industrielle et hydraulique',
    stats: {
      biensAssures: 184,
      contratsActifs: 36,
      sinistresOuverts: 4,
      primeTotale: 2_150_000
    }
  },
  {
    id: 2,
    code: 'MP',
    nom: 'Menara Prefa',
    adresse: 'Parc industriel Sapino, Nouaceur',
    contactPrincipal: 'Youssef Belkadi',
    telephone: '+212 529 11 40 70',
    email: 'mp@atlantasand.ma',
    siret: '489 632 741 00022',
    activite: 'Fabrication de pièces mécaniques',
    stats: {
      biensAssures: 215,
      contratsActifs: 42,
      sinistresOuverts: 6,
      primeTotale: 2_860_000
    }
  },
  {
    id: 3,
    code: 'MT',
    nom: 'CTM',
    adresse: '12 ZI Oulad Salah, Bouskoura',
    contactPrincipal: 'Salma Benbachir',
    telephone: '+212 522 88 02 45',
    email: 'mt@atlantasand.ma',
    siret: '321 852 147 00032',
    activite: 'Logistique & transport national',
    stats: {
      biensAssures: 320,
      contratsActifs: 58,
      sinistresOuverts: 9,
      primeTotale: 3_740_000
    }
  },
  {
    id: 4,
    code: 'MES',
    nom: 'ML',
    adresse: 'Technopark, Bureau B24, Casablanca',
    contactPrincipal: 'Karim Zerhouni',
    telephone: '+212 522 23 17 10',
    email: 'mes@atlantasand.ma',
    siret: '632 781 459 00045',
    activite: 'Maintenance équipements énergétiques',
    stats: {
      biensAssures: 142,
      contratsActifs: 27,
      sinistresOuverts: 3,
      primeTotale: 1_460_000
    }
  },
  {
    id: 5,
    code: 'TCGM',
    nom: 'TCGM',
    adresse: 'Port de Casablanca, Jetée 4',
    contactPrincipal: 'Imane Tazi',
    telephone: '+212 523 33 67 80',
    email: 'tcgm@atlantasand.ma',
    siret: '258 741 963 00058',
    activite: 'Opérations maritimes & consignation',
    stats: {
      biensAssures: 198,
      contratsActifs: 33,
      sinistresOuverts: 2,
      primeTotale: 2_010_000
    }
  }
];
