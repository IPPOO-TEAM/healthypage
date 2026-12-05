import { Outlet, useLocation, useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Home, Gamepad2, Trophy, User, Star } from 'lucide-react';
import { ZmTopBar, ZmTabBar, ZmLegal, ZmWatermarks, WM, SWATCH } from '../../zoun-min/ui/ZmChrome';

const TABS = [
  { to: '/jeux-bien-etre/accueil', label: 'Accueil', Icon: Home },
  { to: '/jeux-bien-etre/catalogue', label: 'Catalogue', Icon: Gamepad2 },
  { to: '/jeux-bien-etre/recompenses', label: 'Récompenses', Icon: Trophy },
  { to: '/jeux-bien-etre/profil', label: 'Profil', Icon: User },
];

export default function HappyShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const isGameDetail = /\/jeux-bien-etre\/jeu\//.test(location.pathname);

  return (
    <div className="zm zm-wm zm-t-kola h-screen bg-[#f5f1e8] flex flex-col">
        <ZmWatermarks icons={WM.happy} color="#a8442c" />
      <ZmTopBar
        name="Happy Page"
        tagline="Détente & évasion"
        swatch={SWATCH.kola}
        onBack={() => (isGameDetail ? navigate(-1) : navigate('/'))}
        backLabel={isGameDetail ? 'Retour' : 'Quitter'}
        right={<span className="inline-flex items-center gap-1.5 uppercase tracking-[0.2em] text-[11px]"><Star strokeWidth={1.5} className="w-3.5 h-3.5" /> HappyStars</span>}
      />

      <main id="happy-scroll" className="flex-1 overflow-y-auto pb-[5.5rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="max-w-5xl mx-auto"><Outlet /></div>
            <ZmLegal />
          </motion.div>
        </AnimatePresence>
      </main>

      {!isGameDetail && <ZmTabBar tabs={TABS} swatch={SWATCH.kola} />}
    </div>
  );
}
