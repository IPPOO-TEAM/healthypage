import type { Credit, ThemeKey } from '../../ui/kit';

/* ==========================================================================
   ZOUN-MIN — Médecines douces africaines : plantes traditionnelles
   Règles éditoriales
   • Chaque « atout » porte un niveau de preuve explicite (tradition,
     composition, laboratoire, clinique, reconnaissance officielle, écologie).
   • Les préparations médicinales sont décrites à titre documentaire ; seules
     les préparations culinaires sont détaillées comme des recettes.
   • Chaque image représente réellement l’espèce ; aucune image n’est répétée
     sur une même page ni d’une fiche à l’autre. Crédits Commons affichés.
   ========================================================================== */

export type Pic = { src: string; alt: string; caption: string; credit?: Credit; pos?: string };

export type Level = 'tradition' | 'composition' | 'labo' | 'clinique' | 'officiel' | 'ecologie';
export const LEVELS: Record<Level, { label: string; desc: string; dot: string }> = {
  tradition: { label: 'Usage traditionnel', desc: 'Pratique transmise par les communautés et décrite par la littérature ethnobotanique.', dot: 'bg-[#c9a227]' },
  composition: { label: 'Composition analysée', desc: 'Teneurs en nutriments ou en composés mesurées en laboratoire.', dot: 'bg-[#6f8f3a]' },
  labo: { label: 'Études en laboratoire', desc: 'Résultats in vitro ou sur modèles animaux, non transposables directement à l’être humain.', dot: 'bg-[#3f7f8c]' },
  clinique: { label: 'Essais cliniques', desc: 'Études menées chez l’être humain ; leur qualité et leurs conclusions peuvent varier.', dot: 'bg-[#7a4fa0]' },
  officiel: { label: 'Reconnaissance officielle', desc: 'Monographie, autorisation ou statut délivré par une autorité publique.', dot: 'bg-[#2f4f9a]' },
  ecologie: { label: 'Rôle écologique', desc: 'Contribution de la plante aux écosystèmes et à la biodiversité.', dot: 'bg-[#2f7d5b]' },
};

export type Region = 'Afrique de l’Ouest' | 'Afrique centrale' | 'Afrique de l’Est' | 'Afrique australe' | 'Afrique du Nord' | 'Madagascar & océan Indien';
export const REGIONS: Region[] = ['Afrique de l’Ouest', 'Afrique centrale', 'Afrique de l’Est', 'Afrique australe', 'Afrique du Nord', 'Madagascar & océan Indien'];

export type MedPlant = {
  slug: string;
  name: string;
  latin: string;
  authority: string;
  family: string;
  tone: ThemeKey;
  regions: Region[];
  tagline: string;
  vernacular: string[];
  intro: string;
  identity: { label: string; value: string }[];
  history: string[];
  milestones: { when: string; text: string }[];
  quote?: { text: string; author: string };
  benefits: { level: Level; title: string; text: string }[];
  uses: { tag: string; title: string; text: string }[];
  preparations: { method: string; title: string; parts: string; text: string; culinary?: boolean }[];
  research: string[];
  compounds: string[];
  culture: { title: string; text: string }[];
  precautions: string[];
  zounmin: string;
  hero: Pic;
  gallery: Pic[];
};

/* ---------- Sources d’images ---------- */
export const un = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
export const C = 'https://thumb.wikimedia.org/wikipedia/commons/thumb';
export const U = 'https://upload.wikimedia.org/wikipedia/commons';
export const F = 'https://commons.wikimedia.org/wiki/File:';
/** Vignette Commons (h = chemin de hachage « a/ab », f = nom de fichier encodé). */
export const th = (h: string, f: string, w: 1280 | 1920 = 1920) => `${C}/${h}/${f}/${w}px-${f}`;
export const og = (h: string, f: string) => `${U}/${h}/${f}`;
export const cc = (author: string, license: string, file: string): Credit => ({ author, license, url: `${F}${file}`, source: 'Wikimedia Commons' });
export const us = (author: string): Credit => ({ author, license: 'Licence Unsplash', source: 'Unsplash' });

