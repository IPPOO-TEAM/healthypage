import { useNavigate } from 'react-router';
import { Phone, ArrowRight, Scale, Clock, Shield, MapPin, MoveRight } from 'lucide-react';
import { ZmSectionTitle } from '../../../zoun-min/ui/ZmChrome';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { LEGAL } from '../images';
import { DOMAINS, HOTLINES, CENTERS } from '../data';

export default function AccueilScreen() {
  const navigate = useNavigate();
  const featured = DOMAINS.slice(0, 3);
  const popular = DOMAINS.slice(0, 6);
  const nearby = CENTERS.slice(0, 3);

  return (
    <div>
      {/* Hero — capitales très fines, boutons rectangulaires à flèche longue */}
      <section className="relative h-[58vh] min-h-[440px] overflow-hidden">
        <ImageWithFallback src={LEGAL.scaleEagle} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
        <div className="absolute inset-0 bg-[#22324b]/35 mix-blend-multiply" />
        <div className="absolute inset-0 max-w-5xl mx-auto px-5 sm:px-6 pb-8 flex flex-col justify-end text-white">
          <p className="text-[11px] tracking-[0.45em] uppercase">Assistance juridique gratuite</p>
          <h1 className="mt-4 text-[2.6rem] sm:text-6xl leading-[0.98]">
            Tes droits.<br /><span className="font-extralight">Expliqués simplement.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-snug max-w-md">Information juridique, mise en relation avec un avocat partenaire et orientation vers la Maison de la Justice.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('/assistance-juridique/domaines')}
              className="group inline-flex items-center gap-4 bg-white text-[#22324b] px-5 py-3 text-sm hover:bg-[#f5f1e8] transition-colors"
            >
              Décrire ma situation <MoveRight strokeWidth={1.25} className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a href="tel:7028" className="inline-flex items-center gap-3 border border-white px-5 py-3 text-sm text-white hover:bg-white hover:text-[#22324b] transition-colors">
              <Phone strokeWidth={1.5} className="w-4 h-4" /> 7028
            </a>
          </div>
        </div>
      </section>

      {/* Hotlines */}
      <Section title="Numéros utiles" subtitle="Gratuits depuis tout opérateur béninois." index={1}>
        <div className="grid grid-cols-3 gap-2">
          {HOTLINES.map((h) => (
            <a key={h.id} href={`tel:${h.number}`} className={`relative rounded-3xl overflow-hidden p-3 text-white bg-gradient-to-br ${h.tone}`}>
              <Phone className="w-4 h-4 opacity-80" />
              <div className="text-2xl font-bold tracking-tight mt-2">{h.number}</div>
              <div className="text-[10px] font-semibold mt-1">{h.label}</div>
            </a>
          ))}
        </div>
      </Section>

      {/* À la une */}
      <Section title="À la une" subtitle="Les sujets les plus consultés cette semaine." index={2}>
        <div className="flex gap-3 overflow-x-auto -mx-5 px-5 snap-x scroll-smooth pb-1">
          {featured.map((d) => (
            <button
              key={d.id}
              onClick={() => navigate(`/assistance-juridique/domaine/${d.id}`)}
              className="flex-shrink-0 snap-start w-64 rounded-3xl overflow-hidden text-left relative h-72 shadow-md group"
            >
              <ImageWithFallback src={LEGAL[d.hero]} alt={d.label} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className={`absolute inset-0 bg-gradient-to-br ${d.accent} opacity-65 mix-blend-multiply`} />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/15 to-transparent" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-white/95 text-stone-900 text-[11px] font-semibold inline-flex items-center gap-1">
                  <Scale className="w-3 h-3" /> Guide
                </span>
                <span className="bg-white/90 rounded-lg p-1.5 shadow"><d.icon className="w-5 h-5 text-stone-800" strokeWidth={1.75} /></span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-[11px] text-white">{d.tagline}</div>
                <div className="text-xl font-bold leading-tight tracking-tight mt-0.5">{d.label}</div>
                <div className="mt-2 inline-flex items-center gap-1 text-xs">
                  Consulter <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {/* Domaines populaires */}
      <Section title="Domaines populaires" subtitle="Choisis le sujet qui te concerne." index={3}>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {popular.map((d) => (
            <button
              key={d.id}
              onClick={() => navigate(`/assistance-juridique/domaine/${d.id}`)}
              className="rounded-2xl overflow-hidden bg-white border border-stone-100 text-left hover:shadow-md transition"
            >
              <div className="relative h-28">
                <ImageWithFallback src={LEGAL[d.cover]} alt={d.label} className="absolute inset-0 w-full h-full object-cover" />
                <div className={`absolute inset-0 bg-gradient-to-br ${d.accent} opacity-55 mix-blend-multiply`} />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-[10px] font-semibold inline-flex items-center gap-1">
                  <d.icon className="w-3 h-3 text-stone-800" strokeWidth={2} /> {d.label}
                </div>
              </div>
              <div className="p-2.5">
                <div className="font-semibold text-sm text-stone-900 truncate">{d.tagline}</div>
                <div className="text-[11px] text-stone-500 truncate mt-0.5">{d.topics.length} sujets · {d.laws.length} textes</div>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {/* Centres proches */}
      <Section title="Centres près de toi" subtitle="Maisons de la Justice et cliniques juridiques." index={4}>
        <div className="space-y-3">
          {nearby.map((c) => (
            <button
              key={c.id}
              onClick={() => navigate(`/assistance-juridique/centre/${c.id}`)}
              className="w-full flex bg-white rounded-3xl border border-stone-100 overflow-hidden text-left shadow-sm hover:shadow-md transition"
            >
              <div className="relative w-28 h-28 flex-shrink-0">
                <ImageWithFallback src={LEGAL[c.image]} alt={c.name} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-stone-900/30 to-stone-900/10" />
              </div>
              <div className="flex-1 p-3.5">
                {c.free && <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">GRATUIT</div>}
                <div className="font-bold text-stone-900 text-sm mt-1 leading-tight">{c.name}</div>
                <div className="mt-1 flex items-center gap-1 text-[11px] text-stone-500"><MapPin className="w-3 h-3" /> {c.city}</div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-stone-600">
                  <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {c.hours}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {/* Confidentiel */}
      <section className="px-5 sm:px-6 mt-12 max-w-5xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden p-5 text-white">
          <ImageWithFallback src={LEGAL.signingDoc} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 to-stone-950/90" />
          <div className="relative">
            <Shield className="w-7 h-7 text-amber-300" />
            <div className="font-bold tracking-tight mt-2 text-lg">100% confidentiel</div>
            <p className="text-sm text-white mt-1">Tes échanges sont chiffrés. Aucune donnée n'est partagée sans ton accord.</p>
          </div>
        </div>
      </section>

      <div className="h-6" />
    </div>
  );
}

function Section({ title, subtitle, children, index }: { title: string; subtitle?: string; children: React.ReactNode; index?: number }) {
  return (
    <section className="mt-12 px-5 sm:px-6 max-w-5xl mx-auto">
      <ZmSectionTitle index={index} title={title} subtitle={subtitle} />
      {children}
    </section>
  );
}
