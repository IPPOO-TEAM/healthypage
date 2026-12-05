import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  MoveRight, Search, X, Leaf, Sprout, Flower2, TreeDeciduous, Sun, Feather, BookOpen, ScrollText,
  FlaskConical, Handshake, Scale, Coffee, Nut,
} from 'lucide-react';
import { LandingNav } from '../components/LandingNav';
import { LandingFooter } from '../components/LandingFooter';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  tone, FONT, MUTED, LINE, H2, H3, LEAD, BODY, IMG_BG, pad,
  Eyebrow, LinkOutline, FloatStyle, Watermarks, marksFrom,
} from './zounmin/ui';
import type { Mark } from './zounmin/ui';
import { MED_PLANTS, REGIONS, LEVELS } from './zounmin/medicinales';
import type { Region, Level } from './zounmin/medicinales';
import { EvidenceLegend } from './zounmin/evidence';

/* ==========================================================================
   ZOUN-MIN — « Médecines douces africaines »
   Page d’accueil des fiches plantes : héros typographique façon Cosentino,
   filtres par région, recherche, grille de toutes les plantes, lecture des niveaux
   de preuve et charte éthique.
   ========================================================================== */

const HUB = '/zoun-min/plantes-medicinales';

const HERO_MARKS: Mark[] = [
  { I: TreeDeciduous, c: '-top-16 -right-16 w-[26rem] h-[26rem] rotate-6', mobile: true },
  { I: Leaf, c: '-bottom-14 -left-12 w-[18rem] h-[18rem] -rotate-12', mobile: true },
  { I: Flower2, c: 'top-[18%] left-[38%] w-24 h-24 rotate-12' },
  { I: Coffee, c: 'bottom-[16%] right-[34%] w-28 h-28 -rotate-6' },
  { I: Nut, c: 'top-[60%] left-[8%] w-20 h-20 rotate-12' },
  { I: Sprout, c: 'top-12 left-[6%] w-24 h-24 -rotate-12' },
];

export default function ZounMinPlantesScreen({ onStart }: { onStart: () => void }) {
  const [region, setRegion] = useState<Region | 'Toutes'>('Toutes');
  const [query, setQuery] = useState('');

  useEffect(() => { document.title = 'Médecines douces africaines — Plantes traditionnelles | ZOUN-MIN'; }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MED_PLANTS.filter((p) =>
      (region === 'Toutes' || p.regions.includes(region)) &&
      (!q || [p.name, p.latin, p.family, p.tagline, ...p.vernacular].some((v) => v.toLowerCase().includes(q))),
    );
  }, [region, query]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className={`relative min-h-screen ${tone('lin')} overflow-x-clip ${FONT} selection:bg-[#f2e56f] selection:text-[#2b2b2a]`}>
      <FloatStyle />
      <LandingNav onStart={onStart} />

      {/* Fil d’Ariane */}
      <nav aria-label="Fil d’Ariane" className={`sticky top-14 sm:top-16 z-20 bg-[#f5f1e8]/95 backdrop-blur border-b ${LINE}`}>
        <ol className="max-w-[1440px] mx-auto px-5 sm:px-10 h-12 flex items-center gap-2 text-[13px]">
          <li className="whitespace-nowrap"><Link to="/zoun-min" className="hover:underline underline-offset-4">ZOUN-MIN</Link></li>
          <li aria-hidden className={MUTED}>/</li>
          <li className="font-semibold truncate" aria-current="page">Médecines douces africaines</li>
        </ol>
      </nav>

      {/* ---------- Héros typographique ---------- */}
      <section className={`relative isolate ${tone('foret')}`}>
        <Watermarks marks={HERO_MARKS} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-14 sm:pt-20 pb-16 sm:pb-24 grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <Eyebrow>ZOUN-MIN · Pharmacopée africaine</Eyebrow>
            <h1 className="mt-6 uppercase font-extralight leading-[0.94] tracking-[-0.015em] text-[3rem] sm:text-7xl lg:text-[6.2rem]">
              <span className="block">Médecines</span>
              <span className="block">douces</span>
              <span className="block opacity-55">africaines</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className={LEAD}>Des plantes de grandes vertus, des savoirs ancestraux et des histoires transmises de génération en génération.</p>
            <p className={`mt-4 ${BODY}`}>
              Du kinkéliba des matins sahéliens au rooibos du Cederberg, de l’arganier marocain à la centella de Madagascar, découvrez {MED_PLANTS.length} plantes de la pharmacopée traditionnelle africaine : leur histoire, leurs usages, leurs préparations, ce qu’en dit la recherche et les précautions à connaître.
            </p>
            <dl className={`mt-8 grid grid-cols-3 border-t ${LINE}`}>
              {[
                { v: pad(MED_PLANTS.length), l: 'plantes documentées' },
                { v: pad(REGIONS.length), l: 'grandes régions' },
                { v: pad(Object.keys(LEVELS).length), l: 'niveaux de preuve' },
              ].map((s) => (
                <div key={s.l} className="pt-5">
                  <dt className="sr-only">{s.l}</dt>
                  <dd className="font-extralight text-4xl sm:text-5xl tabular-nums leading-none">{s.v}</dd>
                  <dd className={`mt-2 text-xs ${MUTED}`}>{s.l}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => go('plantes')} className="group inline-flex items-center gap-4 bg-[var(--ink)] hover:opacity-85 px-5 py-3 text-sm text-[var(--paper)] transition-colors">
                Découvrir les plantes <MoveRight strokeWidth={1.25} className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={() => go('lecture')} className="group inline-flex items-center gap-4 border border-[var(--ink)] px-5 py-3 text-sm hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors">
                Comment lire nos fiches <MoveRight strokeWidth={1.25} className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Les plantes ---------- */}
      <section id="plantes" className="relative isolate scroll-mt-28">
        <Watermarks marks={marksFrom([Leaf, Sprout, Flower2, Sun], 'b')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <Eyebrow>La collection</Eyebrow>
              <h2 className={`mt-4 ${H2}`}>Douze plantes, douze histoires</h2>
            </div>
            <p className={`lg:col-span-6 ${BODY}`}>Chaque fiche réunit l’histoire de la plante, ses atouts assortis de leur niveau de preuve, ses cas d’usage, ses préparations traditionnelles, l’état de la recherche et les précautions d’usage, illustrés par des photographies de l’espèce.</p>
          </div>

          <div className={`mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b ${LINE}`}>
            <div role="tablist" aria-label="Filtrer par région" className="flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {(['Toutes', ...REGIONS] as const).map((r) => (
                <button
                  key={r}
                  role="tab"
                  aria-selected={region === r}
                  onClick={() => setRegion(r)}
                  className={`shrink-0 pb-3.5 -mb-px border-b text-[15px] transition-colors ${region === r ? 'border-[var(--ink)]' : `border-transparent ${MUTED} hover:text-[var(--ink)]`}`}
                >
                  {r === 'Toutes' ? 'Toutes les régions' : r}
                  <sup className="ml-1 text-[11px] tabular-nums opacity-60">{r === 'Toutes' ? MED_PLANTS.length : MED_PLANTS.filter((p) => p.regions.includes(r)).length}</sup>
                </button>
              ))}
            </div>
            <label className="relative lg:w-96 mb-4">
              <span className="sr-only">Rechercher une plante</span>
              <Search strokeWidth={1.5} className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${MUTED}`} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nom, nom scientifique, nom local…"
                className="w-full h-12 pl-11 pr-10 bg-white/80 text-[15px] placeholder:text-[color-mix(in_srgb,var(--ink)_45%,transparent)] outline-none focus:ring-1 focus:ring-[var(--ink)]"
              />
              {query && (
                <button onClick={() => setQuery('')} aria-label="Effacer la recherche" className="absolute right-3 top-1/2 -translate-y-1/2 p-1">
                  <X strokeWidth={1.5} className="w-4 h-4" />
                </button>
              )}
            </label>
          </div>
          <p className={`mt-4 text-sm ${MUTED}`} aria-live="polite">{list.length} plante{list.length > 1 ? 's' : ''}</p>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {list.map((p) => {
              const k = MED_PLANTS.indexOf(p);
              const levels = Array.from(new Set(p.benefits.map((b) => b.level))) as Level[];
              return (
                <Link key={p.slug} to={`${HUB}/${p.slug}`} className="group flex flex-col animate-in fade-in duration-500">
                  <div className={`relative aspect-[4/3] overflow-hidden ${IMG_BG}`}>
                    <ImageWithFallback src={p.hero.src.replace('/1920px-', '/960px-').replace('w=1800', 'w=900')} alt={p.hero.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                    <span className="absolute top-4 left-4 text-sm tabular-nums text-white drop-shadow">{pad(k + 1)}</span>
                  </div>
                  <div className={`${tone(p.tone)} flex-1 p-6 flex flex-col`}>
                    <p className="text-[11px] uppercase tracking-[0.16em] opacity-75">{p.regions.join(' · ')}</p>
                    <h3 className="mt-4 uppercase font-light text-[1.9rem] leading-none">{p.name}</h3>
                    <p className="mt-2 text-sm italic opacity-80">{p.latin}</p>
                    <p className="mt-4 text-[15px] leading-relaxed opacity-90 line-clamp-2">{p.tagline}</p>
                    <div className="mt-auto pt-6 flex items-center justify-between gap-4">
                      <span className="flex items-center gap-1.5" aria-label={`Niveaux de preuve : ${levels.map((l) => LEVELS[l].label).join(', ')}`}>
                        {levels.map((l) => <span key={l} title={LEVELS[l].label} className={`w-2.5 h-2.5 rounded-full ring-1 ring-white/40 ${LEVELS[l].dot}`} />)}
                      </span>
                      <span className="inline-flex items-center gap-3 text-sm border-b border-current pb-1">Lire la fiche <MoveRight strokeWidth={1.25} className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
                    </div>
                  </div>
                </Link>
              );
            })}
            {list.length === 0 && (
              <p className={`sm:col-span-2 lg:col-span-3 py-14 text-center text-[15px] ${MUTED}`}>Aucune plante ne correspond à votre recherche pour le moment.</p>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Lire les fiches ---------- */}
      <section id="lecture" className={`relative isolate scroll-mt-28 ${tone('lichen')}`}>
        <Watermarks marks={marksFrom([FlaskConical, BookOpen, ScrollText, Leaf], 'a')} />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-4">
              <Eyebrow>Mode d’emploi</Eyebrow>
              <h2 className={`mt-4 ${H2}`}>Comment lire nos fiches</h2>
            </div>
            <p className={`lg:col-span-4 ${LEAD}`}>Un savoir traditionnel n’est pas une preuve scientifique, et un résultat de laboratoire n’est pas un traitement.</p>
            <p className={`lg:col-span-4 ${BODY}`}>Pour rester fidèles aux savoirs comme à la science, chaque atout présenté dans nos fiches est associé à un niveau de preuve. Les préparations médicinales sont décrites à titre documentaire, et chaque fiche se termine par ses précautions et contre-indications.</p>
          </div>
          <div className="mt-12"><EvidenceLegend /></div>
        </div>
      </section>

      {/* ---------- Charte ---------- */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-2 gap-4">
        <div className={`relative isolate ${tone('indigo')} p-6 sm:p-12`}>
          <Watermarks marks={marksFrom([Handshake, Feather, Scale], 'panel')} />
          <Eyebrow>Notre charte</Eyebrow>
          <h2 className={`mt-4 ${H3}`}>Respecter les savoirs et ceux qui les portent</h2>
          <div className={`mt-6 space-y-4 ${BODY}`}>
            <p>Les savoirs présentés ici appartiennent d’abord aux communautés qui les ont développés et transmis. ZOUN-MIN les documente avec leur consentement préalable, libre et éclairé, et reconnaît les détenteurs de savoirs selon leurs souhaits.</p>
            <p>Toute valorisation s’inscrit dans un partage juste et équitable des avantages, conformément au Protocole de Nagoya. Plusieurs fiches — rooibos, umckaloabo, griffe du diable — racontent pourquoi ce principe est essentiel.</p>
          </div>
        </div>
        <div className={`relative isolate ${tone('terre')} p-6 sm:p-12 flex flex-col justify-between gap-8`}>
          <Watermarks marks={marksFrom([Leaf, Sprout, Sun], 'panel')} />
          <div>
            <Eyebrow>Avertissement</Eyebrow>
            <h2 className={`mt-4 ${H3}`}>S’informer n’est pas se soigner</h2>
            <p className={`mt-6 ${BODY}`}>Ces fiches ont une vocation culturelle, éducative et documentaire. Elles ne remplacent ni un diagnostic ni un traitement. En cas de symptôme, de grossesse, d’allaitement, de maladie chronique ou de traitement en cours, demandez toujours l’avis d’un professionnel de santé avant d’utiliser une plante.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkOutline to="/zoun-min#rejoindre">Contribuer à la bibliothèque</LinkOutline>
            <LinkOutline to="/zoun-min">Retour à ZOUN-MIN</LinkOutline>
          </div>
        </div>
      </section>

      <LandingFooter accent="slate" onStart={onStart} />
    </div>
  );
}
