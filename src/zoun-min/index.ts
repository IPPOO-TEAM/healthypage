/* ==========================================================================
   ZOUN-MIN — point d'entrée public du module.
   Tout ce dont un projet hôte a besoin s'importe d'ici :
     import { configureZounMin, zounMinRoutes, ZmWatermarks } from '…/zoun-min';
   Styles : '…/zoun-min/styles/fonts.css' puis '…/zoun-min/styles/zoun-min.css'.
   ========================================================================== */

// Configuration (en-tête / pied de page injectables, chemin de base, mention légale)
export { configureZounMin, getZounMinConfig, zmPath, zmHub, zmPlant, ZmHeader, ZmFooter } from './config';
export type { ZounMinConfig, ZmChromeProps } from './config';

// Routes et coques de page (les écrans y sont chargés paresseusement)
export { zounMinRoutes, ZounMinShell, ZounMinHomeRoute, ZounMinPlantesRoute, ZounMinPlanteRoute } from './routes';

// Chrome DA ZOUN-MIN réutilisable par d'autres sous-apps
export { ZmTopBar, ZmTabBar, ZmLegal, ZmSectionTitle, ZmWatermarks, WM, SWATCH } from './ui/ZmChrome';
export type { Swatch, ZmTab } from './ui/ZmChrome';

// Kit éditorial (boutons à flèche longue, filigranes, rails, crédits photo…)
export * from './ui/kit';
export { EvidenceBadge, EvidenceLegend } from './ui/evidence';
export { ImageWithFallback } from './ui/ImageWithFallback';

// Données : 53 plantes médicinales africaines
export * from './data/medicinales';
