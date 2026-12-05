import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Heart, Plus, Sunrise, Flower2, Leaf, Users, Calendar, MapPin, Clock, ChevronRight, Sparkles, Ticket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { AFR } from '../images';
import { LIEUX } from '../data';
import { EXPERIENCES, EVENTS } from '../voyageContent';
import { usePatientPreferences } from '../../components/useStoredState';
import { Container, PageHeader, Tabs, ListingCard, EmptyState, TagPill, FavButton, SubTitle, fcfa } from '../ui';

const LISTS: { id: string; label: string; Icon: LucideIcon }[] = [
  { id: 'weekend', label: 'Pour un week-end', Icon: Sunrise },
  { id: 'spa', label: 'Spa & soins', Icon: Flower2 },
  { id: 'nature', label: 'Nature', Icon: Leaf },
  { id: 'famille', label: 'En famille', Icon: Users },
];

type Tab = 'lieux' | 'experiences' | 'evenements';

export default function FavorisScreen() {
  const navigate = useNavigate();
  const {
    prefs,
    toggleSejourFavorite, isSejourFavorite,
    toggleExperienceFavorite,
    toggleEventFavorite,
  } = usePatientPreferences();
  const [tab, setTab] = useState<Tab>('lieux');

  const favLieux = (prefs.sejourFavorites ?? []).map((id) => LIEUX.find((l) => l.id === id)).filter(Boolean) as typeof LIEUX;
  const favExps = (prefs.experienceFavorites ?? []).map((id) => EXPERIENCES.find((e) => e.id === id)).filter(Boolean) as typeof EXPERIENCES;
  const favEvts = (prefs.eventFavorites ?? []).map((id) => EVENTS.find((e) => e.id === id)).filter(Boolean) as typeof EVENTS;
  const suggestions = LIEUX.filter((l) => !(prefs.sejourFavorites ?? []).includes(l.id)).slice(0, 4);

  return (
    <Container className="pb-16">
      <PageHeader title="Mes favoris" sub="Gardez vos envies prêtes pour le bon moment." />
      <div className="mt-6">
        <Tabs
          value={tab}
          onChange={setTab}
          options={[
            { id: 'lieux', label: 'Lieux', count: favLieux.length },
            { id: 'experiences', label: 'Expériences', count: favExps.length },
            { id: 'evenements', label: 'Événements', count: favEvts.length },
          ]}
        />
      </div>

      {tab === 'lieux' && (
        <>
          <section className="mt-8">
            <div className="flex items-center justify-between">
              <SubTitle className="text-[20px]!">Mes listes</SubTitle>
              <button className="inline-flex items-center gap-1 text-[14px] font-bold text-gg-green hover:underline underline-offset-4"><Plus className="w-4 h-4" /> Nouvelle liste</button>
            </div>
            <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {LISTS.map((l) => (
                <button key={l.id} className="group text-left rounded-[6px] bg-gg-mist p-4 hover:bg-gg-mint-soft transition">
                  <span className="w-10 h-10 rounded-full bg-gg-mint text-gg-forest flex items-center justify-center"><l.Icon className="w-5 h-5" /></span>
                  <div className="mt-3 font-bold text-[15px] text-gg-forest inline-flex items-center gap-1">{l.label} <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" /></div>
                  <div className="text-[12px] text-gg-muted">0 lieu</div>
                </button>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <SubTitle className="text-[20px]!">À réserver bientôt</SubTitle>
            <div className="mt-5">
              {favLieux.length === 0 ? (
                <EmptyState
                  icon={<Heart className="w-7 h-7" />}
                  title="Aucun lieu en favori… pour l’instant"
                  hint="Touchez le cœur sur les lieux qui vous parlent pour les retrouver ici."
                  cta="Explorer les lieux"
                  onCta={() => navigate('/voyage-loisirs/explorer')}
                />
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
                  {favLieux.map((l) => (
                    <ListingCard
                      key={l.id}
                      image={AFR[l.hero]}
                      name={l.name}
                      region={`${l.region}, ${l.country}`}
                      rating={l.rating}
                      price={l.pricePerNight}
                      fav={isSejourFavorite(l.id)}
                      onFav={() => toggleSejourFavorite(l.id)}
                      onClick={() => navigate(`/voyage-loisirs/lieu/${l.id}`)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          {suggestions.length > 0 && (
            <section className="mt-14">
              <SubTitle className="text-[20px]!">Ils pourraient vous plaire</SubTitle>
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
                {suggestions.map((l) => (
                  <ListingCard
                    key={l.id}
                    image={AFR[l.hero]}
                    name={l.name}
                    region={`${l.region}, ${l.country}`}
                    rating={l.rating}
                    price={l.pricePerNight}
                    fav={isSejourFavorite(l.id)}
                    onFav={() => toggleSejourFavorite(l.id)}
                    onClick={() => navigate(`/voyage-loisirs/lieu/${l.id}`)}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {tab === 'experiences' && (
        <section className="mt-8">
          {favExps.length === 0 ? (
            <EmptyState
              icon={<Sparkles className="w-7 h-7" />}
              title="Aucune expérience en favori"
              hint="Soins, cuisine, safari… gardez vos coups de cœur ici."
              cta="Découvrir les expériences"
              onCta={() => navigate('/voyage-loisirs/experiences')}
            />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
              {favExps.map((e) => (
                <article key={e.id} className="relative">
                  <button onClick={() => navigate('/voyage-loisirs/experiences')} className="block w-full text-left group">
                    <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden bg-gg-mist">
                      <ImageWithFallback src={AFR[e.hero]} alt={e.title} className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                    </div>
                    <div className="mt-3 flex items-center gap-2"><TagPill>{e.category}</TagPill><span className="text-[13px] text-gg-muted inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {e.country}</span></div>
                    <h3 className="mt-2 text-[17px] font-bold text-gg-ink">{e.title}</h3>
                    <p className="mt-1 text-[14px] text-gg-text inline-flex items-center gap-3">
                      <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {e.durationHours} h</span>
                      <span><b className="text-gg-ink">{fcfa(e.pricePerPerson)}</b> / pers.</span>
                    </p>
                  </button>
                  <FavButton active onClick={() => toggleExperienceFavorite(e.id)} className="absolute top-3 right-3" />
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'evenements' && (
        <section className="mt-8">
          {favEvts.length === 0 ? (
            <EmptyState
              icon={<Ticket className="w-7 h-7" />}
              title="Aucun événement en favori"
              hint="Festivals, retraites, ateliers : ne loupez plus rien."
              cta="Voir l’agenda"
              onCta={() => navigate('/voyage-loisirs/evenements')}
            />
          ) : (
            <div className="divide-y divide-gg-line border-y border-gg-line">
              {favEvts.map((e) => {
                const d = new Date(e.date);
                return (
                  <article key={e.id} className="flex items-center gap-4 py-4">
                    <div className="w-16 h-16 rounded-[8px] bg-gg-mint-soft text-gg-forest flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-[22px] font-bold leading-none">{d.getDate()}</span>
                      <span className="text-[11px] font-bold uppercase">{d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '')}</span>
                    </div>
                    <ImageWithFallback src={AFR[e.hero]} alt="" className="hidden sm:block w-24 h-16 rounded-[8px] object-cover bg-gg-mist" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] text-gg-muted inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {e.type}</div>
                      <div className="font-bold text-[16px] text-gg-ink truncate">{e.title}</div>
                      <div className="text-[13px] text-gg-text inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {e.location}, {e.country}</div>
                    </div>
                    <FavButton active onClick={() => toggleEventFavorite(e.id)} className="border border-gg-line" />
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </Container>
  );
}
