import { useNavigate } from 'react-router';
import {
  Bell, CreditCard, Shield, HelpCircle, Globe, ChevronRight, Sparkles, LogOut, Languages,
  Luggage, MessageCircle, Star, User, BadgeCheck, Map, Gift,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { usePatientPreferences, useStoredState } from '../../components/useStoredState';
import { INTENT_LABEL, Intent } from '../data';
import { Container, SubTitle, Serif, OutlineButton, cx } from '../ui';

const INTENTS: Intent[] = ['souffler', 'nature', 'spa', 'meditation', 'detox', 'famille', 'senior', 'cure'];

export default function ProfilScreen() {
  const navigate = useNavigate();
  const { prefs, update } = usePatientPreferences();
  const [points] = useStoredState<number>('voyage:points', 1240);

  const groups: { title: string; items: { Icon: LucideIcon; label: string; sub: string; onClick: () => void }[] }[] = [
    {
      title: 'Paiement & sécurité',
      items: [
        { Icon: CreditCard, label: 'Moyens de paiement', sub: 'Mobile money, carte bancaire', onClick: () => {} },
        { Icon: Shield, label: 'Sécurité du compte', sub: 'Mot de passe, double authentification', onClick: () => {} },
        { Icon: Languages, label: 'Langue', sub: prefs.language ?? 'Français', onClick: () => {} },
      ],
    },
    {
      title: 'Aide',
      items: [
        { Icon: HelpCircle, label: 'Besoin d’aide ?', sub: 'Articles & contact du support', onClick: () => navigate('/voyage-loisirs/conciergerie') },
        { Icon: Map, label: 'Carte des lieux', sub: 'Tous nos lieux autour de l’Afrique', onClick: () => navigate('/voyage-loisirs/carte') },
        { Icon: Globe, label: 'À propos de HEALTHY PAGE', sub: 'Mission & contacts', onClick: () => navigate('/a-propos') },
      ],
    },
  ];

  return (
    <Container className="pb-16 max-w-[960px]">
      {/* Identité */}
      <section className="pt-8 flex items-center gap-4">
        <span className="w-20 h-20 rounded-full bg-gg-mist text-gg-muted flex items-center justify-center flex-shrink-0"><User className="w-9 h-9" /></span>
        <div className="min-w-0 flex-1">
          <h1 className="font-gg font-bold text-[32px] sm:text-[40px] leading-[1.05] tracking-[-0.03em] text-gg-forest">Bonjour <Serif>voyageur</Serif></h1>
          <div className="mt-1 inline-flex items-center gap-1.5 text-[14px] text-gg-text"><BadgeCheck className="w-4 h-4 text-gg-green" /> Niveau Or · {(points ?? 0).toLocaleString('fr-FR')} points</div>
        </div>
      </section>

      {/* Raccourcis */}
      <section className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { Icon: Luggage, label: 'Mes voyages', to: '/voyage-loisirs/mes-voyages' },
          { Icon: MessageCircle, label: 'Messagerie', to: '/voyage-loisirs/messages' },
          { Icon: Star, label: 'Mes avis', to: '/voyage-loisirs/mes-voyages' },
          { Icon: Gift, label: 'Carte cadeau', to: '/voyage-loisirs/avantages' },
        ].map(({ Icon, label, to }) => (
          <button key={label} onClick={() => navigate(to)} className="group text-left rounded-[6px] bg-gg-mist p-4 hover:bg-gg-mint-soft transition">
            <span className="w-10 h-10 rounded-full bg-gg-mint text-gg-forest flex items-center justify-center"><Icon className="w-5 h-5" /></span>
            <div className="mt-3 font-bold text-[15px] text-gg-forest inline-flex items-center gap-1">{label} <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" /></div>
          </button>
        ))}
      </section>

      {/* Préférences bien-être */}
      <section className="mt-12">
        <SubTitle>Mon intention du moment</SubTitle>
        <p className="mt-1 text-[14px] text-gg-text">Elle personnalise Explorer et les résultats de recherche.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {INTENTS.map((i) => {
            const active = prefs.preferredFormule === i;
            return (
              <button
                key={i}
                aria-pressed={active}
                onClick={() => update({ preferredFormule: active ? undefined : i })}
                className={cx('h-10 px-4 rounded-full text-[14px] font-bold border transition inline-flex items-center gap-1.5', active ? 'bg-gg-green text-white border-gg-green' : 'bg-white text-gg-forest border-gg-line hover:border-gg-forest')}
              >
                {active && <Sparkles className="w-3.5 h-3.5" />}
                {INTENT_LABEL[i]}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <SubTitle>Notifications</SubTitle>
        <div className="mt-4 divide-y divide-gg-line border-y border-gg-line">
          <Toggle Icon={Bell} label="Notifications email" sub="Offres flash, baisses de prix, rappels" value={!!prefs.notificationsEmail} onChange={(v) => update({ notificationsEmail: v })} />
          <Toggle Icon={MessageCircle} label="Notifications SMS" sub="Confirmation et rappels de séjour" value={!!prefs.notificationsSms} onChange={(v) => update({ notificationsSms: v })} />
          <Toggle Icon={Sparkles} label="Mouvement réduit" sub="Limiter les animations" value={!!prefs.reducedMotion} onChange={(v) => update({ reducedMotion: v })} />
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.title} className="mt-12">
          <SubTitle>{g.title}</SubTitle>
          <div className="mt-4 divide-y divide-gg-line border-y border-gg-line">
            {g.items.map((it) => (
              <button key={it.label} onClick={it.onClick} className="group w-full flex items-center gap-4 py-4 text-left">
                <it.Icon className="w-5 h-5 text-gg-forest flex-shrink-0" />
                <span className="flex-1 min-w-0">
                  <span className="block font-bold text-[15px] text-gg-ink">{it.label}</span>
                  <span className="block text-[13px] text-gg-muted truncate">{it.sub}</span>
                </span>
                <ChevronRight className="w-5 h-5 text-gg-forest group-hover:translate-x-0.5 transition" />
              </button>
            ))}
          </div>
        </section>
      ))}

      <OutlineButton className="mt-10 w-full h-12" icon={<LogOut className="w-4 h-4" />} onClick={() => navigate('/landing')}>Quitter l’app Voyage</OutlineButton>
    </Container>
  );
}

function Toggle({ Icon, label, sub, value, onChange }: { Icon: LucideIcon; label: string; sub: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={value} onClick={() => onChange(!value)} className="w-full flex items-center gap-4 py-4 text-left">
      <Icon className="w-5 h-5 text-gg-forest flex-shrink-0" />
      <span className="flex-1 min-w-0">
        <span className="block font-bold text-[15px] text-gg-ink">{label}</span>
        <span className="block text-[13px] text-gg-muted">{sub}</span>
      </span>
      <span className={cx('relative w-12 h-7 rounded-full transition flex-shrink-0', value ? 'bg-gg-green' : 'bg-gg-line')} aria-hidden>
        <span className={cx('absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all', value ? 'left-6' : 'left-1')} />
      </span>
    </button>
  );
}
