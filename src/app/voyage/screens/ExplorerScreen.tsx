import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Search, Sparkles, Star, Leaf, MapPin, ChevronRight, Gift, Car, Plane, Bus, Ship,
  PiggyBank, RotateCcw, ShieldCheck, BookOpen, Ticket, Users, ConciergeBell, ExternalLink, Clock, Check, MessageCircle,
} from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { AFR } from '../images';
import { LIEUX, COLLECTIONS, INTENT_LABEL, Intent } from '../data';
import { EXPERIENCES, TESTIMONIALS, GUIDES } from '../voyageContent';
import { usePatientPreferences } from '../../components/useStoredState';
import {
  Container, Rail, SectionTitle, SubTitle, Serif, GreenButton, OutlineButton, CategoryCard, ListingCard,
  ValueCard, Stars, Footer, TagPill, fcfa, cx,
} from '../ui';

const HERO = AFR.marrakechRiad;

const INTENT_IMAGES: { id: Intent; image: string }[] = [
  { id: 'souffler', image: AFR.salyEmptyBeach },
  { id: 'nature', image: AFR.jungleHikers },
  { id: 'spa', image: AFR.spaBackMassage },
  { id: 'meditation', image: AFR.desertSunset },
  { id: 'detox', image: AFR.foodBowl },
  { id: 'famille', image: AFR.zanzibarChairs },
  { id: 'senior', image: AFR.riadGreenPool },
  { id: 'cure', image: AFR.spaOceanRoom },
];

const DEPARTS = ['Dakar', 'Abidjan', 'Casablanca', 'Nairobi', 'Paris'];
const MODES = [
  { id: 'car', label: 'Voiture', Icon: Car },
  { id: 'bus', label: 'Car / bus', Icon: Bus },
  { id: 'plane', label: 'Avion', Icon: Plane },
  { id: 'boat', label: 'Bateau', Icon: Ship },
] as const;

export default function ExplorerScreen() {
  const navigate = useNavigate();
  const { toggleSejourFavorite, isSejourFavorite } = usePatientPreferences();

  // Formulaire de recherche du héros
  const [mode, setMode] = useState<'know' | 'inspire'>('know');
  const [dest, setDest] = useState('');
  const [arrive, setArrive] = useState('');
  const [depart, setDepart] = useState('');
  const [guests, setGuests] = useState(2);
  const [from, setFrom] = useState('Dakar');
  const [envie, setEnvie] = useState<Intent>('souffler');

  // Bloc « Où s'évader à 2h de chez vous ? »
  const [escFrom, setEscFrom] = useState('Dakar');
  const [escMode, setEscMode] = useState<(typeof MODES)[number]['id']>('car');
  const [escHours, setEscHours] = useState(3);

  const [valueIdx, setValueIdx] = useState(0);

  const coupsDeCoeur = useMemo(() => [...LIEUX].sort((a, b) => b.rating - a.rating).slice(0, 8), []);
  const proches = LIEUX.filter((l) => l.country === 'Sénégal');
  const escapadeCount = escHours <= 2 ? Math.min(2, proches.length) : escHours <= 4 ? proches.length : proches.length + 3;

  const submitSearch = () => {
    if (mode === 'know') navigate(`/voyage-loisirs/recherche${dest.trim() ? `?q=${encodeURIComponent(dest.trim())}` : ''}`);
    else navigate(`/voyage-loisirs/recherche?intent=${envie}`);
  };

  const values = [
    { icon: <Star className="w-6 h-6 fill-gg-forest" />, title: <>+ de 18 000 nuits<br />réservées</>, text: '97 % de voyageurs satisfaits, sur plus de 3 400 avis vérifiés.' },
    { icon: <Leaf className="w-6 h-6 fill-gg-forest" />, title: <>Engagés pour<br />l’environnement</>, text: 'Des lieux sélectionnés pour leur sobriété et leur respect du vivant.' },
    { icon: <MapPin className="w-6 h-6 fill-gg-forest text-gg-mint" />, title: <>100 % local<br />et équitable</>, text: 'Vos réservations profitent directement aux hôtes et aux communautés.' },
  ];

  return (
    <div>
      {/* ================= HÉROS plein cadre ================= */}
      <section className="relative h-[calc(100svh-4rem)] lg:h-[100svh] min-h-[620px] max-h-[960px] overflow-hidden bg-gg-deep text-white">
        <ImageWithFallback src={HERO} alt="Patio d’un riad avec piscine et palmiers" loading="eager" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/55" />

        <div className="relative h-full flex flex-col pt-24 pb-8 lg:pb-10">
          <Container className="w-full flex-1 flex flex-col lg:items-center lg:justify-center lg:text-center">
            <h1 className="font-gg font-bold text-[52px] sm:text-[68px] lg:text-[84px] leading-[0.95] tracking-[-0.035em] drop-shadow-[0_2px_20px_rgb(0_0_0/0.25)]">
              Ressourcez-vous
              <br />
              en <Serif className="text-[1.06em]">terre africaine.</Serif>
            </h1>
            <p className="hidden sm:block mt-6 text-[17px] lg:text-[18px] text-white/95 max-w-xl lg:mx-auto">
              Une sélection de lieux authentiques pour se reposer vraiment, du Saloum à Zanzibar.
            </p>

            {/* Recherche */}
            <div className="mt-auto lg:mt-10 w-full lg:max-w-[960px]">
              <div role="tablist" className="grid grid-cols-2 w-full sm:inline-grid sm:w-auto p-1 rounded-full bg-white/80 backdrop-blur-md text-gg-forest text-[13px] sm:text-[14px] font-bold whitespace-nowrap">
                <button role="tab" aria-selected={mode === 'know'} onClick={() => setMode('know')} className={cx('h-9 px-3 sm:px-4 rounded-full transition', mode === 'know' ? 'bg-white shadow-sm' : 'opacity-80')}>
                  Je sais où je vais
                </button>
                <button role="tab" aria-selected={mode === 'inspire'} onClick={() => setMode('inspire')} className={cx('h-9 px-3 sm:px-4 rounded-full inline-flex items-center justify-center gap-1.5 transition', mode === 'inspire' ? 'bg-white shadow-sm' : 'opacity-80')}>
                  <Sparkles className="w-4 h-4" /> Je ne sais pas où aller
                </button>
              </div>

              <form
                onSubmit={(e) => { e.preventDefault(); submitSearch(); }}
                className="mt-2 flex items-center bg-white text-gg-ink rounded-full shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] p-1.5 lg:p-2 text-left"
              >
                {mode === 'know' ? (
                  <>
                    <label className="flex-1 min-w-0 flex items-center gap-2 pl-4 lg:pl-5">
                      <MapPin className="w-5 h-5 text-gg-muted lg:hidden flex-shrink-0" />
                      <span className="flex-1 min-w-0">
                        <span className="hidden lg:block text-[13px] font-bold text-gg-forest">Destination</span>
                        <input value={dest} onChange={(e) => setDest(e.target.value)} placeholder="Où voulez-vous aller ?" aria-label="Destination" className="w-full bg-transparent outline-none text-[15px] lg:text-[14px] placeholder:text-gg-muted" />
                      </span>
                    </label>
                    <Field label="Arrivée" className="hidden lg:block">
                      <DateInput value={arrive} onChange={setArrive} placeholder="De quand ?" label="Date d’arrivée" />
                    </Field>
                    <Field label="Départ" className="hidden lg:block">
                      <DateInput value={depart} onChange={setDepart} placeholder="À quand ?" label="Date de départ" min={arrive} />
                    </Field>
                    <Field label="Voyageurs" className="hidden lg:block">
                      <select value={guests} onChange={(e) => setGuests(+e.target.value)} aria-label="Voyageurs" className="w-full bg-transparent outline-none text-[14px] text-gg-ink">
                        {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} voyageur{n > 1 ? 's' : ''}</option>)}
                      </select>
                    </Field>
                  </>
                ) : (
                  <>
                    <Field first label="D’où partez-vous ?" className="hidden lg:block">
                      <select value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Ville de départ" className="w-full bg-transparent outline-none text-[14px]">
                        {DEPARTS.map((d) => <option key={d}>{d}</option>)}
                      </select>
                    </Field>
                    <label className="flex-1 min-w-0 pl-4 lg:pl-0 lg:border-l lg:border-gg-line lg:px-5">
                      <span className="hidden lg:block text-[13px] font-bold text-gg-forest">Envie de…</span>
                      <select value={envie} onChange={(e) => setEnvie(e.target.value as Intent)} aria-label="Votre envie" className="w-full bg-transparent outline-none text-[15px] lg:text-[14px]">
                        {INTENT_IMAGES.map((i) => <option key={i.id} value={i.id}>{INTENT_LABEL[i.id]}</option>)}
                      </select>
                    </label>
                  </>
                )}
                <button type="submit" aria-label="Découvrir" className="flex-shrink-0 w-11 h-11 lg:w-auto lg:h-12 lg:px-6 rounded-full bg-gg-green hover:bg-gg-green-hover text-white inline-flex items-center justify-center gap-2 font-bold text-[16px] transition">
                  {mode === 'know' ? <Search className="w-5 h-5" strokeWidth={2.6} /> : <Sparkles className="w-5 h-5" />}
                  <span className="hidden lg:inline">{mode === 'know' ? 'Découvrir' : 'Inspirez-moi'}</span>
                </button>
              </form>

              <div className="lg:hidden mt-4 grid gap-2">
                <button onClick={() => navigate('/voyage-loisirs/recherche')} className="h-12 rounded-full bg-gg-mint-soft text-gg-forest text-[15px] font-bold">Découvrir toute notre sélection</button>
                <button onClick={() => navigate('/voyage-loisirs/avantages')} className="h-10 inline-flex items-center justify-center gap-2 text-[15px] font-bold"><Gift className="w-4 h-4" /> Offrir une carte cadeau</button>
              </div>
            </div>
          </Container>

          <div className="hidden lg:flex absolute inset-x-0 bottom-5 px-6 items-end justify-between text-[13px]">
            <span className="inline-flex items-center gap-2 h-10 px-3 rounded-[8px] bg-black/80 border border-white/40 font-bold">
              <span className="w-5 h-5 rounded-full bg-gg-sun" /> Une sélection HEALTHY PAGE
            </span>
            <span className="font-medium">Pépite HEALTHY PAGE à Marrakech</span>
          </div>
        </div>
      </section>

      {/* ================= Valeurs ================= */}
      <section className="pt-20 lg:pt-24">
        <Container>
          <div className="hidden md:grid grid-cols-3 gap-4 max-w-[960px] mx-auto">
            {values.map((v, i) => <ValueCard key={i} icon={v.icon} title={v.title} text={v.text} />)}
          </div>
          <div className="md:hidden">
            <div
              className="gg-rail flex overflow-x-auto snap-x snap-mandatory -mx-5 px-5 gap-3"
              onScroll={(e) => {
                const el = e.currentTarget;
                setValueIdx(Math.round(el.scrollLeft / (el.clientWidth * 0.86)));
              }}
            >
              {values.map((v, i) => <ValueCard key={i} icon={v.icon} title={v.title} text={v.text} className="flex-shrink-0 w-[86%] snap-center" />)}
            </div>
            <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
              {values.map((_, i) => <span key={i} className={cx('w-1.5 h-1.5 rounded-full transition', i === valueIdx ? 'bg-gg-muted' : 'bg-gg-line')} />)}
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <GreenButton className="w-full sm:w-auto h-14 sm:h-12 text-[16px]" onClick={() => navigate('/voyage-loisirs/recherche')}>Je choisis mon séjour</GreenButton>
          </div>
        </Container>
      </section>

      {/* ================= Des pépites pour tous les goûts ================= */}
      <section className="pt-24">
        <Container>
          <SectionTitle>Des pépites <Serif>pour tous les goûts</Serif></SectionTitle>
          <SubTitle className="mt-10 mb-5">Vivez des expériences uniques et ressourçantes</SubTitle>
        </Container>
        <Rail>
          {INTENT_IMAGES.map((i) => (
            <CategoryCard key={i.id} image={i.image} label={INTENT_LABEL[i.id]} onClick={() => navigate(`/voyage-loisirs/recherche?intent=${i.id}`)} />
          ))}
        </Rail>

        <Container><SubTitle className="mt-12 mb-5">Trouvez le séjour bien-être qui vous convient</SubTitle></Container>
        <Rail>
          {COLLECTIONS.map((c) => (
            <CategoryCard key={c.id} image={c.cover} label={c.title} onClick={() => navigate(`/voyage-loisirs/collection/${c.id}`)} />
          ))}
        </Rail>

        <Container><SubTitle className="mt-12 mb-5">Explorez l’Afrique autrement</SubTitle></Container>
        <Rail>
          {GUIDES.map((g) => (
            <CategoryCard key={g.country} image={AFR[g.hero]} label={g.country} onClick={() => navigate(`/voyage-loisirs/guide/${encodeURIComponent(g.country)}`)} />
          ))}
        </Rail>
      </section>

      {/* ================= Coups de cœur ================= */}
      <section className="pt-24">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <SectionTitle>Nos coups de cœur <Serif>à découvrir</Serif></SectionTitle>
            <button onClick={() => navigate('/voyage-loisirs/recherche')} className="hidden sm:inline-flex items-center gap-1 text-[15px] font-bold text-gg-forest hover:underline underline-offset-4 flex-shrink-0">
              Tous les lieux <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-10 gg-rail flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 overflow-x-auto sm:overflow-visible snap-x -mx-5 px-5 sm:mx-0 sm:px-0">
            {coupsDeCoeur.map((l, i) => (
              <ListingCard
                key={l.id}
                className="flex-shrink-0 w-[78vw] max-w-[300px] sm:w-auto sm:max-w-none snap-start"
                image={AFR[l.hero]}
                name={l.name}
                region={`${l.region}, ${l.country}`}
                rating={l.rating}
                price={l.pricePerNight}
                badge={i < 2 ? 'Coup de cœur' : undefined}
                fav={isSejourFavorite(l.id)}
                onFav={() => toggleSejourFavorite(l.id)}
                onClick={() => navigate(`/voyage-loisirs/lieu/${l.id}`)}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* ================= Où s'évader à 2h de chez vous ? ================= */}
      <section className="pt-24 lg:pt-32">
        <Container className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <SectionTitle>Où s’évader <Serif>à quelques heures de chez vous ?</Serif></SectionTitle>
            <p className="mt-8 text-[17px] leading-relaxed text-gg-text max-w-md">
              Découvrez des coins insoupçonnés à deux pas de chez vous, accessibles en voiture, en car ou en pirogue. Indiquez votre point de départ, vos préférences de transport, et on s’occupe du reste !
            </p>
            <p className="mt-5 text-[17px] text-gg-text">Une nouvelle façon de trouver l’inspiration.</p>
            <GreenButton className="mt-8" icon={<Sparkles className="w-4 h-4" />} onClick={() => navigate(`/voyage-loisirs/recherche?q=${encodeURIComponent(escFrom === 'Dakar' ? 'Sénégal' : '')}`)}>
              Trouver votre prochaine destination
            </GreenButton>
          </div>
          <div className="order-1 lg:order-2 relative aspect-[4/5] sm:aspect-[4/3.4] lg:aspect-square overflow-hidden bg-gg-mist">
            <ImageWithFallback src={AFR.riadWhite} alt="Piscine face à l’Atlas" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-[12%] w-[80%] sm:w-[52%] max-w-[300px] bg-white rounded-[18px] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.45)] p-5 flex flex-col">
              <div className="text-[16px] font-bold text-gg-forest">D’où partez-vous ?</div>
              <select value={escFrom} onChange={(e) => setEscFrom(e.target.value)} aria-label="Ville de départ" className="mt-2 h-10 px-3 rounded-[8px] border border-gg-line text-[13px] text-gg-text bg-white outline-none focus:border-gg-green">
                {DEPARTS.map((d) => <option key={d}>{d}</option>)}
              </select>
              <div className="mt-5 text-[16px] font-bold text-gg-forest">Comment partez-vous ?</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {MODES.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setEscMode(m.id)}
                    aria-pressed={escMode === m.id}
                    className={cx('h-9 px-2.5 rounded-[8px] border text-[12px] inline-flex items-center gap-1.5 transition', escMode === m.id ? 'border-gg-green bg-gg-mint-soft text-gg-forest font-bold' : 'border-gg-line text-gg-text')}
                  >
                    <m.Icon className="w-3.5 h-3.5" /> {m.label}
                  </button>
                ))}
              </div>
              <div className="mt-5 text-[16px] font-bold text-gg-forest">Quel temps de trajet ?</div>
              <input type="range" min={1} max={8} value={escHours} onChange={(e) => setEscHours(+e.target.value)} aria-label="Temps de trajet maximum" className="mt-3 w-full" />
              <div className="mt-1 flex justify-between text-[12px] text-gg-text"><span>30 min</span><span className="font-bold text-gg-forest">{escHours} h</span></div>
              <div className="mt-4 text-[12px] text-gg-green font-bold inline-flex items-center gap-1"><Check className="w-3.5 h-3.5" /> {escapadeCount} lieux accessibles</div>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= Offrir un séjour (section forêt) ================= */}
      <section className="mt-24 lg:mt-32 bg-gg-deep text-[#f0fdf4]">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center lg:py-20 lg:px-10">
          <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden">
            <ImageWithFallback src={AFR.jungleFallenTree} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] -rotate-[4deg] bg-white p-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
              <div className="relative aspect-[3/2] overflow-hidden">
                <ImageWithFallback src={AFR.saloumPirogue} alt="Carte postale : pirogues du Saloum" className="w-full h-full object-cover" />
                <div className="absolute right-3 bottom-2 text-right text-white drop-shadow">
                  <div className="font-gg-serif italic text-[18px] sm:text-[22px] leading-none">La case du Saloum</div>
                  <div className="text-[10px] sm:text-[11px] mt-0.5">Sine-Saloum, Sénégal</div>
                </div>
              </div>
            </div>
          </div>
          <div className="px-5 sm:px-10 lg:px-0 pb-14 lg:pb-0">
            <SectionTitle light>Offrez un séjour <Serif className="whitespace-nowrap">bien-être</Serif></SectionTitle>
            <dl className="mt-8 space-y-5 text-[16px]">
              <div><dt className="font-bold">Laissez le choix</dt><dd className="text-[#f0fdf4]/90">Valable sur tous nos lieux, avec ou sans dates.</dd></div>
              <div><dt className="font-bold">Un cadeau qui plaît…</dt><dd className="text-[#f0fdf4]/90">Des séjours notés 4,8/5 par plus de 3 400 voyageurs.</dd></div>
              <div><dt className="font-bold">Et qui a du sens !</dt><dd className="text-[#f0fdf4]/90">Éco-responsable et 100 % au bénéfice des hôtes locaux.</dd></div>
            </dl>
            <div className="mt-8 inline-flex flex-col items-center">
              <button onClick={() => navigate('/voyage-loisirs/avantages')} className="h-12 px-8 rounded-full border border-[#f0fdf4] text-[16px] font-bold hover:bg-white/10 transition">Offrir un séjour</button>
              <span className="mt-2 ml-10 font-gg-serif italic text-[15px] inline-flex items-center gap-1.5">
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden><path d="M16 12C10 11 5 8 2 2m0 0 .5 5M2 2l5 .5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Montant libre !
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Témoignages ================= */}
      <section className="pt-24">
        <Container>
          <SectionTitle>Des témoignages qui donnent <br className="hidden sm:block" />envie de <Serif>faire ses valises</Serif></SectionTitle>
          <div className="mt-8 flex items-center gap-2 text-[15px] text-gg-text">
            <Stars value={5} size="w-5 h-5" />
            <span className="font-gg-serif italic text-[30px] leading-none text-gg-forest ml-1">4,8</span>
            <span>/ 5 · Basé sur 3 412 avis</span>
          </div>
        </Container>
        <Rail className="mt-8">
          {TESTIMONIALS.map((t, i) => {
            const lieu = LIEUX[i % LIEUX.length];
            return (
              <article key={t.id} className="flex-shrink-0 snap-start w-[82vw] max-w-[340px] sm:w-[340px] bg-white rounded-[4px] shadow-[0_2px_14px_-4px_rgb(0_0_0/0.15)] overflow-hidden">
                <div className="relative aspect-[16/10] bg-gg-mist">
                  <ImageWithFallback src={AFR[lieu.hero]} alt={t.lieu} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute left-4 bottom-3 font-gg-serif italic text-[22px] text-white leading-none">{t.lieu}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <ImageWithFallback src={AFR[t.avatar]} alt={t.name} className="w-11 h-11 rounded-full object-cover bg-gg-mist" />
                    <span className="flex-1 font-bold text-[15px] text-gg-ink">{t.name}</span>
                    <span className="inline-flex items-baseline gap-1 text-gg-forest">
                      <span className="font-gg-serif italic text-[26px] leading-none">{t.rating}</span>
                      <span className="text-[13px] text-gg-muted">/ 5</span>
                      <Star className="w-4 h-4 text-gg-star fill-gg-star self-center" />
                    </span>
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed text-gg-text line-clamp-5">{t.quote}</p>
                </div>
              </article>
            );
          })}
        </Rail>
        <Container className="mt-10 flex flex-col items-center gap-6">
          <button onClick={() => navigate('/voyage-loisirs/communaute')} className="inline-flex items-center gap-1 text-[16px] font-bold text-gg-ink hover:underline underline-offset-4">
            Tous vos avis, vraiment tous <ChevronRight className="w-4 h-4" />
          </button>
          <GreenButton className="w-full sm:w-auto sm:px-10" onClick={() => navigate('/voyage-loisirs/recherche')}>Partir se ressourcer</GreenButton>
        </Container>
      </section>

      {/* ================= Expériences ================= */}
      <section className="pt-24">
        <Container>
          <SectionTitle>Des expériences <Serif>à vivre sur place</Serif></SectionTitle>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
            {EXPERIENCES.slice(0, 3).map((e) => (
              <button key={e.id} onClick={() => navigate('/voyage-loisirs/experiences')} className="group text-left">
                <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden bg-gg-mist">
                  <ImageWithFallback src={AFR[e.hero]} alt={e.title} className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="mt-3 flex items-center gap-2"><TagPill>{e.category}</TagPill><span className="text-[13px] text-gg-muted">{e.country}</span></div>
                <h3 className="mt-2 text-[18px] font-bold leading-snug text-gg-ink">{e.title}</h3>
                <p className="mt-1 text-[14px] text-gg-text inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {e.durationHours} h</span>
                  <span><b className="text-gg-ink">{fcfa(e.pricePerPerson)}</b> / pers.</span>
                </p>
              </button>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <OutlineButton onClick={() => navigate('/voyage-loisirs/experiences')}>Voir toutes les expériences</OutlineButton>
          </div>
        </Container>
      </section>

      {/* ================= Conciergerie (bloc app) ================= */}
      <section className="pt-24 lg:pt-32">
        <Container className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative aspect-square max-w-[520px] w-full mx-auto">
            <div className="absolute inset-[8%] bg-gg-mist" />
            <div className="absolute left-[6%] top-[12%] w-[56%] -rotate-[8deg] rounded-[26px] bg-white shadow-[0_30px_60px_-24px_rgb(0_0_0/0.45)] p-3 border-[6px] border-gg-ink">
              <div className="aspect-[4/3] rounded-[14px] overflow-hidden"><ImageWithFallback src={AFR.zanzibarResort} alt="" className="w-full h-full object-cover" /></div>
              <div className="mt-3 text-[13px] font-bold text-gg-ink">Zanzibar Stone House</div>
              <div className="text-[11px] text-gg-muted">12 → 16 nov. · 2 voyageurs</div>
              <div className="mt-2 h-7 rounded-full bg-gg-mint-soft text-gg-forest text-[11px] font-bold inline-flex items-center px-3 gap-1"><Check className="w-3 h-3" /> Réservation confirmée</div>
            </div>
            <div className="absolute right-[4%] bottom-[10%] w-[58%] rotate-[6deg] rounded-[26px] bg-white shadow-[0_30px_60px_-24px_rgb(0_0_0/0.45)] p-4 border-[6px] border-gg-ink space-y-2.5">
              <div className="flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-gg-forest text-white flex items-center justify-center"><ConciergeBell className="w-3.5 h-3.5" /></span><span className="text-[12px] font-bold">Votre concierge</span></div>
              <div className="rounded-[12px] rounded-tl-[4px] bg-gg-mist px-3 py-2 text-[12px] text-gg-text">Bonjour ! Votre transfert depuis l’aéroport est réservé pour 14 h 30.</div>
              <div className="ml-auto w-fit rounded-[12px] rounded-tr-[4px] bg-gg-green text-white px-3 py-2 text-[12px]">Parfait, merci 🙏</div>
            </div>
            <div className="absolute right-[2%] top-[4%] h-10 pl-2 pr-3 rounded-[12px] bg-white/95 shadow-lg flex items-center gap-2 text-[11px]">
              <span className="w-6 h-6 rounded-[6px] bg-gg-forest text-white flex items-center justify-center"><MessageCircle className="w-3.5 h-3.5" /></span>
              <span><b>Nouveau message</b> · Maintenant</span>
            </div>
          </div>
          <div>
            <SectionTitle>On s’occupe <Serif>de tout ?</Serif></SectionTitle>
            <p className="mt-8 text-[17px] leading-relaxed text-gg-text max-w-md">
              Vols, transferts, expériences privées, échanges avec vos hôtes : notre conciergerie organise votre séjour de A à Z, avec une assistance 24/7. Déjà plus de 2 000 voyages sur-mesure.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GreenButton icon={<ConciergeBell className="w-4 h-4" />} onClick={() => navigate('/voyage-loisirs/conciergerie')}>Parler à un concierge</GreenButton>
              <OutlineButton className="h-12 rounded-full px-6" icon={<MessageCircle className="w-4 h-4" />} onClick={() => navigate('/voyage-loisirs/messages')}>Messagerie</OutlineButton>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= Réserver les yeux fermés ================= */}
      <section className="pt-24 lg:pt-32">
        <Container>
          <SectionTitle className="sm:text-center">Vous pouvez réserver <Serif>les yeux fermés</Serif></SectionTitle>
          <div className="mt-12 grid sm:grid-cols-3 gap-4 max-w-[960px] mx-auto">
            <ValueCard icon={<PiggyBank className="w-6 h-6" />} title={<>Mobile money<br />en 3 fois</>} />
            <ValueCard icon={<RotateCcw className="w-6 h-6" />} title={<>Annulation<br />gratuite</>} />
            <ValueCard icon={<ShieldCheck className="w-6 h-6" />} title={<>Simple, rapide<br />& sécurisé</>} />
          </div>
          <div className="mt-10 flex justify-center">
            <button onClick={() => navigate('/voyage-loisirs/communaute')} className="inline-flex items-center gap-2 text-[15px] font-bold text-gg-ink hover:underline underline-offset-4">
              Voir tous les avis de la communauté <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </Container>
      </section>

      {/* ================= Préparer son séjour ================= */}
      <section className="pt-24">
        <Container>
          <SubTitle>Pour préparer votre séjour</SubTitle>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { Icon: BookOpen, label: 'Guides pays', sub: 'Visa, climat, étiquette', to: '/voyage-loisirs/guides' },
              { Icon: Ticket, label: 'Événements', sub: 'Festivals & retraites', to: '/voyage-loisirs/evenements' },
              { Icon: Users, label: 'Communauté', sub: 'Avis & témoignages', to: '/voyage-loisirs/communaute' },
              { Icon: ConciergeBell, label: 'Conciergerie', sub: 'Voyage sur-mesure', to: '/voyage-loisirs/conciergerie' },
            ].map(({ Icon, label, sub, to }) => (
              <button key={label} onClick={() => navigate(to)} className="group text-left rounded-[6px] bg-gg-mist p-5 hover:bg-gg-mint-soft transition">
                <span className="w-11 h-11 rounded-full bg-gg-mint text-gg-forest flex items-center justify-center"><Icon className="w-5 h-5" /></span>
                <div className="mt-4 text-[17px] font-bold text-gg-forest inline-flex items-center gap-1">{label} <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" /></div>
                <div className="text-[13px] text-gg-text">{sub}</div>
              </button>
            ))}
          </div>
        </Container>
      </section>

      <Footer
        accordions={[
          { title: 'Séjours', links: INTENT_IMAGES.map((i) => ({ label: INTENT_LABEL[i.id], to: `/voyage-loisirs/recherche?intent=${i.id}` })) },
          { title: 'Destinations', links: GUIDES.map((g) => ({ label: g.country, to: `/voyage-loisirs/guide/${encodeURIComponent(g.country)}` })) },
          { title: 'Collections', links: COLLECTIONS.map((c) => ({ label: c.title, to: `/voyage-loisirs/collection/${c.id}` })) },
        ]}
      />
    </div>
  );
}

function Field({ label, children, className, first }: { label: string; children: React.ReactNode; className?: string; first?: boolean }) {
  return (
    <label className={cx('flex-1 min-w-0 px-5', !first && 'border-l border-gg-line', className)}>
      <span className="block text-[13px] font-bold text-gg-forest">{label}</span>
      {children}
    </label>
  );
}

function DateInput({ value, onChange, placeholder, label, min }: { value: string; onChange: (v: string) => void; placeholder: string; label: string; min?: string }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={focused || value ? 'date' : 'text'}
      value={value}
      min={min || undefined}
      placeholder={placeholder}
      aria-label={label}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-transparent outline-none text-[14px] text-gg-ink placeholder:text-gg-muted"
    />
  );
}
