import { Outlet, useNavigate } from 'react-router';
import { Home, Compass, Search, Library, User, Sparkles } from 'lucide-react';
import { ZmTopBar, ZmTabBar, ZmLegal, ZmWatermarks, WM, SWATCH } from '../../zoun-min/ui/ZmChrome';
import { PodcastPlayerProvider, usePodcastPlayer } from './PodcastPlayerContext';
import MiniPlayer from './components/MiniPlayer';
import FullPlayer from './components/FullPlayer';
import { usePodcastNotifications } from './usePodcastNotifications';
import { useT } from '../i18n';
import { LanguagePicker } from '../components/LanguagePicker';

function useTabs() {
  const { t } = useT();
  return [
    { to: '/podcast', label: t('nav.home'), Icon: Home, end: true },
    { to: '/podcast/pour-vous', label: t('nav.foryou'), Icon: Sparkles },
    { to: '/podcast/decouvrir', label: t('nav.discover'), Icon: Compass },
    { to: '/podcast/recherche', label: t('nav.search'), Icon: Search },
    { to: '/podcast/bibliotheque', label: t('nav.library'), Icon: Library },
    { to: '/podcast/profil', label: t('nav.profile'), Icon: User },
  ];
}

function NotificationPoller() {
  const { prefs } = usePodcastPlayer();
  usePodcastNotifications(prefs.lang);
  return null;
}

export default function PodcastShell() {
  const navigate = useNavigate();
  const TABS = useTabs();
  return (
    <PodcastPlayerProvider>
      <div className="zm zm-wm zm-t-bissap min-h-screen bg-[#f5f1e8] text-[#2c3a2a]">
          <ZmWatermarks icons={WM.podcast} color="#8a2335" />
        <ZmTopBar
          name="Podcast"
          tagline="Voix de la santé"
          swatch={SWATCH.bissap}
          onBack={() => navigate('/patient/home')}
          backLabel="Retour à HEALTHY PAGE"
          right={<LanguagePicker compact />}
        />

        <main className="pb-32">
          <div className="max-w-5xl mx-auto"><Outlet /></div>
          <ZmLegal />
        </main>

        <NotificationPoller />
        <MiniPlayer />
        <ZmTabBar tabs={TABS} swatch={SWATCH.bissap} />
        <FullPlayer />
      </div>
    </PodcastPlayerProvider>
  );
}
