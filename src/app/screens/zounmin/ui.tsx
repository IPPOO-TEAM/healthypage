import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { MoveRight, MoveLeft } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ==========================================================================
   ZOUN-MIN — primitives visuelles partagées
   (page ZOUN-MIN, page « Médecines douces africaines », fiches plantes)
   Direction artistique inspirée de cosentino.com : capitales très fines,
   angles vifs, boutons rectangulaires, flèches longues, nuancier botanique.
   Chaque bloc définit --paper (fond) et --ink (texte) via `tone()`.
   ========================================================================== */

export const THEME = {
  lin: '[--paper:#f5f1e8] [--ink:#2c3a2a]',        // fibre de lin
  sauge: '[--paper:#d7dfc8] [--ink:#253222]',      // feuille de sauge
  foret: '[--paper:#1f3b2c] [--ink:#f0eee4]',      // sous-bois profond
  karite: '[--paper:#eedfc2] [--ink:#3a2d1b]',     // beurre de karité
  eucalyptus: '[--paper:#cde0d9] [--ink:#1b3631]', // feuille d’eucalyptus
  bissap: '[--paper:#6a1d2a] [--ink:#f8ebe6]',     // calice d’hibiscus
  lichen: '[--paper:#e5e8dc] [--ink:#29332a]',     // lichen
  argile: '[--paper:#d6ad90] [--ink:#3a2216]',     // argile cuite
  mousse: '[--paper:#4d5d38] [--ink:#f3f1e4]',     // mousse forestière
  moringa: '[--paper:#e6ecd3] [--ink:#25311b]',    // poudre de moringa
  terre: '[--paper:#efd6c3] [--ink:#3d2316]',      // terre cuite
  indigo: '[--paper:#22324b] [--ink:#eef0f6]',     // teinture d’indigotier
  baobab: '[--paper:#3b2e23] [--ink:#f4ede2]',     // écorce de baobab
  menthe: '[--paper:#dfe9df] [--ink:#1e382a]',     // feuille de menthe
  ocre: '[--paper:#ead09c] [--ink:#3a2a12]',       // graines de néré
  rooibos: '[--paper:#8a3b1f] [--ink:#fbeee6]',    // feuilles de rooibos fermentées
  kola: '[--paper:#b8543a] [--ink:#fff1ea]',       // noix de kola
  aloes: '[--paper:#c9d8c5] [--ink:#1f3324]',      // feuille d’aloès
} as const;
export type ThemeKey = keyof typeof THEME;
export const tone = (k: ThemeKey) => `${THEME[k]} bg-[var(--paper)] text-[var(--ink)]`;

export const FONT = '[font-family:Urbanist,ui-sans-serif,system-ui,sans-serif]';
export const INK = 'text-[var(--ink)]';
export const MUTED = 'text-[color-mix(in_srgb,var(--ink)_62%,transparent)]';
export const LINE = 'border-[color-mix(in_srgb,var(--ink)_15%,transparent)]';
export const H2 = 'uppercase font-light text-[2rem] sm:text-[2.6rem] leading-[1.06] tracking-[-0.005em] text-[var(--ink)]';
export const H3 = 'uppercase font-light text-[1.55rem] sm:text-[1.9rem] leading-[1.1] text-[var(--ink)]';
export const LEAD = 'text-[17px] leading-relaxed text-[var(--ink)]';
export const BODY = 'text-[15px] leading-relaxed text-[color-mix(in_srgb,var(--ink)_80%,transparent)]';
export const RAIL = 'flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
export const IMG_BG = 'bg-[color-mix(in_srgb,var(--ink)_12%,transparent)]';
export const pad = (n: number) => String(n).padStart(2, '0');

export function Arrow({ className = 'w-5 h-5' }: { className?: string }) {
  return <MoveRight strokeWidth={1.25} className={`${className} transition-transform duration-300 group-hover:translate-x-1`} aria-hidden />;
}

const OUTLINE = 'group inline-flex items-center gap-4 border border-[var(--ink)] px-5 py-3 text-sm text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors';
const DARK = 'group inline-flex items-center gap-4 bg-[var(--ink)] hover:opacity-85 px-5 py-3 text-sm text-[var(--paper)] transition-colors';
const TEXT = `group inline-flex items-center gap-3 border-b border-[var(--ink)] pb-1 text-sm ${INK}`;

export function BtnOutline({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className={OUTLINE}>{children} <Arrow /></button>;
}
export function BtnDark({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className={DARK}>{children} <Arrow /></button>;
}
export function TextLink({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className={TEXT}>{children} <Arrow className="w-4 h-4" /></button>;
}
export function LinkOutline({ children, to }: { children: ReactNode; to: string }) {
  return <Link to={to} className={OUTLINE}>{children} <Arrow /></Link>;
}
export function LinkDark({ children, to }: { children: ReactNode; to: string }) {
  return <Link to={to} className={DARK}>{children} <Arrow /></Link>;
}
export function LinkText({ children, to }: { children: ReactNode; to: string }) {
  return <Link to={to} className={TEXT}>{children} <Arrow className="w-4 h-4" /></Link>;
}

export function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return <p className={`text-sm ${INK} ${center ? 'text-center' : ''}`}>{children}</p>;
}

/* ---------- Crédit photo (obligatoire pour les images Wikimedia Commons) ---------- */
export type Credit = { author: string; license: string; url?: string; source?: string };
export function PhotoCredit({ credit, className = '' }: { credit?: Credit; className?: string }) {
  if (!credit) return null;
  const label = `Photo : ${credit.author} · ${credit.license}${credit.source ? ` · ${credit.source}` : ''}`;
  return credit.url ? (
    <a href={credit.url} target="_blank" rel="noreferrer noopener" className={`text-[11px] leading-snug underline-offset-2 hover:underline ${className}`}>{label}</a>
  ) : (
    <span className={`text-[11px] leading-snug ${className}`}>{label}</span>
  );
}

/* ---------- Icônes botaniques en filigrane, dans chaque section ----------
   Dessins au trait (épaisseur constante grâce à vector-effect), teinte = encre
   de la section, transparence ~22 %, lente oscillation (coupée si l’utilisateur
   préfère réduire les animations). Le parent doit être `relative isolate`. */
export type Mark = { I: LucideIcon; c: string; mobile?: boolean };
const FLOAT_VARS = [
  '[--zm-d:26s] [--zm-delay:0s]',
  '[--zm-d:32s] [--zm-delay:-9s]',
  '[--zm-d:22s] [--zm-delay:-15s]',
  '[--zm-d:29s] [--zm-delay:-5s]',
  '[--zm-d:35s] [--zm-delay:-21s]',
  '[--zm-d:24s] [--zm-delay:-12s]',
];
const FLOAT_CSS = `@keyframes zm-float{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}50%{transform:translate3d(0,-16px,0) rotate(4deg)}}
.zm-float{animation:zm-float var(--zm-d,26s) ease-in-out var(--zm-delay,0s) infinite;will-change:transform}
@media (prefers-reduced-motion: reduce){.zm-float{animation:none}}`;

export function FloatStyle() {
  return <style>{FLOAT_CSS}</style>;
}

export function Watermarks({ marks }: { marks: Mark[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden text-[var(--ink)] opacity-[0.22]">
      {marks.map((m, i) => (
        <m.I
          key={i}
          strokeWidth={1.75}
          className={`absolute zm-float [&_*]:[vector-effect:non-scaling-stroke] ${FLOAT_VARS[i % FLOAT_VARS.length]} ${m.mobile ? '' : 'hidden md:block'} ${m.c}`}
        />
      ))}
    </div>
  );
}

/* Placements prédéfinis : répartit une liste d’icônes dans une section. */
const LAYOUTS = {
  a: ['-top-10 -right-12 w-[19rem] h-[19rem] rotate-12', '-bottom-12 -left-10 w-[15rem] h-[15rem] -rotate-6', 'top-[36%] left-[44%] w-24 h-24 rotate-6', 'bottom-[12%] right-[26%] w-32 h-32 -rotate-12', 'top-14 left-[8%] w-20 h-20 rotate-12'],
  b: ['-top-8 -left-12 w-[18rem] h-[18rem] -rotate-12', '-bottom-14 -right-10 w-[20rem] h-[20rem] rotate-6', 'top-[22%] right-[32%] w-24 h-24 rotate-12', 'bottom-[18%] left-[38%] w-28 h-28 -rotate-6', 'top-[55%] left-[6%] w-16 h-16'],
  left: ['-bottom-14 -left-10 w-[18rem] h-[18rem] -rotate-6', 'top-10 right-[10%] lg:right-[56%] w-24 h-24 rotate-12', 'top-[44%] left-[30%] w-20 h-20 -rotate-12', 'bottom-[22%] left-[40%] w-24 h-24 rotate-6'],
  panel: ['-top-8 -right-8 w-44 h-44 rotate-12', '-bottom-10 -left-8 w-52 h-52 -rotate-6', 'top-[45%] right-[30%] w-16 h-16'],
} as const;
export function marksFrom(icons: LucideIcon[], layout: keyof typeof LAYOUTS = 'a'): Mark[] {
  const pos = LAYOUTS[layout];
  return icons.slice(0, pos.length).map((I, i) => ({ I, c: pos[i], mobile: i < 2 }));
}

/* ---------- Carrousel horizontal façon Cosentino : compteur 01/06, piste, flèches ---------- */
export function useRail() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);

  const step = () => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 0;
    return first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0');
  };

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const n = el.children.length;
    setCount(n);
    const s = step();
    const scrollable = el.scrollWidth > el.clientWidth + 4;
    const atEnd = scrollable && el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setIndex(atEnd ? n - 1 : s ? Math.round(el.scrollLeft / s) : 0);
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const go = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * (step() || ref.current.clientWidth), behavior: 'smooth' });
  const reset = () => { ref.current?.scrollTo({ left: 0 }); requestAnimationFrame(update); };

  return { ref, index, count, go, reset, update };
}
export type Rail = ReturnType<typeof useRail>;

export function RailControls({ rail, label }: { rail: Rail; label: string }) {
  const n = Math.max(rail.count, 1);
  return (
    <div className={`flex items-center gap-5 sm:gap-8 ${INK}`}>
      <span className="text-sm tabular-nums w-12 shrink-0">{pad(Math.min(rail.index + 1, n))}/{pad(n)}</span>
      <div className="relative flex-1 h-px bg-[color-mix(in_srgb,var(--ink)_25%,transparent)]">
        <span
          className="absolute -top-px h-[3px] bg-[var(--ink)] transition-all duration-500"
          style={{ width: `${100 / n}%`, left: `${(Math.min(rail.index, n - 1) * 100) / n}%` }}
        />
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button onClick={() => rail.go(-1)} disabled={rail.index === 0} aria-label={`${label} : précédent`} className="p-1 disabled:opacity-25 hover:-translate-x-0.5 transition">
          <MoveLeft strokeWidth={1.25} className="w-7 h-7" />
        </button>
        <button onClick={() => rail.go(1)} disabled={rail.index >= n - 1} aria-label={`${label} : suivant`} className="p-1 disabled:opacity-25 hover:translate-x-0.5 transition">
          <MoveRight strokeWidth={1.25} className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
}
