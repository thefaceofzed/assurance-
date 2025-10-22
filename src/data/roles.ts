import type { Role } from '../types';

export const roles: Role[] = [
  {
    id: 1,
    libelle: 'Administrateur groupe',
    permissions: ['filiales:*', 'utilisateurs:*', 'contrats:*', 'sinistres:*', 'finances:*'],
    description: 'Accès complet à la plateforme pour la supervision groupe.',
    scope: ['Toutes filiales', 'Pilotage Groupe']
  },
  {
    id: 2,
    libelle: 'Responsable filiale',
    permissions: ['filiales:read', 'contrats:manage', 'sinistres:manage', 'finances:read'],
    description: 'Gestion complète des activités assurance pour la filiale.',
    scope: ['Filiale', 'Assurance']
  },
  {
    id: 3,
    libelle: 'Gestionnaire sinistres',
    permissions: ['sinistres:manage', 'contrats:read', 'biens:read'],
    description: 'Traitement des déclarations et suivi indemnisation.',
    scope: ['Sinistres', 'Reporting']
  },
  {
    id: 4,
    libelle: 'Support opérations',
    permissions: ['filiales:read', 'biens:manage', 'contrats:read'],
    description: 'Mise à jour du parc et des contrats pour support opérationnel.',
    scope: ['Opérations', 'Maintenance']
  }
];
