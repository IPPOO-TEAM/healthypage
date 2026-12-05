import { useState } from 'react';
import { Wallet, Ticket, Sparkles, Clock, BadgeCheck, Bell, Check, Gift, ChevronRight, Star } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { AFR } from '../images';
import { AVANTAGES } from '../data';
import { useStoredState } from '../../components/useStoredState';
import { Container, SectionTitle, SubTitle, Serif, GreenButton, TagPill, cx } from '../ui';

const PRIZES = ['-15% sur votre prochain séjour', '+200 points', 'Yoga sur la plage offert', '+50 points', '-10% Spa', 'Hammam offert'];
const WHEEL_LABELS = ['-15 %', '+200 pts', 'Yoga', '+50 pts', '-10 % Spa', 'Hammam'];
const WHEEL_COLORS = ['#219653', '#f6c915', '#053b1c', '#d3eadd', '#4fb97b', '#ffffff'];
const SEG = 360 / PRIZES.length;
const AMOUNTS = [25000, 50000, 100000];

export default function AvantagesScreen() {
  const [points, setPoints] = useStoredState<number>('voyage:points', 1240);
  const [history, setHistory] = useStoredState<string[]>('voyage:wheel-history', []);
  const [alerts, setAlerts] = useStoredState<string[]>('voyage:flash-alerts', []);
  const [used, setUsed] = useStoredState<string[]>('voyage:tickets-used', []);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [last, setLast] = useState<string | null>(null);
  const [amount, setAmount] = useState<number>(50000);
  const [custom, setCustom] = useState('');
  const [gifted, setGifted] = useState(false);

  const flash = AVANTAGES.filter((a) => a.type === 'flash');
  const gifts = AVANTAGES.filter((a) => a.type === 'gift');
  const tickets = AVANTAGES.filter((a) => a.type === 'ticket');
  const pts = points ?? 0;
  const nextLevel = 2000;
  const giftValue = custom ? Math.max(0, parseInt(custom.replace(/\D/g, ''), 10) || 0) : amount;

  const spin = () => {
    if (spinning) return;
    const idx = Math.floor(Math.random() * PRIZES.length);
    const target = 360 - (idx * SEG + SEG / 2);
    const base = rotation - (rotation % 360);
    setSpinning(true);
    setLast(null);
    setRotation(base + 360 * 5 + target);
    setTimeout(() => {
      const p = PRIZES[idx];
      setLast(p);
      setHistory([p, ...(history ?? [])].slice(0, 8));
      if (p.includes('points')) setPoints(pts + (parseInt(p.replace(/\D/g, ''), 10) || 0));
      setSpinning(false);
    }, 2600);
  };

  const toggleAlert = (id: string) => setAlerts((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  return (
    <div className="pb-16">
      {/* ===== Héros carte cadeau (section forêt) ===== */}
      <section className="bg-gg-deep text-[#f0fdf4]">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center lg:px-10 lg:py-16">
          <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden lg:order-2">
            <ImageWithFallback src={AFR.zanzibarPalm} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[74%] rotate-[3deg] bg-white p-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
              <div className="relative aspect-[3/2] overflow-hidden">
                <ImageWithFallback src={AFR.salyEmptyBeach} alt="Carte cadeau Voyage" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute left-3 top-3 h-6 px-2 rounded-full bg-white/95 text-gg-forest text-[10px] font-bold inline-flex items-center gap-1"><Gift className="w-3 h-3" /> Carte cadeau</div>
                <div className="absolute right-3 bottom-2 text-right text-white">
                  <div className="font-gg-serif italic text-[26px] sm:text-[30px] leading-none">{giftValue.toLocaleString('fr-FR')} FCFA</div>
                  <div className="text-[11px] mt-1">Valable 1 an sur tous nos lieux</div>
                </div>
              </div>
            </div>
          </div>
          <div className="px-5 sm:px-10 lg:px-0 pb-14 pt-2 lg:py-0">
            <SectionTitle as="h1" light>Offrez un séjour <Serif className="whitespace-nowrap">bien-être</Serif></SectionTitle>
            <dl className="mt-7 space-y-4 text-[16px]">
              <div><dt className="font-bold">Laissez le choix</dt><dd className="text-[#f0fdf4]/90">Valable sur tous nos lieux, avec ou sans dates.</dd></div>
              <div><dt className="font-bold">Faites vraiment plaisir</dt><dd className="text-[#f0fdf4]/90">Personnalisez votre message et la date d’envoi.</dd></div>
              <div><dt className="font-bold">Et soutenez l’économie locale</dt><dd className="text-[#f0fdf4]/90">100 % au bénéfice des hôtes et des communautés.</dd></div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-2">
              {AMOUNTS.map((a) => (
                <button
                  key={a}
                  onClick={() => { setAmount(a); setCustom(''); setGifted(false); }}
                  aria-pressed={!custom && amount === a}
                  className={cx('h-11 px-4 rounded-full border text-[14px] font-bold transition', !custom && amount === a ? 'bg-[#f0fdf4] text-gg-forest border-[#f0fdf4]' : 'border-[#f0fdf4]/50 hover:border-[#f0fdf4]')}
                >
                  {a.toLocaleString('fr-FR')} FCFA
                </button>
              ))}
              <input
                value={custom}
                onChange={(e) => { setCustom(e.target.value); setGifted(false); }}
                inputMode="numeric"
                placeholder="Montant libre"
                aria-label="Montant libre en FCFA"
                className="h-11 w-40 px-4 rounded-full bg-white/10 border border-[#f0fdf4]/50 text-[14px] text-white placeholder:text-white/60 outline-none focus:border-[#f0fdf4]"
              />
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setGifted(true)}
                disabled={giftValue < 5000}
                className="h-12 px-8 rounded-full bg-gg-green hover:bg-gg-green-hover text-white text-[16px] font-bold disabled:opacity-50 transition"
              >
                Offrir {giftValue >= 5000 ? `${giftValue.toLocaleString('fr-FR')} FCFA` : 'un séjour'}
              </button>
              <span className="font-gg-serif italic text-[15px]">Montant libre dès 5 000 FCFA !</span>
            </div>
            <div aria-live="polite" className="min-h-[24px] mt-3">
              {gifted && <span className="inline-flex items-center gap-2 text-[14px] font-bold text-gg-mint"><Check className="w-4 h-4" /> Carte cadeau prête — ajoutez votre message à l’étape suivante.</span>}
            </div>
          </div>
        </div>
      </section>

      <Container>
        {/* ===== Portefeuille ===== */}
        <section className="pt-16">
          <SectionTitle>Mon <Serif>portefeuille</Serif></SectionTitle>
          <div className="mt-8 grid lg:grid-cols-[1.3fr_1fr] gap-4">
            <div className="rounded-[6px] bg-gg-mist p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[14px] font-bold text-gg-forest"><BadgeCheck className="w-5 h-5 text-gg-green" /> Niveau Or</div>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-[56px] sm:text-[64px] font-bold leading-none tracking-[-0.04em] text-gg-forest">{pts.toLocaleString('fr-FR')}</span>
                <span className="mb-2 font-gg-serif italic text-[22px] text-gg-forest">points</span>
              </div>
              <div className="mt-5 h-2 rounded-full bg-white overflow-hidden"><div className="h-full rounded-full bg-gg-green" style={{ width: `${Math.min(100, (pts / nextLevel) * 100)}%` }} /></div>
              <div className="mt-2 text-[13px] text-gg-text">Plus que {Math.max(0, nextLevel - pts).toLocaleString('fr-FR')} points avant le niveau Platine</div>
            </div>
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
              {[
                { Icon: Ticket, label: 'Tickets', value: tickets.length - (used ?? []).length },
                { Icon: Wallet, label: 'Cartes cadeaux', value: gifts.length },
                { Icon: Bell, label: 'Alertes actives', value: (alerts ?? []).length },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="rounded-[6px] bg-gg-mist px-4 py-4 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-3">
                  <span className="w-10 h-10 rounded-full bg-gg-mint text-gg-forest flex items-center justify-center"><Icon className="w-5 h-5" /></span>
                  <span className="text-[13px] text-gg-text lg:flex-1">{label}</span>
                  <span className="text-[24px] font-bold text-gg-forest leading-none">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Offres flash ===== */}
        <section className="pt-16">
          <SectionTitle>Offres <Serif>du moment</Serif></SectionTitle>
          <div className="mt-8 grid sm:grid-cols-2 gap-x-5 gap-y-10">
            {flash.map((a) => {
              const on = (alerts ?? []).includes(a.id);
              return (
                <article key={a.id}>
                  <div className="relative aspect-[16/10] rounded-[12px] overflow-hidden bg-gg-mist">
                    <ImageWithFallback src={AFR[a.cover]} alt={a.title} className="absolute inset-0 w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 h-8 px-3 rounded-full bg-gg-sun text-gg-forest text-[14px] font-bold inline-flex items-center">{a.value}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[13px] text-gg-muted">
                    <TagPill>Offre flash</TagPill>
                    {a.expires && <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> jusqu’au {new Date(a.expires).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</span>}
                  </div>
                  <h3 className="mt-2 text-[18px] font-bold text-gg-ink">{a.title}</h3>
                  <p className="mt-1 text-[14px] text-gg-text">{a.desc}</p>
                  <button
                    onClick={() => toggleAlert(a.id)}
                    aria-pressed={on}
                    className={cx('mt-4 h-11 px-4 rounded-[10px] text-[14px] font-bold inline-flex items-center gap-2 border transition', on ? 'bg-gg-mint-soft border-gg-green text-gg-forest' : 'border-gg-forest text-gg-forest hover:bg-gg-mist')}
                  >
                    {on ? <><Check className="w-4 h-4" /> Alerte activée</> : <><Bell className="w-4 h-4" /> Activer l’alerte</>}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* ===== Cartes cadeaux ===== */}
        <section className="pt-16">
          <SubTitle>Cartes cadeaux à offrir</SubTitle>
          <div className="mt-6 grid sm:grid-cols-2 gap-5">
            {gifts.map((a) => (
              <article key={a.id} className="group flex gap-4 items-center rounded-[6px] bg-gg-mist p-4">
                <div className="relative w-32 sm:w-40 flex-shrink-0 bg-white p-1.5 -rotate-[3deg] shadow-md group-hover:rotate-0 transition">
                  <ImageWithFallback src={AFR[a.cover]} alt="" className="w-full aspect-[3/2] object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-gg-serif italic text-[22px] leading-none text-gg-forest">{a.value}</div>
                  <div className="mt-1 font-bold text-[15px] text-gg-ink">{a.title}</div>
                  <p className="text-[13px] text-gg-text line-clamp-2">{a.desc}</p>
                  <button className="mt-2 inline-flex items-center gap-1 text-[14px] font-bold text-gg-green hover:underline underline-offset-4">Offrir <ChevronRight className="w-4 h-4" /></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===== Tickets ===== */}
        <section className="pt-16">
          <SubTitle>Mes tickets activités</SubTitle>
          <div className="mt-6 divide-y divide-gg-line border-y border-gg-line">
            {tickets.map((a) => {
              const isUsed = (used ?? []).includes(a.id);
              return (
                <article key={a.id} className={cx('flex items-center gap-4 py-4', isUsed && 'opacity-60')}>
                  <ImageWithFallback src={AFR[a.cover]} alt="" className="w-16 h-16 rounded-[8px] object-cover bg-gg-mist" />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-[16px] text-gg-ink">{a.title}</div>
                    <div className="text-[13px] text-gg-text">{a.desc}</div>
                  </div>
                  <GreenButton className="h-10 px-5 text-[14px]" disabled={isUsed} onClick={() => setUsed((u) => (u.includes(a.id) ? u : [...u, a.id]))}>
                    {isUsed ? 'Utilisé' : 'Utiliser'}
                  </GreenButton>
                </article>
              );
            })}
          </div>
        </section>

        {/* ===== Roue ===== */}
        <section className="pt-16">
          <div className="rounded-[6px] bg-gg-mist p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-10">
            <div className="relative w-60 h-60 flex-shrink-0">
              <div
                className="w-full h-full rounded-full ring-[10px] ring-white shadow-[0_20px_40px_-20px_rgb(5_59_28/0.5)]"
                style={{
                  background: `conic-gradient(${WHEEL_COLORS.map((c, i) => `${c} ${i * SEG}deg ${(i + 1) * SEG}deg`).join(', ')})`,
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning ? 'transform 2.6s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
                }}
              >
                {WHEEL_LABELS.map((p, i) => (
                  <span
                    key={p}
                    className="absolute left-1/2 top-1/2 -mt-[7px] w-[46%] whitespace-nowrap text-right pr-3 text-[11px] font-bold uppercase tracking-wide"
                    style={{ transform: `rotate(${i * SEG + SEG / 2 - 90}deg)`, transformOrigin: '0 7px', color: i === 0 || i === 2 || i === 4 ? '#fff' : '#053b1c' }}
                  >
                    {p}
                  </span>
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center"><Star className="w-6 h-6 text-gg-sun fill-gg-sun" /></div>
              </div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[22px] border-l-transparent border-r-transparent border-t-gg-forest" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <SectionTitle className="text-[34px]! sm:text-[42px]!">Tentez <Serif>votre chance</Serif></SectionTitle>
              <p className="mt-3 text-[15px] text-gg-text">Réduction, points ou activité offerte — un tour gratuit chaque jour.</p>
              <GreenButton className="mt-6" icon={<Sparkles className="w-4 h-4" />} onClick={spin} disabled={spinning}>{spinning ? 'Ça tourne…' : 'Tourner la roue'}</GreenButton>
              <div aria-live="polite" className="min-h-[28px] mt-4">
                {last && <span className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-white text-[14px] font-bold text-gg-forest"><Sparkles className="w-4 h-4 text-gg-green" /> Gagné : {last}</span>}
              </div>
              {(history ?? []).length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5 justify-center lg:justify-start">
                  {(history ?? []).map((h, i) => <span key={i} className="px-2.5 py-1 rounded-full text-[12px] bg-white text-gg-text">{h}</span>)}
                </div>
              )}
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
