// Kit d'interface « Pleine nature » — Voyage & Loisirs (inspiré de greengo.voyage).
// Satoshi gras + mots d'accent en italique serif, vert forêt, cartes brume,
// pills vertes, rails de cartes portrait, pied de page à accordéons.
import type { ReactNode } from 'react';
import { Heart, Star, ChevronDown, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(' ');
}

export const fcfa = (n: number) => `${n.toLocaleString('fr-FR')} FCFA`;

/* ---------- Marque ---------- */

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cx('relative isolate inline-flex items-baseline font-gg font-black text-[23px] leading-none tracking-[-0.045em]', light ? 'text-white' : 'text-gg-forest', className)}>
      Voyag
      <span className="relative">
        e
        <span aria-hidden className="absolute -z-10 left-[3px] top-[1px] w-[17px] h-[17px] rounded-full bg-gg-sun" />
      </span>
    </span>
  );
}

/* ---------- Typo ---------- */

export function Serif({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cx('font-gg-serif italic font-normal tracking-[-0.015em]', className)}>{children}</em>;
}

export function SectionTitle({ children, className, light, as: Tag = 'h2' }: { children: ReactNode; className?: string; light?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <Tag className={cx('font-gg font-bold text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.02] tracking-[-0.03em]', light ? 'text-[#f0fdf4]' : 'text-gg-forest', className)}>
      {children}
    </Tag>
  );
}

export function SubTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cx('font-gg font-bold text-[22px] sm:text-[26px] leading-[1.15] tracking-[-0.02em] text-gg-forest', className)}>{children}</h3>;
}

/* ---------- Conteneur ---------- */

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('max-w-[1200px] mx-auto px-5 sm:px-10', className)}>{children}</div>;
}

export function Rail({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('gg-rail flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 px-5 sm:px-10 max-w-[1280px] mx-auto', className)}>
      {children}
    </div>
  );
}

/* ---------- Boutons ---------- */

export function GreenButton({ children, onClick, className, icon, type = 'button', disabled }: { children: ReactNode; onClick?: () => void; className?: string; icon?: ReactNode; type?: 'button' | 'submit'; disabled?: boolean }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cx('inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-gg-green hover:bg-gg-green-hover text-white text-[15px] font-bold transition active:scale-[0.98] disabled:opacity-50', className)}
    >
      {icon}
      {children}
    </button>
  );
}

export function OutlineButton({ children, onClick, className, icon, light }: { children: ReactNode; onClick?: () => void; className?: string; icon?: ReactNode; light?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[10px] border text-[14px] font-bold transition',
        light ? 'border-white text-white hover:bg-white/10' : 'border-gg-forest text-gg-forest hover:bg-gg-mist',
        className,
      )}
    >
      {icon}
      {children}
    </button>
  );
}

export function FavButton({ active, onClick, className }: { active: boolean; onClick: () => void; className?: string }) {
  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }}
      aria-label={active ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      aria-pressed={active}
      className={cx('w-9 h-9 rounded-full bg-white/95 shadow-sm flex items-center justify-center transition active:scale-90 hover:scale-105', className)}
    >
      <Heart className={cx('w-[18px] h-[18px]', active ? 'text-gg-green fill-gg-green' : 'text-gg-forest')} strokeWidth={2.2} />
    </button>
  );
}

export function TagPill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx('inline-flex items-center h-6 px-2.5 rounded-[4px] bg-gg-mint-soft text-gg-forest text-[11px] font-bold uppercase tracking-[0.04em]', className)}>
      {children}
    </span>
  );
}

export function Stars({ value, size = 'w-4 h-4' }: { value: number; size?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cx(size, i < Math.round(value) ? 'text-gg-star fill-gg-star' : 'text-gg-line fill-gg-line')} />
      ))}
    </span>
  );
}

/* ---------- Cartes ---------- */

export function CategoryCard({ image, label, onClick }: { image: string; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group relative flex-shrink-0 snap-start w-[44vw] max-w-[230px] sm:w-[230px] aspect-[3/4.25] rounded-[12px] overflow-hidden bg-gg-mist text-left"
    >
      <ImageWithFallback src={image} alt="" className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-[1.05]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      <span className="absolute inset-x-2 bottom-4 text-center text-white text-[16px] sm:text-[17px] font-bold leading-tight">{label}</span>
    </button>
  );
}

export function ListingCard({
  image, name, region, rating, price, fav, onFav, onClick, badge, className,
}: {
  image: string; name: string; region: string; rating?: number; price?: number;
  fav?: boolean; onFav?: () => void; onClick: () => void; badge?: string; className?: string;
}) {
  return (
    <article className={cx('group relative text-left', className)}>
      <button onClick={onClick} className="block w-full text-left" aria-label={`Voir ${name}`}>
        <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden bg-gg-mist">
          <ImageWithFallback src={image} alt={name} className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-[1.04]" />
          {badge && <span className="absolute top-3 left-3 h-7 px-3 rounded-full bg-white/95 text-gg-forest text-[12px] font-bold inline-flex items-center shadow-sm">{badge}</span>}
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <h3 className="font-bold text-[16px] leading-snug text-gg-ink line-clamp-2">{name}</h3>
          {rating != null && (
            <span className="flex-shrink-0 inline-flex items-center gap-1 text-[14px] font-bold text-gg-ink">
              <Star className="w-3.5 h-3.5 text-gg-star fill-gg-star" /> {rating.toLocaleString('fr-FR')}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[14px] text-gg-muted line-clamp-1">{region}</p>
        {price != null && (
          <p className="mt-1 text-[14px] text-gg-text">
            à partir de <b className="text-gg-ink">{fcfa(price)}</b> / nuit
          </p>
        )}
      </button>
      {onFav && <FavButton active={!!fav} onClick={onFav} className="absolute top-3 right-3" />}
    </article>
  );
}

export function ValueCard({ icon, title, text, className }: { icon: ReactNode; title: ReactNode; text?: string; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center text-center bg-gg-mist rounded-[6px] px-6 py-9 min-h-[210px]', className)}>
      <span className="w-14 h-14 rounded-full bg-gg-mint text-gg-forest flex items-center justify-center">{icon}</span>
      <div className="mt-5 text-[21px] sm:text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-gg-forest">{title}</div>
      {text && <p className="mt-3 text-[15px] leading-relaxed text-gg-text max-w-[240px]">{text}</p>}
    </div>
  );
}

/* ---------- En-tête de page secondaire ---------- */

export function PageHeader({ title, sub, right, className }: { title: ReactNode; sub?: string; right?: ReactNode; className?: string }) {
  return (
    <header className={cx('pt-8 pb-2 flex items-end justify-between gap-4', className)}>
      <div className="min-w-0">
        <h1 className="font-gg font-bold text-[34px] sm:text-[44px] leading-[1.05] tracking-[-0.03em] text-gg-forest">{title}</h1>
        {sub && <p className="mt-2 text-[15px] text-gg-text max-w-xl">{sub}</p>}
      </div>
      {right}
    </header>
  );
}

export function Tabs<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { id: T; label: string; count?: number }[] }) {
  return (
    <div role="tablist" className="gg-rail flex gap-6 overflow-x-auto border-b border-gg-line">
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.id)}
            className={cx('relative flex-shrink-0 h-12 text-[15px] font-bold transition inline-flex items-center gap-2', on ? 'text-gg-forest' : 'text-gg-muted hover:text-gg-forest')}
          >
            {o.label}
            {o.count != null && <span className={cx('min-w-5 h-5 px-1.5 rounded-full text-[11px] inline-flex items-center justify-center', on ? 'bg-gg-green text-white' : 'bg-gg-mist text-gg-muted')}>{o.count}</span>}
            {on && <span className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-gg-green" />}
          </button>
        );
      })}
    </div>
  );
}

export function EmptyState({ icon, title, hint, cta, onCta }: { icon: ReactNode; title: string; hint: string; cta: string; onCta: () => void }) {
  return (
    <div className="rounded-[12px] bg-gg-mist px-6 py-12 text-center">
      <span className="mx-auto w-16 h-16 rounded-full bg-gg-mint text-gg-forest flex items-center justify-center">{icon}</span>
      <div className="mt-5 text-[22px] font-bold tracking-[-0.02em] text-gg-forest">{title}</div>
      <p className="mt-2 text-[15px] text-gg-text max-w-sm mx-auto">{hint}</p>
      <GreenButton className="mt-6" onClick={onCta}>{cta}</GreenButton>
    </div>
  );
}

/* ---------- Pied de page ---------- */

const FOOTER_COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'À propos',
    links: [
      { label: 'Notre mission', to: '/a-propos' },
      { label: 'Guides pays', to: '/voyage-loisirs/guides' },
      { label: 'Inspirations', to: '/voyage-loisirs/inspirations' },
      { label: 'Conciergerie', to: '/voyage-loisirs/conciergerie' },
      { label: 'Carte cadeau', to: '/voyage-loisirs/avantages' },
    ],
  },
  {
    title: 'Aide & Contact',
    links: [
      { label: 'Besoin d’aide ?', to: '/voyage-loisirs/conciergerie' },
      { label: 'Messagerie', to: '/voyage-loisirs/messages' },
      { label: 'Communauté', to: '/voyage-loisirs/communaute' },
      { label: 'Événements', to: '/voyage-loisirs/evenements' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: 'Mentions légales', to: '/conditions-utilisation' },
      { label: 'Conditions générales', to: '/conditions-utilisation' },
      { label: 'Politique de confidentialité', to: '/confidentialite' },
    ],
  },
];

export function Footer({ accordions }: { accordions: { title: string; links: { label: string; to: string }[] }[] }) {
  return (
    <footer className="mt-24 bg-gg-mist">
      <Container className="pt-12 pb-28 lg:pb-12">
        <div className="border-t border-gg-line pt-8 grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 text-[15px] leading-relaxed text-gg-forest max-w-sm">
              Le spécialiste du voyage bien-être en Afrique. Une plateforme indépendante et équitable, qui sélectionne les meilleurs lieux pour se ressourcer.
            </p>
            <div className="mt-5 flex items-center gap-3 text-gg-forest">
              <span className="text-[14px] font-medium">Suivez-nous !</span>
              {[Instagram, Facebook, Linkedin].map((I, i) => (
                <a key={i} href="#" aria-label="Réseau social" className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center transition"><I className="w-5 h-5" /></a>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((c) => (
              <div key={c.title}>
                <div className="text-[18px] font-bold text-gg-forest">{c.title}</div>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}><Link to={l.to} className="text-[14px] text-gg-forest hover:underline underline-offset-4">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          {accordions.map((a) => (
            <details key={a.title} className="gg-details border-t border-gg-line">
              <summary className="flex items-center justify-between py-5 cursor-pointer text-[20px] font-bold text-gg-forest">
                {a.title}
                <ChevronDown className="gg-chevron w-6 h-6 transition-transform" strokeWidth={2.5} />
              </summary>
              <div className="pb-6 flex flex-wrap gap-x-6 gap-y-3">
                {a.links.map((l) => (
                  <Link key={l.label} to={l.to} className="text-[14px] text-gg-forest hover:underline underline-offset-4">{l.label}</Link>
                ))}
              </div>
            </details>
          ))}
          <div className="border-t border-gg-line pt-6 flex flex-wrap items-center justify-between gap-3 text-[14px] text-gg-forest">
            <span>© {new Date().getFullYear()} HEALTHY PAGE. Tous droits réservés.</span>
            <span className="inline-flex items-center gap-1.5">Développé avec <Heart className="w-4 h-4 text-gg-green fill-gg-green" /> en Afrique</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
