import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import {
  MoveLeft, Scale, Leaf, Landmark, Feather, ScrollText, Sprout, Sparkles, Flower2, Puzzle, Sun, Gamepad2,
  Mic, Headphones, AudioWaveform, Flower, Radio, TreePine, Tv, RadioTower, Clover, TreeDeciduous,
  HeartPulse, Baby, Stethoscope, BookOpen, ShieldCheck, Siren, Shrub, LeafyGreen,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ==========================================================================
   Chrome partagé des sous-apps habillées en ZOUN-MIN (Justice, Happy,
   Podcast, Live) : barre haute en lin avec nuancier, onglets à filet,
   pied de page légal. Angles vifs, capitales fines, aucune ombre.
   Chaque sous-app porte une « teinte » du nuancier botanique.
   ========================================================================== */

export type Swatch = { color: string; label: string };

export const SWATCH = {
  indigo: { color: '#22324b', label: 'Indigotier' },
  kola: { color: '#b8543a', label: 'Noix de kola' },
  bissap: { color: '#6a1d2a', label: 'Bissap' },
  mousse: { color: '#a8bf92', label: 'Sous-bois' },
} satisfies Record<string, Swatch>;

export function ZmTopBar({
  name, tagline, swatch, onBack, backLabel = 'Retour', right, dark = false,
}: {
  name: string;
  tagline: string;
  swatch: Swatch;
  onBack: () => void;
  backLabel?: string;
  right?: ReactNode;
  dark?: boolean;
}) {
  const surface = dark
    ? 'bg-[#1f3b2c]/95 text-[#f0eee4] border-[#f0eee4]/15'
    : 'bg-[#f5f1e8]/95 text-[#2c3a2a] border-[#2c3a2a]/15';
  return (
    <header className={`sticky top-0 z-20 flex-shrink-0 backdrop-blur border-b ${surface}`}>
      <div className="max-w-5xl mx-auto h-14 px-4 sm:px-6 flex items-center gap-4">
        <button onClick={onBack} aria-label={backLabel} className="group -ml-1 p-1 shrink-0">
          <MoveLeft strokeWidth={1.25} className="w-6 h-6 transition-transform duration-300 group-hover:-translate-x-1" />
        </button>
        <span aria-hidden className="h-6 w-px bg-current opacity-20" />
        <div className="min-w-0 flex items-center gap-3">
          <span aria-hidden className="w-3.5 h-3.5 shrink-0" style={{ backgroundColor: swatch.color }} />
          <div className="min-w-0">
            <div className="text-[13px] uppercase tracking-[0.32em] font-light leading-none truncate">{name}</div>
            <div className="mt-1 text-[11px] leading-none truncate">{tagline} · <span className="italic">{swatch.label}</span></div>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-3 shrink-0 text-[12px]">{right}</div>
      </div>
    </header>
  );
}

export type ZmTab = { to: string; label: string; Icon: LucideIcon; end?: boolean };

export function ZmTabBar({ tabs, swatch, dark = false }: { tabs: ZmTab[]; swatch: Swatch; dark?: boolean }) {
  const surface = dark
    ? 'bg-[#1f3b2c]/97 border-[#f0eee4]/15'
    : 'bg-[#f5f1e8]/97 border-[#2c3a2a]/15';
  const idle = dark ? 'text-[#c9cfbf] hover:text-[#f0eee4]' : 'text-[#67695a] hover:text-[#2c3a2a]';
  const on = dark ? 'text-[#f0eee4]' : 'text-[#2c3a2a]';
  return (
    <nav aria-label="Navigation de la rubrique" className={`fixed bottom-0 inset-x-0 z-30 backdrop-blur border-t pb-[env(safe-area-inset-bottom)] ${surface}`}>
      <div className="max-w-2xl mx-auto grid" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `relative flex flex-col items-center justify-center gap-1 py-2.5 text-[10.5px] tracking-[0.04em] transition-colors ${isActive ? on : idle}`}
          >
            {({ isActive }) => (
              <>
                <span
                  aria-hidden
                  className={`absolute top-0 left-3 right-3 h-[2px] transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  style={{ backgroundColor: dark ? '#f0eee4' : swatch.color }}
                />
                <Icon strokeWidth={isActive ? 1.75 : 1.25} className="w-5 h-5" />
                <span className={`truncate max-w-full px-1 ${isActive ? 'font-medium' : ''}`}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export function ZmLegal({ dark = false }: { dark?: boolean }) {
  return (
    <footer className={`max-w-5xl mx-auto mt-14 px-4 sm:px-6 py-6 border-t text-[11px] leading-relaxed ${dark ? 'border-[#f0eee4]/15 text-[#f0eee4]' : 'border-[#2c3a2a]/15 text-[#2c3a2a]'}`}>
      © 2026 HEALTHY PAGE. Édité par IPPOO · APTDC-Z-UP.2. Tous droits réservés.
    </footer>
  );
}

/* Titre de section ZOUN-MIN pour les écrans des sous-apps :
   index 01, capitales très fines, sous-titre et action texte à flèche longue. */
export function ZmSectionTitle({
  index, title, subtitle, action,
}: { index?: number; title: ReactNode; subtitle?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-5 flex items-end gap-4 border-b border-current/15 pb-3">
      <div className="min-w-0 flex-1">
        {index !== undefined && <div className="text-[11px] tabular-nums tracking-[0.2em] mb-2">{String(index).padStart(2, '0')}</div>}
        <h2 className="text-[1.45rem] sm:text-[1.75rem]">{title}</h2>
        {subtitle && <p className="mt-1.5 text-[13px] leading-snug">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0 pb-1">{action}</div>}
    </div>
  );
}

/* ---------- Icônes en filigrane (couche fixe, derrière le contenu) ----------
   Le parent doit porter la classe `zm-wm` : le contenu passe au-dessus et le
   fond lin devient transparent pour laisser apparaître les icônes. */
const WM_POS = [
  '-top-4 -right-14 w-60 h-60 sm:w-80 sm:h-80 rotate-12 [--zm-d:26s]',
  'bottom-20 -left-14 w-52 h-52 sm:w-72 sm:h-72 -rotate-6 [--zm-d:32s] [--zm-delay:-9s]',
  'top-[42%] right-[6%] w-20 h-20 sm:w-28 sm:h-28 rotate-6 [--zm-d:22s] [--zm-delay:-15s]',
  'top-[20%] left-[5%] w-24 h-24 -rotate-12 [--zm-d:29s] [--zm-delay:-5s]',
  'bottom-[16%] right-[28%] w-32 h-32 rotate-12 [--zm-d:35s] [--zm-delay:-21s]',
  'top-[58%] left-[36%] w-20 h-20 [--zm-d:24s] [--zm-delay:-12s]',
];

export const WM = {
  justice: [Scale, Leaf, Landmark, Feather, ScrollText, Sprout],
  happy: [Flower2, Sparkles, Puzzle, Sun, Leaf, Gamepad2],
  podcast: [Mic, Leaf, Headphones, AudioWaveform, Flower, Sprout],
  live: [RadioTower, TreePine, Tv, Leaf, Radio, Clover],
  nature: [TreeDeciduous, Leaf, Flower2, Sprout, Clover, Feather],
  sante: [HeartPulse, Leaf, Stethoscope, Sprout, Flower, Clover],
  maternite: [Baby, Flower2, HeartPulse, Leaf, Sprout, Flower],
  savoir: [BookOpen, Leaf, Feather, ShieldCheck, Sprout, ScrollText],
  urgence: [Siren, Leaf, HeartPulse, Shrub, Sprout, Clover],
  tradition: [Feather, LeafyGreen, Shrub, Flower, Leaf, Sun],
} satisfies Record<string, LucideIcon[]>;

export function ZmWatermarks({ icons, color, dark = false }: { icons: LucideIcon[]; color: string; dark?: boolean }) {
  return (
    <div
      aria-hidden
      className={`zm-wm-layer pointer-events-none fixed inset-0 z-0 overflow-hidden ${dark ? 'opacity-[0.2]' : 'opacity-[0.24]'}`}
      style={{ color }}
    >
      {icons.slice(0, WM_POS.length).map((I, i) => (
        <I key={i} strokeWidth={1.75} className={`absolute zm-float ${i > 2 ? 'hidden md:block' : ''} ${WM_POS[i]}`} />
      ))}
    </div>
  );
}
