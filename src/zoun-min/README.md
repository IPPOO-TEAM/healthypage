# ZOUN-MIN — module autonome

Ce dossier regroupe **tout ZOUN-MIN** : les 3 pages (accueil, bibliothèque, fiche plante), les 53 fiches de plantes médicinales africaines, le kit éditorial, le chrome de la DA (`ZmTopBar`, `ZmTabBar`, `ZmWatermarks`…) et la feuille de style `.zm`.
Le module n'importe **aucun** fichier extérieur à ce dossier. Pour l'intégrer dans un autre projet, copiez le dossier `zoun-min/` tel quel.

## Arborescence

```
zoun-min/
├── index.ts              API publique (tout s'importe d'ici)
├── config.tsx            configureZounMin, zmPath, ZmHeader / ZmFooter
├── routes.tsx            zounMinRoutes() + coques de page (chargement paresseux)
├── screens/              ZounMinScreen · ZounMinPlantesScreen · ZounMinPlanteScreen
├── ui/
│   ├── kit.tsx           boutons à flèche longue, filigranes, rails, crédits photo
│   ├── evidence.tsx      badges et légende des niveaux de preuve
│   ├── ZmChrome.tsx      chrome DA pour les autres sous-apps
│   └── ImageWithFallback.tsx
├── data/
│   ├── medicinales.ts    MED_PLANTS, REGIONS, LEVELS, medPlantBySlug…
│   └── plantes/          fiches par région + crédits Wikimedia Commons
└── styles/
    ├── fonts.css         Urbanist (Google Fonts)
    └── zoun-min.css      scope .zm, nuancier botanique, titres, filigranes
```

## Prérequis du projet hôte

- React 18+, **react-router 7** (paquet `react-router`), **lucide-react**
- **Tailwind CSS v4** qui scanne ce dossier (ajoutez `@source './chemin/vers/zoun-min';` si besoin)
- Facultatif : `tw-animate-css` (classes `animate-in fade-in`)
- Facultatif : `--zm-header-h` sur `:root`, hauteur du header fixe de l'hôte. Les sous-navigations collantes et les ancres se placent dessous (par défaut : 3.5rem, puis 4rem dès `sm`).

## Intégration en 3 étapes

**1. Styles.** Dans le CSS principal :

```css
@import './zoun-min/styles/fonts.css';   /* en tout début de fichier */
@import 'tailwindcss';
@import './zoun-min/styles/zoun-min.css';
```

**2. Configuration (facultative).** Une seule fois, avant de créer le routeur :

```tsx
import { configureZounMin } from './zoun-min';

configureZounMin({
  basePath: '/zoun-min',            // préfixe des URL (défaut)
  homeHref: '/',                    // cible du lien « Accueil »
  homeLabel: 'Accueil',
  legal: '© 2026 Mon projet. Tous droits réservés.',
  Header: ({ onStart }) => <MaNav onStart={onStart} />,   // sinon : en-tête ZOUN-MIN par défaut
  Footer: () => <MonFooter />,                            // sinon : pied de page légal par défaut
});
```

**3. Routes.**

```tsx
import { createBrowserRouter } from 'react-router';
import { zounMinRoutes } from './zoun-min';

export const router = createBrowserRouter([
  ...zounMinRoutes(),   // /zoun-min · /zoun-min/plantes-medicinales · /zoun-min/plantes-medicinales/:slug
  // …autres routes
]);
```

## Réutiliser la DA dans d'autres pages

```tsx
import { ZmWatermarks, WM } from './zoun-min';

<div className="zm zm-wm zm-t-indigo min-h-screen bg-[#f5f1e8]">
  <ZmWatermarks icons={WM.justice} color="#22324b" />
  …
</div>
```

Classes : `zm` (scope), `zm-dark` (fond sous-bois), `zm-t-foret|indigo|kola|bissap|rooibos|eucalyptus|argile|ocre` (teinte des titres), `zm-keep` (titre non transformé), `zm-ref` (pages de référence), `zm-round` (bouton rond).

## Données seules

```ts
import { MED_PLANTS, medPlantBySlug, REGIONS, LEVELS } from './zoun-min';
```

Les photos sont servies depuis Wikimedia Commons et Unsplash ; auteurs et licences sont dans `data/plantes/`.
