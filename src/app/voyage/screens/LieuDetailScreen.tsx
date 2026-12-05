import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import {
  ArrowLeft, Heart, Share2, Star, Wind, Wifi, Coffee, Utensils, Sparkles, Trees, Bath, Bed, Calendar,
  Images, X, ChevronLeft, ChevronRight, Gift, Leaf, HeartHandshake, MapPin, Wallet, Car, ExternalLink, TreeDeciduous,
  Waves, Sun, ParkingCircle, BookOpen, Flower2,
} from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { AFR } from '../images';
import { LIEUX } from '../data';
import { TESTIMONIALS } from '../voyageContent';
import { BookingCalendar } from '../../components/BookingCalendar';
import { usePatientPreferences } from '../../components/useStoredState';
import { Container, GreenButton, OutlineButton, TagPill, fcfa, cx } from '../ui';

const AROUND = [
  'Marche méditative au lever du soleil',
  'Excursion en pirogue',
  'Atelier cuisine locale équilibrée',
  'Visite culturelle guidée',
];

const CRITERIA = [
  { label: 'Propreté', Icon: Sparkles, delta: 0 },
  { label: 'Éco-responsabilité', Icon: Leaf, delta: -0.1 },
  { label: 'Accueil', Icon: HeartHandshake, delta: 0 },
  { label: 'Confort', Icon: Bed, delta: -0.2 },
  { label: 'Localisation', Icon: MapPin, delta: -0.1 },
  { label: 'Qualité-prix', Icon: Wallet, delta: -0.3 },
];

export default function LieuDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lieu = useMemo(() => LIEUX.find((l) => l.id === id) ?? LIEUX[0], [id]);
  const { isSejourFavorite, toggleSejourFavorite, update } = usePatientPreferences();
  const fav = isSejourFavorite(lieu.id);
  const allImages = [lieu.hero, ...lieu.gallery];

  const [showCalendar, setShowCalendar] = useState(false);
  const [slide, setSlide] = useState(0);
  const [gallery, setGallery] = useState(false);
  const [readMore, setReadMore] = useState(false);
  const [guests, setGuests] = useState(2);

  const idx = LIEUX.findIndex((l) => l.id === lieu.id);
  const reviews = [TESTIMONIALS[idx % TESTIMONIALS.length], TESTIMONIALS[(idx + 1) % TESTIMONIALS.length]];
  const host = TESTIMONIALS[(idx + 3) % TESTIMONIALS.length];
  const eco = Math.max(3, lieu.calmLevel);

  const openDates = () => {
    setShowCalendar(true);
    setTimeout(() => document.getElementById('dispo')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: lieu.name, text: lieu.short, url: window.location.href });
      else await navigator.clipboard?.writeText(window.location.href);
    } catch { /* annulé */ }
  };

  return (
    <div className="pb-36 lg:pb-0">
      <Container>
        {/* Barre d'actions */}
        <div className="pt-4 lg:pt-8 flex items-center justify-between gap-3">
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1.5 text-[14px] font-bold text-gg-forest hover:underline underline-offset-4">
            <ArrowLeft className="w-4 h-4" /> Retour
          </button>
          <div className="flex items-center gap-5 text-[14px] font-bold text-gg-ink">
            <button onClick={share} className="inline-flex items-center gap-1.5 underline underline-offset-4"><Share2 className="w-4 h-4" /> <span className="hidden sm:inline">Partager</span></button>
            <button onClick={() => toggleSejourFavorite(lieu.id)} aria-pressed={fav} className="inline-flex items-center gap-1.5 underline underline-offset-4">
              <Heart className={cx('w-4 h-4', fav && 'text-gg-green fill-gg-green')} /> {fav ? 'Dans vos favoris' : 'Ajouter aux favoris'}
            </button>
          </div>
        </div>

        <h1 className="mt-4 font-gg font-bold text-[30px] sm:text-[36px] leading-[1.1] tracking-[-0.025em] text-gg-ink">{lieu.name}</h1>

        {/* Galerie */}
        <div className="relative mt-5 -mx-5 sm:mx-0">
          <div className="hidden sm:grid grid-cols-4 grid-rows-2 gap-2 h-[420px] lg:h-[460px] rounded-[12px] overflow-hidden">
            {allImages.slice(0, 5).map((k, i) => (
              <button key={k} onClick={() => setGallery(true)} className={cx('relative overflow-hidden bg-gg-mist group', i === 0 && 'col-span-2 row-span-2')} aria-label={`Photo ${i + 1}`}>
                <ImageWithFallback src={AFR[k]} alt={i === 0 ? lieu.name : ''} className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-[1.03] group-hover:brightness-95" />
              </button>
            ))}
          </div>
          <div className="sm:hidden relative aspect-[4/3] bg-gg-mist overflow-hidden">
            <ImageWithFallback key={allImages[slide]} src={AFR[allImages[slide]]} alt={lieu.name} className="absolute inset-0 w-full h-full object-cover animate-in fade-in duration-300" />
            <button onClick={() => setSlide((s) => (s - 1 + allImages.length) % allImages.length)} aria-label="Photo précédente" className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => setSlide((s) => (s + 1) % allImages.length)} aria-label="Photo suivante" className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center"><ChevronRight className="w-4 h-4" /></button>
            <span className="absolute left-3 bottom-3 h-6 px-2.5 rounded-full bg-black/55 text-white text-[12px] font-medium inline-flex items-center">{slide + 1} / {allImages.length}</span>
          </div>
          <button
            onClick={() => setGallery(true)}
            className="absolute right-4 bottom-4 h-9 px-3.5 rounded-[10px] bg-white border border-gg-forest text-gg-forest text-[13px] font-bold inline-flex items-center gap-2 shadow-sm hover:bg-gg-mist transition"
          >
            <Images className="w-4 h-4" /> <span className="hidden sm:inline">Afficher toutes les photos</span><span className="sm:hidden">Photos</span>
          </button>
        </div>

        <div className="mt-8 grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">
          {/* ======== Colonne contenu ======== */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-gg-ink">
              <span className="inline-flex items-center gap-1 font-bold"><Star className="w-4 h-4 text-gg-star fill-gg-star" /> {lieu.rating.toLocaleString('fr-FR')}</span>
              <button onClick={() => document.getElementById('avis')?.scrollIntoView({ behavior: 'smooth' })} className="underline underline-offset-4">{lieu.reviews} avis</button>
              <span className="text-gg-line">•</span>
              <span className="inline-flex items-center gap-1"><Wind className="w-4 h-4 text-gg-green" /> Calme {lieu.calmLevel}/5</span>
              <span className="text-gg-line">•</span>
              <EcoTrees value={eco} />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[14px]">
              <span className="underline underline-offset-4 text-gg-ink">{lieu.region}, {lieu.country}</span>
              <span className="text-gg-line">•</span>
              {lieu.tags.map((t) => <TagPill key={t}>{t}</TagPill>)}
            </div>

            <div className="mt-6 text-[15px] leading-relaxed text-gg-ink space-y-3 max-w-2xl">
              <p>{lieu.short} {lieu.feel}</p>
              <p className={cx(!readMore && 'line-clamp-2')}>
                Au sein d’un environnement préservé, {lieu.name} vous invite à ralentir : chambres baignées de lumière naturelle, cuisine de saison préparée avec les producteurs voisins et soins inspirés des savoirs locaux. Ici, tout est pensé pour un sommeil profond et des journées sans écran — à votre rythme.
              </p>
              <button onClick={() => setReadMore((v) => !v)} className="font-bold underline underline-offset-4">{readMore ? 'Réduire' : 'Lire la suite'}</button>
            </div>

            <Divider />
            <H2>Pourquoi on l’a choisi</H2>
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {[
                { Icon: Bed, t: 'Sommeil profond', d: 'Literie naturelle, chambres insonorisées.' },
                { Icon: Wind, t: 'Air pur', d: 'Loin des axes, au cœur de la nature.' },
                { Icon: Trees, t: 'Nature proche', d: 'Balades accessibles depuis le lieu.' },
                { Icon: Bath, t: 'Soins inclus', d: 'Un soin offert par séjour de 3 nuits.' },
              ].map(({ Icon, t, d }) => (
                <div key={t} className="flex gap-3 rounded-[8px] bg-gg-mist p-4">
                  <span className="w-10 h-10 rounded-full bg-gg-mint text-gg-forest flex items-center justify-center flex-shrink-0"><Icon className="w-5 h-5" /></span>
                  <div>
                    <div className="font-bold text-[15px] text-gg-forest">{t}</div>
                    <div className="text-[13px] text-gg-text">{d}</div>
                  </div>
                </div>
              ))}
            </div>

            <Divider />
            <H2>Rencontrez vos hôtes</H2>
            <div className="mt-5 grid sm:grid-cols-[160px_1fr] gap-5 items-start">
              <div className="flex sm:flex-col items-center gap-3 sm:text-center">
                <ImageWithFallback src={AFR[host.avatar]} alt="" className="w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover bg-gg-mist" />
                <div className="font-bold text-[15px]">{host.name} & l’équipe</div>
              </div>
              <div>
                <p className="text-[15px] leading-relaxed text-gg-ink">
                  « Nous avons créé ce lieu pour partager ce qui nous fait du bien : le silence, la lumière du matin et une cuisine simple. Nous serons ravis de vous conseiller balades, soins et bonnes adresses. »
                </p>
                <OutlineButton className="mt-4" onClick={() => navigate(`/voyage-loisirs/messages/${lieu.id}`)}>Contacter l’hôte</OutlineButton>
              </div>
            </div>

            <Divider />
            <div id="avis" className="scroll-mt-24">
              <H2 className="inline-flex items-center gap-2 flex-wrap">
                Avis voyageurs <span className="inline-flex items-center gap-1 text-[22px]"><Star className="w-5 h-5 text-gg-star fill-gg-star" /> {lieu.rating.toLocaleString('fr-FR')}</span>
                <span className="text-gg-line">•</span> <span className="text-[22px]">{lieu.reviews} avis</span>
              </H2>
              <div className="mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-3">
                {CRITERIA.map(({ label, Icon, delta }) => {
                  const v = Math.min(5, Math.max(4, lieu.rating + delta));
                  return (
                    <div key={label} className="flex items-center gap-3 py-1.5 border-b border-gg-line">
                      <Icon className="w-4 h-4 text-gg-forest" />
                      <span className="flex-1 text-[12px] font-bold uppercase tracking-[0.04em] text-gg-forest">{label}</span>
                      <span className="inline-flex items-center gap-1 text-[14px] font-bold"><Star className="w-3.5 h-3.5 text-gg-star fill-gg-star" /> {v.toFixed(1).replace('.', ',')}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {reviews.map((r) => (
                  <article key={r.id} className="rounded-[8px] border border-gg-line p-4">
                    <div className="flex items-center gap-3">
                      <ImageWithFallback src={AFR[r.avatar]} alt="" className="w-10 h-10 rounded-full object-cover bg-gg-mist" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-[14px]">{r.name}</div>
                        <div className="text-[12px] text-gg-muted truncate">{r.city} · séjour récent</div>
                      </div>
                      <span className="inline-flex items-baseline gap-0.5 text-gg-forest"><span className="font-gg-serif italic text-[22px] leading-none">{r.rating}</span><span className="text-[12px] text-gg-muted">/5</span></span>
                    </div>
                    <p className="mt-3 text-[13px] leading-relaxed italic text-gg-text">{r.quote}</p>
                  </article>
                ))}
              </div>
              <div className="mt-5 flex justify-end">
                <OutlineButton onClick={() => navigate(`/voyage-loisirs/avis/${lieu.id}`)}>Voir les {lieu.reviews} avis</OutlineButton>
              </div>
            </div>

            <Divider />
            <H2>Localisation et activités</H2>
            <div className="mt-5 grid sm:grid-cols-2 gap-6">
              <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden bg-gg-mist">
                <ImageWithFallback src={AFR[lieu.gallery[0]]} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gg-forest/25" />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gg-green text-white flex items-center justify-center ring-8 ring-white/40"><MapPin className="w-5 h-5" /></span>
                <button onClick={() => navigate('/voyage-loisirs/carte')} className="absolute left-3 bottom-3 h-8 px-3 rounded-full bg-white text-[12px] font-bold text-gg-forest inline-flex items-center gap-1.5">Voir sur la carte</button>
              </div>
              <div>
                <div className="text-[15px] text-gg-ink">Accès au lieu</div>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[14px] text-gg-text">
                  <Car className="w-4 h-4" /> Transfert depuis l’aéroport
                  <span className="h-7 px-2.5 rounded-[6px] bg-gg-mint-soft text-gg-forest text-[12px] font-bold inline-flex items-center">Sur demande</span>
                </div>
                <OutlineButton className="mt-4" icon={<ExternalLink className="w-4 h-4" />} onClick={() => navigate('/voyage-loisirs/conciergerie')}>Comment y aller ?</OutlineButton>
                <div className="mt-6 text-[15px] text-gg-ink">Activités sur place</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {AROUND.map((a) => <span key={a} className="h-8 px-3 rounded-full bg-gg-mist text-[13px] text-gg-forest inline-flex items-center">{a}</span>)}
                </div>
              </div>
            </div>

            <Divider />
            <H2>Ce qui est mis à disposition</H2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 text-[14px] text-gg-ink">
              {[
                { Icon: Wifi, l: 'Wifi haut débit' }, { Icon: Bath, l: 'Spa & hammam' }, { Icon: Trees, l: 'Jardin' },
                { Icon: Coffee, l: 'Petit-déjeuner inclus' }, { Icon: Utensils, l: 'Cuisine bien-être' }, { Icon: Flower2, l: 'Yoga matinal' },
                { Icon: Waves, l: 'Piscine naturelle' }, { Icon: ParkingCircle, l: 'Parking gratuit' }, { Icon: BookOpen, l: 'Bibliothèque' },
              ].map(({ Icon, l }) => (
                <div key={l} className="flex items-center gap-2.5"><Icon className="w-4 h-4 text-gg-forest" /> {l}</div>
              ))}
            </div>

            <Divider />
            <H2>Engagements éco-responsables</H2>
            <div className="mt-5 space-y-6 max-w-lg">
              <div className="flex items-center gap-6">
                <span className="w-24 text-[14px] text-gg-ink">Éco-score</span>
                <EcoTrees value={eco} size="w-6 h-6" />
              </div>
              <div className="flex items-start gap-6">
                <span className="w-24 text-[14px] text-gg-ink pt-5">CO₂-score</span>
                <div className="flex-1">
                  <div className="relative">
                    <span className="absolute -top-5 text-[11px] font-bold text-gg-forest -translate-x-1/2" style={{ left: `${(6 - eco) * 14}%` }}>Ce lieu</span>
                    <div className="h-3 rounded-full bg-gradient-to-r from-[#219653] via-[#f6c915] to-[#e5484d]" />
                    <span className="absolute -top-1 w-1 h-5 rounded-full bg-gg-forest -translate-x-1/2" style={{ left: `${(6 - eco) * 14}%` }} />
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] text-gg-muted"><span>Faible</span><span>Moyenne des hôtes</span><span>Élevé</span></div>
                </div>
              </div>
            </div>

            <Divider />
            <div id="dispo" className="scroll-mt-24">
              <H2>Disponibilités</H2>
              {!showCalendar ? (
                <button onClick={openDates} className="mt-5 w-full h-14 rounded-[10px] border border-gg-forest text-gg-forest font-bold text-[15px] inline-flex items-center justify-center gap-2 hover:bg-gg-mist transition">
                  <Calendar className="w-4 h-4" /> Voir les nuits disponibles
                </button>
              ) : (
                <div className="mt-5">
                  <BookingCalendar
                    blockedDates={['2026-05-12', '2026-05-13', '2026-05-22']}
                    pricePerNight={lieu.pricePerNight}
                    onConfirm={(d) => {
                      update({ preferredDestination: lieu.region });
                      navigate(`/voyage-loisirs/reservation/${lieu.id}?start=${d.startISO}&end=${d.endISO}`);
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* ======== Carte de réservation (desktop) ======== */}
          <aside className="hidden lg:block">
            <div className="sticky top-6 rounded-[12px] bg-white border border-gg-line shadow-[0_10px_40px_-18px_rgb(0_0_0/0.25)] p-5">
              <div className="text-[14px] text-gg-text">à partir de <span className="text-[24px] font-bold text-gg-ink tracking-[-0.02em]">{fcfa(lieu.pricePerNight)}</span> / nuit</div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <label className="text-[13px] text-gg-ink">
                  Dates
                  <button onClick={openDates} className="mt-1 w-full h-11 px-3 rounded-[8px] border border-gg-line text-left text-[13px] text-gg-muted hover:border-gg-green">Arrivée → Départ</button>
                </label>
                <label className="text-[13px] text-gg-ink">
                  Voyageurs
                  <select value={guests} onChange={(e) => setGuests(+e.target.value)} className="mt-1 w-full h-11 px-3 rounded-[8px] border border-gg-line text-[13px] bg-white outline-none focus:border-gg-green">
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} voyageur{n > 1 ? 's' : ''}</option>)}
                  </select>
                </label>
              </div>
              <GreenButton className="mt-4 w-full rounded-[10px]" onClick={openDates}>Renseigner vos dates</GreenButton>
              <OutlineButton className="mt-3 w-full h-12" icon={<Gift className="w-4 h-4" />} onClick={() => navigate('/voyage-loisirs/avantages')}>Offrir sans dates</OutlineButton>
              <ul className="mt-5 space-y-2 text-[13px] text-gg-text">
                <li className="flex items-center gap-2"><Sun className="w-4 h-4 text-gg-green" /> Annulation gratuite jusqu’à 14 jours</li>
                <li className="flex items-center gap-2"><Wallet className="w-4 h-4 text-gg-green" /> Mobile money en 3 fois sans frais</li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>

      {/* Barre de réservation mobile */}
      <div className="lg:hidden fixed inset-x-0 bottom-16 z-30 bg-white border-t border-gg-line px-4 py-3 flex items-center gap-3 shadow-[0_-10px_30px_-20px_rgb(0_0_0/0.4)]">
        <div className="flex-1 min-w-0">
          <div className="text-[12px] text-gg-text">à partir de</div>
          <div className="text-[16px] font-bold text-gg-ink leading-tight">{fcfa(lieu.pricePerNight)} <span className="text-[12px] font-normal text-gg-text">/ nuit</span></div>
        </div>
        <GreenButton className="h-11 px-5 text-[14px]" onClick={() => navigate(`/voyage-loisirs/reservation/${lieu.id}`)}>Réserver</GreenButton>
      </div>

      {/* Toutes les photos */}
      {gallery && (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto" role="dialog" aria-modal="true" aria-label="Toutes les photos">
          <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-gg-line h-14 px-4 flex items-center justify-between">
            <button onClick={() => setGallery(false)} className="w-10 h-10 rounded-full hover:bg-gg-mist flex items-center justify-center" aria-label="Fermer"><X className="w-5 h-5" /></button>
            <span className="font-bold text-[15px]">{lieu.name}</span>
            <span className="w-10" />
          </div>
          <div className="max-w-3xl mx-auto p-4 grid grid-cols-2 gap-2">
            {allImages.map((k, i) => (
              <ImageWithFallback key={k} src={AFR[k]} alt="" className={cx('w-full object-cover rounded-[8px] bg-gg-mist', i % 3 === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square')} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Divider() {
  return <hr className="my-10 border-gg-line" />;
}

function H2({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cx('font-gg font-bold text-[24px] tracking-[-0.02em] text-gg-ink', className)}>{children}</h2>;
}

function EcoTrees({ value, size = 'w-[18px] h-[18px]' }: { value: number; size?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Éco-score ${value} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <TreeDeciduous key={i} className={cx(size, i < value ? 'text-gg-forest fill-gg-forest' : 'text-gg-line fill-gg-line')} strokeWidth={1.6} />
      ))}
    </span>
  );
}
