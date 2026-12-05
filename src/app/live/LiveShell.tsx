import { Outlet, useNavigate } from 'react-router';
import { Home, Radio as RadioIcon, Tv, Calendar, Heart } from 'lucide-react';
import { ZmTopBar, ZmTabBar, ZmLegal, ZmWatermarks, WM, SWATCH } from '../../zoun-min/ui/ZmChrome';
import { LivePlayerProvider } from './LivePlayerContext';
import { LiveMiniPlayer, LiveFullPlayer } from './components/LivePlayer';
import { LanguagePicker } from '../components/LanguagePicker';

const TABS = [
  { to: '/live', label: 'Accueil', Icon: Home, end: true },
  { to: '/live/radio', label: 'Radio', Icon: RadioIcon },
  { to: '/live/tv', label: 'TV', Icon: Tv },
  { to: '/live/grille', label: 'Grille', Icon: Calendar },
  { to: '/live/favoris', label: 'Favoris', Icon: Heart },
];

export default function LiveShell() {
  const navigate = useNavigate();
  return (
    <LivePlayerProvider>
      <div className="zm zm-dark zm-wm zm-t-ocre min-h-screen bg-[#1f3b2c] text-[#f0eee4]">
          <ZmWatermarks dark icons={WM.live} color="#ead09c" />
        <ZmTopBar
          dark
          name="Live"
          tagline="Radio & TV santé"
          swatch={SWATCH.mousse}
          onBack={() => navigate('/patient/home')}
          backLabel="Retour à HEALTHY PAGE"
          right={
            <>
              <span className="hidden sm:inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e3a196] animate-pulse" /> On air
              </span>
              <LanguagePicker compact />
            </>
          }
        />

        <main className="pb-32">
          <div className="max-w-5xl mx-auto"><Outlet /></div>
          <ZmLegal dark />
        </main>

        <LiveMiniPlayer />
        <ZmTabBar dark tabs={TABS} swatch={SWATCH.mousse} />
        <LiveFullPlayer />
      </div>
    </LivePlayerProvider>
  );
}
