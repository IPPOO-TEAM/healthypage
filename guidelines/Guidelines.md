# Voyage & Loisirs sub-app — "Pleine nature" (modelled on greengo.voyage)

The `/voyage-loisirs/*` sub-app is scoped by the `.vy` class on its shell. Its tokens live in `src/styles/subapps.css` and are exposed to Tailwind through `@theme`.

- **Stance:** full-bleed photo hero, centred bold headline whose last words are set in italic serif ("en *terre africaine.*"), white rounded search bar with a green pill button, portrait category rails, mist-coloured value cards with round mint icons, a deep forest-green gift section, and a white mobile tab bar (Explorer · Favoris · Carte cadeau · Voyages · Menu).
- **Fonts:** `font-gg` (Satoshi, loaded from Fontshare) for all text. Titles are bold with -0.03em tracking. Add `<Serif>` (Newsreader italic, `font-gg-serif`) to the emphasised words of every section title.
- **Colors:** `gg-forest` #053B1C (titles), `gg-green` #219653 (primary pill buttons and active states), `gg-deep` #042E16 (dark sections), `gg-mint` #D3EADD (icon circles), `gg-mint-soft` (tags, soft buttons), `gg-mist` #F1F6F6 (cards, footer), `gg-text`/`gg-muted` for body copy, `gg-line` for hairlines, `gg-sun` (logo dot), `gg-star` (ratings).
- **Shapes:** images and listing cards use a 12px radius, value cards 6px, outline buttons 10px with a forest border, primary buttons `rounded-full`.
- **Kit:** `src/app/voyage/ui.tsx` provides Logo, Serif, SectionTitle, SubTitle, Container, Rail, GreenButton, OutlineButton, FavButton, TagPill, Stars, CategoryCard, ListingCard, ValueCard, PageHeader, Tabs, EmptyState and Footer.
- **Legacy screens:** inside `.vy`, the `rose`/`pink` scales are remapped to green, `teal` to forest and `stone` to neutral greys, so older screens inherit the identity automatically.
- **Layout:** the mobile tab bar is 64px tall (`lg:hidden`). Fixed mobile CTAs sit at `bottom-16`. On desktop the navigation lives in the top header.

**Add your own guidelines here**
<!--

System Guidelines

Use this file to provide the AI with rules and guidelines you want it to follow.
This template outlines a few examples of things you can add. You can add your own sections and format it to suit your needs

TIP: More context isn't always better. It can confuse the LLM. Try and add the most important rules you need

# General guidelines

Any general rules you want the AI to follow.
For example:

* Only use absolute positioning when necessary. Opt for responsive and well structured layouts that use flexbox and grid by default
* Refactor code as you go to keep code clean
* Keep file sizes small and put helper functions and components in their own files.

--------------

# Design system guidelines
Rules for how the AI should make generations look like your company's design system

Additionally, if you select a design system to use in the prompt box, you can reference
your design system's components, tokens, variables and components.
For example:

* Use a base font-size of 14px
* Date formats should always be in the format “Jun 10”
* The bottom toolbar should only ever have a maximum of 4 items
* Never use the floating action button with the bottom toolbar
* Chips should always come in sets of 3 or more
* Don't use a dropdown if there are 2 or fewer options

You can also create sub sections and add more specific details
For example:


## Button
The Button component is a fundamental interactive element in our design system, designed to trigger actions or navigate
users through the application. It provides visual feedback and clear affordances to enhance user experience.

### Usage
Buttons should be used for important actions that users need to take, such as form submissions, confirming choices,
or initiating processes. They communicate interactivity and should have clear, action-oriented labels.

### Variants
* Primary Button
  * Purpose : Used for the main action in a section or page
  * Visual Style : Bold, filled with the primary brand color
  * Usage : One primary button per section to guide users toward the most important action
* Secondary Button
  * Purpose : Used for alternative or supporting actions
  * Visual Style : Outlined with the primary color, transparent background
  * Usage : Can appear alongside a primary button for less important actions
* Tertiary Button
  * Purpose : Used for the least important actions
  * Visual Style : Text-only with no border, using primary color
  * Usage : For actions that should be available but not emphasized
-->

# ZOUN-MIN — direction artistique de référence (rubriques publiques et sous-apps)

Toutes les pages hors landing `/`, Voyage, Fitness et l'app principale (`/patient`, `/pro`, `/admin`) portent la DA ZOUN-MIN (inspirée de cosentino.com).

- **Module autonome :** tout ZOUN-MIN vit dans `src/zoun-min/` (écrans, données, kit, chrome, CSS ; voir `src/zoun-min/README.md`). Ce dossier n'importe rien du reste du projet : HEALTHY PAGE lui injecte sa nav et son pied de page via `configureZounMin` dans `src/app/routes.tsx`.
- **Scope :** ajouter la classe `zm` sur la racine de la page ou du shell (`zm zm-dark` pour un fond sous-bois #1f3b2c). Le scope, défini dans `src/zoun-min/styles/zoun-min.css`, remappe la palette Tailwind vers le nuancier botanique (neutres → lin/encre, rose → bissap, amber → karité, orange → kola, red → rooibos, emerald → forêt, teal → eucalyptus, lime → moringa, blue/indigo/sky → indigotier, violet → aubergine), met tous les rayons à 0, supprime les ombres et passe en Urbanist.
- **Titres :** h1/h2 automatiquement en capitales très fines (300), agrandis (clamp) et colorés avec la teinte de la rubrique (`--zm-title`, classes `zm-t-foret|indigo|kola|bissap|rooibos|eucalyptus|argile|ocre`). Les titres sur photo/fond sombre (`text-white`) restent blancs. Ajouter `zm-keep` pour y échapper ; les pages ZOUN-MIN de référence portent `zm-ref` (non affectées).
- **Icônes en transparence :** chaque page/shell porte `zm-wm` + `<ZmWatermarks icons={WM.xxx} color="…" />` (couche fixe derrière le contenu, ~22 % d'opacité, lente oscillation).
- **Responsive :** contenu des sous-apps centré en `max-w-5xl`, grilles `grid-cols-2 md:grid-cols-3`, aucun contenu absolu dans une hauteur fixe sans marge suffisante.
- **Boutons :** rectangulaires, flèche longue `MoveRight` (strokeWidth 1.25). Les pastilles décoratives restent rondes (`zm-round` pour forcer un bouton rond).
- **Chrome des sous-apps :** `src/zoun-min/ui/ZmChrome.tsx` — `ZmTopBar` (flèche retour, nom en capitales espacées, carré de teinte), `ZmTabBar` (filet de 2 px de la teinte active), `ZmLegal` (pied de page légal), `ZmSectionTitle` (index 01, titre fin, filet).
- **Teintes :** Justice → Indigotier #22324b · Happy → Noix de kola #b8543a · Podcast → Bissap #6a1d2a · Live → Sous-bois (fond #1f3b2c).
- **Pied de page :** uniquement « © 2026 HEALTHY PAGE. Édité par IPPOO · APTDC-Z-UP.2. Tous droits réservés. »
- **Textes :** toujours à 100 % d'opacité (couleurs pleines, jamais `/70` sur du texte).
