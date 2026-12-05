import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import {
  MoveLeft, MoveRight, CornerRightDown,
  Coffee, Leaf, Sprout, Sun, Soup, LeafyGreen, Flower, Flower2, Wind, TreeDeciduous, Droplet, Droplets,
  CupSoda, Cherry, Bird, Nut, Handshake, TreePine, Trees, Mountain, ScrollText, Hourglass, BookOpen, Feather,
  Flame, FlaskConical, Microscope, Atom, TestTube, Shovel, Landmark,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ZmHeader, ZmFooter, zmPath, zmHub } from '../config';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import {
  tone, FONT, INK, MUTED, LINE, H2, H3, LEAD, BODY, IMG_BG, pad,
  Eyebrow, LinkDark, LinkOutline, PhotoCredit, FloatStyle, Watermarks, marksFrom,
} from '../ui/kit';
import { MED_PLANTS } from '../data/medicinales';
import type { MedPlant, Pic, Level } from '../data/medicinales';
import { EvidenceBadge } from '../ui/evidence';

/* ==========================================================================
   ZOUN-MIN — Fiche « Médecine douce africaine »
   Structure inspirée des fiches produit Cosentino (fiche d’identité,
   galerie, spécifications, nuancier des autres références) et habillée
   du nuancier botanique propre à chaque plante.
   ========================================================================== */


/* Icônes en filigrane propres à chaque plante */
export const PLANT_ICONS: Record<string, LucideIcon[]> = {
  kinkeliba: [Coffee, Leaf, Sprout, Sun, Leaf],
  'feuille-amere': [Leaf, Soup, Sprout, LeafyGreen, Leaf],
  'basilic-africain': [Flower2, Leaf, Wind, Sprout, Flower2],
  moringa: [Leaf, TreeDeciduous, Sprout, Droplet, Leaf],
  bissap: [Flower2, CupSoda, Cherry, Sun, Flower2],
  baobab: [TreeDeciduous, Sun, Bird, Nut, Leaf],
  'noix-de-kola': [Nut, Handshake, TreePine, Sun, Leaf],
  rooibos: [Coffee, Mountain, Sun, Leaf, Sprout],
  'griffe-du-diable': [Sun, Mountain, Wind, Sprout, Leaf],
  umckaloabo: [Flower, Leaf, Wind, Droplets, Sprout],
  'prunier-d-afrique': [TreePine, Trees, Cherry, Bird, Leaf],
  'aloes-du-cap': [Sun, Flower, Droplet, Bird, Leaf],
};

const SECTION_LINKS = [
  { id: 'presentation', label: 'Présentation' },
  { id: 'histoire', label: 'Histoire' },
  { id: 'atouts', label: 'Atouts et bienfaits étudiés' },
  { id: 'usages', label: 'Cas d’usage' },
  { id: 'preparations', label: 'Préparations' },
  { id: 'recherche', label: 'Recherche' },
  { id: 'culture', label: 'Culture et récolte' },
  { id: 'precautions', label: 'Précautions' },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function ZounMinPlanteScreen({ slug, onStart }: { slug: string; onStart: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const plant = MED_PLANTS.find((p) => p.slug === slug);

  // Retour en haut à chaque changement de fiche (c’est le conteneur de route qui défile)
  useEffect(() => {
    const scroller = rootRef.current?.closest('.overflow-y-auto') as HTMLElement | null;
    (scroller ?? window).scrollTo({ top: 0 });
    document.title = `${plant ? `${plant.name} (${plant.latin})` : 'Fiche introuvable'} — Médecines douces africaines | ZOUN-MIN`;
  }, [slug, plant]);

  return (
    <div ref={rootRef} className={`relative min-h-screen ${tone('lin')} overflow-x-clip ${FONT} selection:bg-[#f2e56f] selection:text-[#2b2b2a]`}>
      <FloatStyle />
      <ZmHeader onStart={onStart} />
      {plant ? <PlantPage plant={plant} /> : <NotFound />}
      <ZmFooter onStart={onStart} />
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Éléments
   --------------------------------------------------------------------------- */

function Crumbs({ current, prev, next }: { current: string; prev: MedPlant; next: MedPlant }) {
  return (
    <nav aria-label="Fil d’Ariane" className={`sticky top-[var(--zm-header-h,3.5rem)] sm:top-[var(--zm-header-h,4rem)] z-20 bg-[#f5f1e8]/95 backdrop-blur border-b ${LINE}`}>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 h-12 flex items-center justify-between gap-6 text-[13px]">
        <ol className="flex items-center gap-2 min-w-0">
          <li className="shrink-0 whitespace-nowrap"><Link to={zmPath()} className="hover:underline underline-offset-4">ZOUN-MIN</Link></li>
          <li aria-hidden className={MUTED}>/</li>
          <li className="hidden sm:block whitespace-nowrap"><Link to={zmHub()} className="hover:underline underline-offset-4">Médecines douces africaines</Link></li>
          <li aria-hidden className={`hidden sm:block ${MUTED}`}>/</li>
          <li className="truncate font-semibold" aria-current="page">{current}</li>
        </ol>
        <div className="flex items-center gap-4 shrink-0">
          <Link to={`${zmHub()}/${prev.slug}`} className="group inline-flex items-center gap-2" aria-label={`Plante précédente : ${prev.name}`}>
            <MoveLeft strokeWidth={1.25} className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden md:inline">{prev.name}</span>
          </Link>
          <span aria-hidden className="h-4 w-px bg-[color-mix(in_srgb,var(--ink)_25%,transparent)]" />
          <Link to={`${zmHub()}/${next.slug}`} className="group inline-flex items-center gap-2" aria-label={`Plante suivante : ${next.name}`}>
            <span className="hidden md:inline">{next.name}</span>
            <MoveRight strokeWidth={1.25} className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Figure({ pic, className = '', ratio = 'aspect-[4/3]' }: { pic: Pic; className?: string; ratio?: string }) {
  return (
    <figure className={`flex flex-col ${className}`}>
      <div className={`relative ${ratio} flex-1 overflow-hidden ${IMG_BG}`}>
        <ImageWithFallback src={pic.src} alt={pic.alt} loading="lazy" className={`absolute inset-0 w-full h-full object-cover ${pic.pos ?? ''} transition-transform duration-[1400ms] hover:scale-[1.03]`} />
      </div>
      <figcaption className="mt-3 flex flex-col gap-0.5">
        <span className="text-sm">{pic.caption}</span>
        <PhotoCredit credit={pic.credit} className={MUTED} />
      </figcaption>
    </figure>
  );
}

function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
      <div className="lg:col-span-6">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={`mt-4 ${H2}`}>{title}</h2>
      </div>
      {children && <div className="lg:col-span-6">{children}</div>}
    </div>
  );
}

export function PlantSwatches({ items, title }: { items: MedPlant[]; title: string }) {
  return (
    <div>
      <p className="inline-flex items-center gap-3 uppercase text-[15px] tracking-wide">{title} <CornerRightDown strokeWidth={1.25} className="w-5 h-5" /></p>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        {items.map((p) => (
          <Link key={p.slug} to={`${zmHub()}/${p.slug}`} className={`group ${tone(p.tone)} aspect-[4/5] p-4 flex flex-col justify-between ring-1 ring-black/5 hover:-translate-y-1 transition-transform`}>
            <span className="text-[11px]">{p.regions[0]}</span>
            <span>
              <span className="block uppercase font-light text-xl leading-[1.05]">{p.name}</span>
              <span className="mt-1.5 block text-xs italic">{p.latin}</span>
              <MoveRight strokeWidth={1.25} className="mt-4 w-6 h-6 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Disclaimer() {
  return (
    <p className={`text-xs leading-relaxed ${MUTED}`}>
      Les informations de cette fiche sont fournies à titre informatif et culturel. Les usages et préparations traditionnels sont présentés tels qu’ils sont documentés ; ils ne constituent ni un avis médical ni une recommandation thérapeutique et ne remplacent pas une consultation. Demandez conseil à un professionnel de santé avant tout usage à visée de santé, en particulier en cas de grossesse, d’allaitement, de maladie chronique ou de traitement en cours.
    </p>
  );
}

/* ---------------------------------------------------------------------------
   La fiche
   --------------------------------------------------------------------------- */

function PlantPage({ plant }: { plant: MedPlant }) {
  const n = MED_PLANTS.length;
  const i = MED_PLANTS.indexOf(plant);
  const prev = MED_PLANTS[(i - 1 + n) % n];
  const next = MED_PLANTS[(i + 1) % n];
  const icons = PLANT_ICONS[plant.slug] ?? [Leaf, Sprout, Flower2, Sun];
  const levels = Array.from(new Set(plant.benefits.map((b) => b.level))) as Level[];
  const [lead, ...rest] = plant.intro.split('. ');

  return (
    <main>
      <Crumbs current={plant.name} prev={prev} next={next} />

      {/* ---------- Héros ---------- */}
      <section className={tone(plant.tone)}>
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2">
          <div className="relative isolate px-5 sm:px-10 py-12 sm:py-16 lg:py-20 flex flex-col justify-between gap-10">
            <Watermarks marks={marksFrom(icons, 'left')} />
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
              <Eyebrow>Médecine douce africaine · {pad(i + 1)}/{pad(n)}</Eyebrow>
              <p className={`mt-1 text-sm ${MUTED}`}>{plant.regions.join(' · ')}</p>
              <h1 className="mt-6 uppercase font-extralight text-[3rem] sm:text-7xl lg:text-[5.8rem] leading-[0.92] tracking-[-0.015em]">{plant.name}</h1>
              <p className="mt-4 text-lg sm:text-xl"><em>{plant.latin}</em> <span className={MUTED}>{plant.authority}</span></p>
              <p className={`mt-1 text-sm ${MUTED}`}>Famille des {plant.family}</p>
              <p className={`mt-8 max-w-md ${LEAD}`}>{plant.tagline}</p>
            </div>
            <div>
              <p className={`text-xs uppercase tracking-[0.18em] ${MUTED}`}>Noms d’usage</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {plant.vernacular.map((v) => (
                  <li key={v} className="text-[13px] px-3 py-1.5 border border-[color-mix(in_srgb,var(--ink)_30%,transparent)]">{v}</li>
                ))}
              </ul>
              <p className={`mt-6 text-xs uppercase tracking-[0.18em] ${MUTED}`}>Niveaux de preuve présentés</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {levels.map((l) => <li key={l}><EvidenceBadge level={l} compact /></li>)}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => scrollToId('preparations')} className="group inline-flex items-center gap-4 bg-[var(--ink)] hover:opacity-85 px-5 py-3 text-sm text-[var(--paper)] transition-colors">
                  Préparations <MoveRight strokeWidth={1.25} className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={() => scrollToId('precautions')} className="group inline-flex items-center gap-4 border border-[var(--ink)] px-5 py-3 text-sm hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors">
                  Précautions <MoveRight strokeWidth={1.25} className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
          <div className={`relative min-h-[440px] lg:min-h-[720px] ${IMG_BG}`}>
            <ImageWithFallback src={plant.hero.src} alt={plant.hero.alt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/70 to-transparent text-white flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1">
              <span className="text-sm">{plant.hero.caption}</span>
              <PhotoCredit credit={plant.hero.credit} className="text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Présentation + fiche d’identité ---------- */}
      <section id="presentation" className="relative isolate scroll-mt-[calc(var(--zm-header-h,4rem)_+_3rem)]">
        <Watermarks marks={marksFrom([ScrollText, Leaf, Sprout, Feather], 'b')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Présentation</Eyebrow>
            <p className="mt-5 uppercase font-light text-[1.45rem] sm:text-[1.85rem] leading-[1.15]">{lead}.</p>
            <p className={`mt-6 ${BODY}`}>{rest.join('. ')}</p>
            <nav aria-label="Sommaire de la fiche" className={`mt-10 border-t ${LINE}`}>
              <p className={`pt-5 text-xs uppercase tracking-[0.18em] ${MUTED}`}>Sommaire</p>
              <ol className="mt-3 grid sm:grid-cols-2 gap-x-6">
                {SECTION_LINKS.slice(1).map((s, k) => (
                  <li key={s.id}>
                    <button onClick={() => scrollToId(s.id)} className="group w-full flex items-center gap-3 py-2 text-left text-[15px] hover:underline underline-offset-4">
                      <span className={`text-xs tabular-nums ${MUTED}`}>{pad(k + 1)}</span>{s.label}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="lg:col-span-7">
            <h2 className="uppercase text-[15px] tracking-wide">Fiche d’identité</h2>
            <dl className={`mt-5 border-t ${LINE}`}>
              {plant.identity.map((row) => (
                <div key={row.label} className={`grid grid-cols-[8.5rem_1fr] sm:grid-cols-[12rem_1fr] gap-4 py-3.5 border-b ${LINE}`}>
                  <dt className={`text-sm ${MUTED}`}>{row.label}</dt>
                  <dd className={`text-[15px] ${row.label === 'Nom scientifique' || row.label === 'Synonyme' ? 'italic' : ''}`}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- Histoire ---------- */}
      <section id="histoire" className={`relative isolate scroll-mt-[calc(var(--zm-header-h,4rem)_+_3rem)] ${tone('karite')}`}>
        <Watermarks marks={marksFrom([Hourglass, ScrollText, Landmark, BookOpen, Feather], 'a')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
          <SectionHead eyebrow={`${plant.name} · Histoire`} title="Mémoire et transmission" />
          <div className={`mt-10 grid gap-8 lg:gap-10 ${plant.history.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
            {plant.history.map((t) => <p key={t} className={BODY}>{t}</p>)}
          </div>
          {plant.quote && (
            <blockquote className={`mt-14 border-t ${LINE} pt-10 max-w-4xl`}>
              <p className="uppercase font-extralight text-[1.6rem] sm:text-[2.4rem] leading-[1.1]">« {plant.quote.text} »</p>
              <footer className={`mt-4 text-sm ${MUTED}`}>— {plant.quote.author}</footer>
            </blockquote>
          )}
          <ol className={`mt-14 grid sm:grid-cols-2 ${plant.milestones.length > 4 ? 'lg:grid-cols-6' : plant.milestones.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-x-6`} aria-label="Repères chronologiques">
            {plant.milestones.map((m) => (
              <li key={m.when + m.text} className={`relative border-t ${LINE} pt-6 pb-6`}>
                <span aria-hidden className="absolute -top-[5px] left-0 w-2.5 h-2.5 rounded-full bg-[var(--ink)]" />
                <p className="uppercase font-light text-xl leading-tight">{m.when}</p>
                <p className={`mt-2 text-sm leading-relaxed ${MUTED}`}>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Galerie ---------- */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24" aria-label="Galerie photographique">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-4">
          {plant.gallery[0] && <Figure pic={plant.gallery[0]} className="lg:col-span-7" ratio="aspect-[4/3] lg:aspect-auto lg:min-h-[560px]" />}
          <div className="lg:col-span-5 grid gap-6 lg:gap-4">
            {plant.gallery.slice(1, 3).map((g) => <Figure key={g.src} pic={g} ratio="aspect-[16/10]" />)}
          </div>
        </div>
      </section>

      {/* ---------- Atouts et bienfaits étudiés ---------- */}
      <section id="atouts" className={`relative isolate scroll-mt-[calc(var(--zm-header-h,4rem)_+_3rem)] ${tone(plant.tone)}`}>
        <Watermarks marks={marksFrom(icons.slice().reverse(), 'b')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
          <SectionHead eyebrow="Ce que l’on sait" title="Atouts et bienfaits étudiés">
            <p className={BODY}>Chaque atout est accompagné de son niveau de preuve : usage traditionnel, composition analysée, études en laboratoire, essais cliniques ou reconnaissance officielle. Un usage traditionnel ou un résultat de laboratoire ne vaut pas preuve d’efficacité chez l’être humain.</p>
          </SectionHead>
          <ul className="mt-12 grid sm:grid-cols-2 gap-x-10">
            {plant.benefits.map((b, k) => (
              <li key={b.title} className={`border-t ${LINE} py-7`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`text-sm tabular-nums ${MUTED}`}>{pad(k + 1)}</span>
                  <EvidenceBadge level={b.level} />
                </div>
                <h3 className="mt-4 uppercase font-light text-[1.4rem] leading-[1.15]">{b.title}</h3>
                <p className={`mt-3 ${BODY}`}>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Cas d’usage ---------- */}
      <section id="usages" className="relative isolate scroll-mt-[calc(var(--zm-header-h,4rem)_+_3rem)]">
        <Watermarks marks={marksFrom([Handshake, LeafyGreen, Sun, Leaf], 'a')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>Au quotidien</Eyebrow>
            <h2 className={`mt-4 ${H2}`}>Cas d’usage</h2>
            <p className={`mt-6 ${BODY}`}>Alimentation, hospitalité, artisanat, économie, pharmacopée : la place de la plante dans la vie des communautés, telle qu’elle est documentée.</p>
          </div>
          <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10">
            {plant.uses.map((u, k) => (
              <li key={u.title} className={`border-t ${LINE} py-6`}>
                <div className="flex items-center justify-between gap-4">
                  <span className={`text-sm tabular-nums ${MUTED}`}>{pad(k + 1)}</span>
                  <span className="text-[11px] uppercase tracking-[0.16em] px-2 py-1 border border-[color-mix(in_srgb,var(--ink)_30%,transparent)]">{u.tag}</span>
                </div>
                <h3 className="mt-4 text-[17px] font-medium">{u.title}</h3>
                <p className={`mt-2 ${BODY}`}>{u.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Préparations ---------- */}
      <section id="preparations" className={`relative isolate scroll-mt-[calc(var(--zm-header-h,4rem)_+_3rem)] ${tone('lichen')}`}>
        <Watermarks marks={marksFrom([Flame, Droplets, CupSoda, Leaf, Soup], 'a')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
          <SectionHead eyebrow="Savoir-faire" title="Préparations traditionnelles">
            <p className={BODY}>Les recettes culinaires sont détaillées comme telles. Les préparations à visée de soin sont décrites à titre documentaire, pour transmettre un savoir-faire : elles ne constituent pas une posologie.</p>
          </SectionHead>
          <div className="mt-12 grid md:grid-cols-3 gap-4">
            {plant.preparations.map((p, k) => (
              <article key={p.title} className={`${tone('lin')} p-6 sm:p-7 flex flex-col`}>
                <div className="flex items-center justify-between gap-3">
                  <span className={`text-sm tabular-nums ${MUTED}`}>{pad(k + 1)}</span>
                  <span className={`text-[10px] uppercase tracking-[0.16em] px-2 py-1 ${p.culinary ? 'bg-[#e7efd8] text-[#2c3a1e]' : 'bg-[#f2e56f] text-[#2b2b2a]'}`}>
                    {p.culinary ? 'Recette du quotidien' : 'Description documentaire'}
                  </span>
                </div>
                <p className="mt-6 uppercase font-extralight text-4xl leading-none">{p.method}</p>
                <h3 className="mt-4 text-[17px] font-medium">{p.title}</h3>
                <p className={`mt-3 text-[13px] ${MUTED}`}><span className="uppercase tracking-[0.14em] text-[11px]">Parties utilisées · </span>{p.parts}</p>
                <p className={`mt-4 ${BODY}`}>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Recherche ---------- */}
      <section id="recherche" className="relative isolate scroll-mt-[calc(var(--zm-header-h,4rem)_+_3rem)]">
        <Watermarks marks={marksFrom([FlaskConical, Microscope, Atom, TestTube], 'b')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>Recherche</Eyebrow>
            <h2 className={`mt-4 ${H2}`}>Ce qu’étudie la science</h2>
            <div className={`mt-8 space-y-4 ${BODY}`}>
              {plant.research.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-16">
            <h3 className="uppercase text-[15px] tracking-wide">Composés et nutriments étudiés</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {plant.compounds.map((c) => <li key={c} className={`${tone('lichen')} text-[13px] px-3 py-2`}>{c}</li>)}
            </ul>
            <p className={`mt-6 text-xs leading-relaxed ${MUTED}`}>Les teneurs varient selon la variété, le terroir, la saison, la partie récoltée et les procédés de séchage ou de transformation.</p>
          </div>
        </div>
      </section>

      {/* ---------- Culture et récolte ---------- */}
      <section id="culture" className={`relative isolate scroll-mt-[calc(var(--zm-header-h,4rem)_+_3rem)] ${tone('menthe')}`}>
        <Watermarks marks={marksFrom([Shovel, Sprout, Sun, Droplets], 'a')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
          <SectionHead eyebrow="De la graine à la récolte" title="Culture et récolte durable" />
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
            {plant.culture.map((s, k) => (
              <li key={s.title} className={`border-t ${LINE} pt-6 pb-8`}>
                <span className="block font-extralight text-5xl tabular-nums leading-none">{pad(k + 1)}</span>
                <h3 className="mt-5 text-[17px] font-medium">{s.title}</h3>
                <p className={`mt-2 ${BODY}`}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Précautions ---------- */}
      <section id="precautions" className="scroll-mt-[calc(var(--zm-header-h,4rem)_+_3rem)] max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className={`relative isolate ${tone('terre')} grid lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-12`}>
          <Watermarks marks={marksFrom([Leaf, Sprout, Feather], 'panel')} />
          <div className="lg:col-span-4">
            <Eyebrow>À lire avant tout usage</Eyebrow>
            <h2 className={`mt-4 ${H3}`}>Précautions et contre-indications</h2>
          </div>
          <div className="lg:col-span-8">
            <ul className={`border-t ${LINE}`}>
              {plant.precautions.map((t) => (
                <li key={t} className={`flex gap-4 py-4 border-b ${LINE} text-[15px] leading-relaxed`}>
                  <span aria-hidden className={MUTED}>—</span>{t}
                </li>
              ))}
            </ul>
            <div className="mt-6"><Disclaimer /></div>
          </div>
        </div>
      </section>

      {/* ---------- ZOUN-MIN ---------- */}
      <section className={`relative isolate ${tone('foret')}`}>
        <Watermarks marks={marksFrom([TreePine, Trees, Bird, Leaf], 'b')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Dans les programmes ZOUN-MIN</Eyebrow>
            <p className="mt-5 uppercase font-light text-[1.4rem] sm:text-[1.8rem] leading-[1.18]">{plant.zounmin}</p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <LinkOutline to={zmPath("#rejoindre")}>Contribuer à cette fiche</LinkOutline>
            <LinkOutline to={zmHub()}>Toutes les plantes</LinkOutline>
          </div>
        </div>
      </section>

      {/* ---------- Autres plantes ---------- */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <PlantSwatches
          items={MED_PLANTS
            .filter((p) => p.slug !== plant.slug)
            .map((p) => ({ p, score: p.regions.filter((r) => plant.regions.includes(r)).length + (p.regions[0] === plant.regions[0] ? 2 : 0) }))
            .sort((x, y) => y.score - x.score)
            .slice(0, 12)
            .map((x) => x.p)}
          title={`Plantes à découvrir · ${plant.regions[0]}`}
        />
        <div className="mt-8"><LinkOutline to={zmHub()}>Voir les {MED_PLANTS.length} plantes de la bibliothèque</LinkOutline></div>
      </section>

      {/* ---------- Précédente / suivante ---------- */}
      <nav aria-label="Navigation entre les fiches" className={`grid sm:grid-cols-2 border-t ${LINE}`}>
        <Link to={`${zmHub()}/${prev.slug}`} className={`group px-5 sm:px-10 py-10 sm:border-r ${LINE} hover:bg-[color-mix(in_srgb,var(--ink)_5%,transparent)] transition-colors`}>
          <span className={`text-sm ${MUTED} inline-flex items-center gap-2`}><MoveLeft strokeWidth={1.25} className="w-5 h-5 transition-transform group-hover:-translate-x-1" /> Plante précédente</span>
          <span className="mt-3 block uppercase font-light text-2xl sm:text-3xl">{prev.name}</span>
          <span className={`block text-sm italic ${MUTED}`}>{prev.latin}</span>
        </Link>
        <Link to={`${zmHub()}/${next.slug}`} className={`group px-5 sm:px-10 py-10 text-right border-t sm:border-t-0 ${LINE} hover:bg-[color-mix(in_srgb,var(--ink)_5%,transparent)] transition-colors`}>
          <span className={`text-sm ${MUTED} inline-flex items-center gap-2`}>Plante suivante <MoveRight strokeWidth={1.25} className="w-5 h-5 transition-transform group-hover:translate-x-1" /></span>
          <span className="mt-3 block uppercase font-light text-2xl sm:text-3xl">{next.name}</span>
          <span className={`block text-sm italic ${MUTED}`}>{next.latin}</span>
        </Link>
      </nav>
    </main>
  );
}

function NotFound() {
  return (
    <main className="relative isolate max-w-[1440px] mx-auto px-5 sm:px-10 py-24 sm:py-32">
      <Watermarks marks={marksFrom([Leaf, Sprout, Flower2], 'a')} />
      <Eyebrow>Médecines douces africaines</Eyebrow>
      <h1 className={`mt-5 ${H2}`}>Cette fiche n’existe pas encore</h1>
      <p className={`mt-6 max-w-xl ${BODY}`}>La bibliothèque ZOUN-MIN s’enrichit progressivement. Retrouvez l’ensemble des plantes documentées sur la page dédiée.</p>
      <div className={`mt-10 flex flex-wrap gap-3 ${INK}`}>
        <LinkDark to={zmHub()}>Voir toutes les plantes</LinkDark>
        <LinkOutline to={zmPath()}>Retour à ZOUN-MIN</LinkOutline>
      </div>
    </main>
  );
}
