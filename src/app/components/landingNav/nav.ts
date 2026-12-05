import imgFamille from '../../../imports/photo_16_2026-04-30_21-36-08-1.jpg';
import imgConsultation from '../../../imports/photo_2_2026-05-08_00-42-28.jpg';
import imgYoga from '../../../imports/photo_4_2026-05-08_00-42-28.jpg';
import imgSoignante from '../../../imports/photo_19_2026-04-30_21-36-08.jpg';

/** Couleur de la PWA dans la barre d'état (manifest `theme_color`), reprise par les filets du header. */
export const THEME_COLOR = '#0F766E';

export const ACCENT = {
  teal: '#0F766E',
  rose: '#E11D48',
  argile: '#B45309',
  foret: '#3F6B3A',
  violet: '#6D28D9',
  jaune: '#F5C518',
  indigo: '#2F5A94',
} as const;

export type NavChild = { label: string; href: string; desc: string };
export type NavGroup = {
  label: string;
  href: string;
  accent: string;
  intro: string;
  feature: { title: string; image: string; credit?: string };
  children: NavChild[];
};

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Plateforme',
    href: '/#modules',
    accent: ACCENT.teal,
    intro: 'Tout ce dont une famille africaine a besoin, réuni dans une seule application.',
    feature: { title: '15 modules, de la première consultation à la pharmacie à domicile', image: imgFamille },
    children: [
      { label: 'Modules', href: '/#modules', desc: '15 modules pensés pour vos vies réelles' },
      { label: 'Pour qui', href: '/#qui', desc: 'Une expérience taillée pour chaque profil' },
      { label: 'Programme Séniors', href: '/#seniors', desc: 'Un accompagnement premium pour nos aînés' },
      { label: 'Offres dédiées', href: '/#offres-dediees', desc: 'Étudiants, futures mamans, familles, crèches' },
      { label: "Télécharger l'app", href: '/#telecharger', desc: 'Installer HEALTHY PAGE sur votre téléphone' },
    ],
  },
  {
    label: 'Santé',
    href: '/carnet-sante',
    accent: ACCENT.rose,
    intro: 'Suivre, prévenir et agir : vos outils de santé au quotidien.',
    feature: { title: 'Carnet de santé numérique et accès aux soins', image: imgConsultation },
    children: [
      { label: 'Carnet de santé numérique', href: '/carnet-sante', desc: "L'historique de santé de toute la famille" },
      { label: 'Kit Préparation Grossesse', href: '/kit-grossesse', desc: "Préparer l'arrivée de bébé en toute sérénité" },
      { label: 'Spécialités médicales', href: '/specialites', desc: 'Trouver la bonne spécialité pour chaque besoin' },
      { label: 'Urgences', href: '/urgences-publiques', desc: 'Police 117, Pompiers 118, SAMU 166' },
      { label: 'Assistance juridique', href: '/assistance-juridique', desc: 'Vos droits face à un sinistre santé' },
    ],
  },
  {
    label: 'Traditions',
    href: '/#heritage',
    accent: ACCENT.argile,
    intro: 'Botanique, pharmacopée et médecine ancestrale, transmises avec rigueur.',
    feature: {
      title: 'Pharmacopée & savoirs traditionnels africains',
      image: 'https://images.unsplash.com/photo-1737279129724-6784754c7279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900',
    },
    children: [
      { label: 'Pharmacopée & traditions', href: '/#heritage', desc: 'Botanique, pharmacopée et médecine ancestrale' },
      { label: 'Tradition & Tattoo-thérapie', href: '/scarification-tradition', desc: 'Scarification et tatouage, entre tradition et soin' },
    ],
  },
  {
    label: 'ZOUN-MIN',
    href: '/zoun-min',
    accent: ACCENT.foret,
    intro: 'Forêts de vie, plantes médicinales et savoirs traditionnels africains.',
    feature: {
      title: "53 plantes médicinales, niveaux de preuve et précautions d'usage",
      image:
        'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Adansonia_digitata%2C_Popenguine%2C_S%C3%A9n%C3%A9gal.jpg/1280px-Adansonia_digitata%2C_Popenguine%2C_S%C3%A9n%C3%A9gal.jpg',
      credit: 'Photo : Nickos · CC BY-SA 4.0 · Wikimedia Commons',
    },
    children: [
      { label: 'Forêts de vie & botanique', href: '/zoun-min', desc: 'La rubrique ZOUN-MIN, ses forêts et sa vision' },
      { label: 'Médecines douces africaines', href: '/zoun-min/plantes-medicinales', desc: '53 fiches de plantes médicinales' },
    ],
  },
  {
    label: 'Podcast',
    href: '/podcast-sante',
    accent: ACCENT.violet,
    intro: 'Des voix, des experts et des histoires pour prendre soin de soi.',
    feature: {
      title: 'Le podcast santé de HEALTHY PAGE',
      image: 'https://images.unsplash.com/photo-1589903308904-1010c2294adc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900',
    },
    children: [
      { label: 'Podcast Santé HEALTHY PAGE', href: '/podcast-sante', desc: 'Thèmes, intervenants et rendez-vous' },
      { label: 'Écouter le podcast', href: '/podcast', desc: "Épisodes et lecture dans l'app" },
    ],
  },
  {
    label: 'Bien-être',
    href: '/fitness',
    accent: ACCENT.jaune,
    intro: 'Bouger, voyager, jouer : le bien-être sous toutes ses formes.',
    feature: { title: 'Fitness, séjours bien-être et jeux de prévention', image: imgYoga },
    children: [
      { label: 'FitnessFlow', href: '/fitness', desc: 'Votre coach fitness personnel' },
      { label: 'Voyage & Loisirs', href: '/voyage-loisirs', desc: 'Séjours bien-être et suivi médical en voyage' },
      { label: 'Jeux & Bien-être', href: '/jeux-bien-etre', desc: 'Quiz, puzzles et défis pour apprendre la prévention' },
    ],
  },
  {
    label: 'À propos',
    href: '/a-propos',
    accent: ACCENT.indigo,
    intro: 'Une plateforme éditée par IPPOO · APTDC-Z-UP.2, avec TDO — Tchaou Design Office.',
    feature: { title: 'Notre mission, notre équipe, nos engagements', image: imgSoignante },
    children: [
      { label: 'À propos', href: '/a-propos', desc: "La mission et l'équipe de HEALTHY PAGE" },
      { label: 'Témoignages', href: '/#avis', desc: 'Ils nous racontent leur expérience' },
      { label: 'Questions fréquentes', href: '/#faq', desc: "Tout ce qu'il faut savoir avant de commencer" },
    ],
  },
];

export const UTILITY_LINKS = [
  { label: 'Questions fréquentes', href: '/#faq' },
  { label: 'Confidentialité', href: '/confidentialite' },
  { label: "Conditions d'utilisation", href: '/conditions-utilisation' },
];

function luminance(hex: string) {
  const h = hex.replace('#', '').slice(0, 6);
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Vrai si la couleur exige un texte sombre. */
export const isLightColor = (hex: string) => luminance(hex) > 0.18;

/** Variante assombrie d'un accent clair, pour du texte sur fond clair. */
const ON_LIGHT: Record<string, string> = { [ACCENT.jaune]: '#A16207' };
export const onLight = (hex: string) => ON_LIGHT[hex] ?? hex;

export { luminance };
