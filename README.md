# Atlantasand Assurance Suite

Portail web professionnel réalisé avec **React 18**, **Vite** et **Tailwind CSS** pour suivre le portefeuille assurance du groupe Atlantasand. L'application fournit des interfaces templates couvrant l'ensemble des besoins décrits dans `context.txt`.

## Fonctionnalités clés

- **Authentification fictive** avec écran de connexion premium lié au branding Atlantasand.
- **Tableau de bord** synthétique : KPIs, graphiques Recharts et focus filiales.
- **Gestion filiales** : liste, formulaire type et rattachements utilisateurs.
- **Utilisateurs & rôles** : filtres, droits par scope, statut d'activité.
- **Contrats & prestataires** : référentiel contrat + prestataires associés.
- **Biens assurés**, **sinistres**, **conducteurs** : tableaux prêts à intégrer un backend.
- **Finance** : suivi primes, factures, règlements avec formats MAD.

Toutes les sections utilisent les palettes et le logo fournis (`public/Logo-AS-Horizontal-VF.png`) et respectent une présentation corporate cohérente.

## Démarrage

```bash
npm install
npm run dev
```

Le serveur Vite démarre par défaut sur `http://localhost:5173`. Utilisez un email du fichier `src/data/users.ts` (ex. `nadia.elidrissi@atlantasand.ma`) et le mot de passe `atlantasand`.

## Scripts disponibles

- `npm run dev` : mode développement avec hot reload.
- `npm run build` : production build + vérification TypeScript.
- `npm run preview` : prévisualisation du build.
- `npm run lint` : ESLint sur les fichiers TS/TSX.

## Structure

```
src/
  components/    // navigation, tables, UI réutilisables
  data/          // données mock alignées avec les exigences métier
  layouts/       // AuthLayout & AppLayout
  pages/         // pages templates pour chaque module fonctionnel
  providers/     // AuthProvider (auth simulée)
  lib/           // helpers format monnaie/date
```

## Prochaines étapes possibles

1. Connecter les pages aux API réelles (remplacer les mocks dans `src/data`).
2. Ajouter des formulaires modaux et validations pour créer/modifier les entités.
3. Intégrer un système d'autorisations granulaire côté backend.

L'ensemble constitue une base complète et stylée pour le futur portail assurance Atlantasand.  
