# HEALTHY PAGE

Plateforme de santé et de bien-être : application patient, espace professionnel, administration, et un ensemble de sous-applications thématiques, dont **ZOUN-MIN**, la bibliothèque des plantes médicinales et des savoirs traditionnels africains (53 fiches, photos botaniques créditées, niveaux de preuve, précautions d'usage).

Projet conçu et édité avec **Figma Make**.

## Stack

- React 18 + TypeScript
- Vite 6 (configuration : `vite.figma.config.ts`)
- Tailwind CSS v4
- React Router 7
- Supabase (Edge Function `make-server-7cbeffac` et migrations SQL)
- Vitest pour les tests

## Prérequis

- **Node.js 22** (voir `.nvmrc` / `.mise.toml`)
- **pnpm 10** (`corepack enable` puis `corepack prepare pnpm@10 --activate`)
- **Git LFS** : les images (`png`, `jpg`, `webp`…) sont stockées via LFS (voir `.gitattributes`).

```bash
git lfs install
git clone https://github.com/IPPOO-TEAM/healthypage.git
cd healthypage
git lfs pull
```

Sans Git LFS, les images sont récupérées sous forme de pointeurs texte et le build échouera.

## Installation et démarrage

```bash
pnpm install
cp .env.example .env.local   # puis renseigner les valeurs
pnpm dev                     # serveur de développement
```

## Scripts

| Commande             | Rôle                                   |
| -------------------- | -------------------------------------- |
| `pnpm dev`           | Serveur de développement Vite          |
| `pnpm build`         | Build de production dans `dist/`       |
| `pnpm preview`       | Prévisualisation du build              |
| `pnpm test`          | Tests unitaires (Vitest)               |
| `pnpm test:coverage` | Tests avec couverture                  |
| `pnpm format`        | Formatage du code (oxfmt)              |

## Variables d'environnement

Voir `.env.example`. Copier ce fichier en `.env.local` (ignoré par Git) :

| Variable                   | Description                                  |
| -------------------------- | -------------------------------------------- |
| `VITE_SUPABASE_PROJECT_ID` | Identifiant du projet Supabase               |
| `VITE_SUPABASE_ANON_KEY`   | Clé publique `anon` du projet Supabase       |
| `VITE_SUPABASE_FN_NAME`    | Nom de l'Edge Function (défaut : `make-server-7cbeffac`) |

Les variables préfixées `VITE_` sont incluses dans le bundle client : n'y placez **jamais** de clé secrète (`service_role`, clés API privées…). Les secrets serveur se configurent dans Supabase (`supabase secrets set`).

## Structure

```
src/
├── main.tsx            point d'entrée navigateur
├── app/                application HEALTHY PAGE (routes, écrans patient / pro / admin, sous-apps)
│   ├── routes.tsx      déclaration des routes
│   ├── fitness/  voyage/  podcast/  live/  happy/  legal/  …
├── zoun-min/           module ZOUN-MIN autonome (voir src/zoun-min/README.md)
├── styles/             thème global, polices, styles des sous-apps
└── imports/            images et assets importés depuis Figma
supabase/
├── functions/server/   Edge Function (API, stockage KV, miroir SQL)
└── migrations/         schéma SQL
utils/supabase/         identifiants publics du projet Supabase
guidelines/             règles de design et de développement
```

## Déploiement

Le build produit un site statique dans `dist/` (`pnpm build`). Le dossier `dist/` n'est pas versionné : la plateforme d'hébergement doit exécuter le build elle-même, avec Git LFS activé pour récupérer les images.

**Cloudflare Workers** (configuration actuelle, Worker `healthypage`) :

- Commande de build : `npm run build`
- Commande de déploiement : `npx wrangler deploy`
- `wrangler.jsonc` publie `./dist` en assets statiques avec le repli SPA (`not_found_handling: single-page-application`), indispensable pour le routage côté client.

Sur un autre hébergeur (Vercel, Netlify…), publier `dist/` et réécrire toutes les routes vers `index.html`.

## Sécurité

- Ne jamais committer de token, mot de passe ou fichier `.env*` (hors `.env.example`).
- En cas de fuite d'un secret, le révoquer immédiatement puis le remplacer.

## Crédits

Voir `ATTRIBUTIONS.md` et les crédits photo des fiches ZOUN-MIN (Wikimedia Commons).
