import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate, NavLink } from 'react-router';
import { Search, Heart, Gift, Luggage, User, ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Logo, cx } from './ui';

// Barre d'onglets mobile (à la GreenGo : Explore · Favoris · Carte cadeau · Voyages · Menu)
const TABS = [
  { id: 'explorer', path: '/voyage-loisirs/explorer', label: 'Explorer', Icon: Search },
  { id: 'favoris', path: '/voyage-loisirs/favoris', label: 'Favoris', Icon: Heart },
  { id: 'avantages', path: '/voyage-loisirs/avantages', label: 'Carte cadeau', Icon: Gift },
  { id: 'mes-voyages', path: '/voyage-loisirs/mes-voyages', label: 'Voyages', Icon: Luggage },
  { id: 'profil', path: '/voyage-loisirs/profil', label: 'Menu', Icon: User },
] as const;

const DESKTOP_LINKS = [
  { label: 'Explorer', path: '/voyage-loisirs/explorer' },
  { label: 'Carte', path: '/voyage-loisirs/carte' },
  { label: 'Expériences', path: '/voyage-loisirs/experiences' },
  { label: 'Inspirations', path: '/voyage-loisirs/inspirations' },
];

export default function VoyageShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname.endsWith('/explorer');
  const [scrolled, setScrolled] = useState(false);

  // Retour en haut à chaque changement d'écran (le conteneur défilant est partagé)
  useEffect(() => {
    document.getElementById('voyage-scroll')?.scrollTo({ top: 0 });
    setScrolled(false);
  }, [location.pathname]);

  const overlay = isHome && !scrolled;

  return (
    <div className="vy relative h-screen w-full flex flex-col bg-white">
      {/* En-tête : transparent sur le héros d'accueil, blanc ailleurs */}
      <header
        className={cx(
          'z-30 h-16 flex-shrink-0 transition-colors duration-300',
          isHome ? 'absolute inset-x-0 top-0' : 'relative',
          overlay ? 'bg-transparent text-white' : 'bg-white/95 backdrop-blur-md text-gg-forest border-b border-gg-line',
        )}
      >
        <div className="h-full max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <button onClick={() => navigate('/voyage-loisirs/explorer')} aria-label="Accueil Voyage & Loisirs" className="flex-shrink-0">
            <Logo light={overlay} />
          </button>

          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7 text-[15px] font-medium">
            {DESKTOP_LINKS.map((l) => (
              <NavLink key={l.path} to={l.path} className={({ isActive }) => cx('hover:opacity-70 transition', isActive && !overlay && 'text-gg-green')}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/landing')}
              aria-label="Retour à HEALTHY PAGE"
              className={cx(
                'h-9 w-9 sm:w-auto sm:px-3 rounded-[10px] border inline-flex items-center justify-center gap-1.5 text-[13px] font-bold transition',
                overlay ? 'border-white/80 hover:bg-white/10' : 'border-gg-forest hover:bg-gg-mist',
              )}
            >
              <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">HEALTHY PAGE</span>
            </button>
            <button
              onClick={() => navigate('/voyage-loisirs/avantages')}
              className={cx(
                'hidden md:inline-flex h-9 px-3 rounded-[10px] border items-center gap-1.5 text-[13px] font-bold transition',
                overlay ? 'border-white/80 hover:bg-white/10' : 'border-gg-forest hover:bg-gg-mist',
              )}
            >
              <Gift className="w-4 h-4" /> Carte cadeau
            </button>
            <div className="h-9 pl-2.5 pr-1 rounded-full bg-white shadow-sm border border-gg-line inline-flex items-center gap-1.5">
              <button onClick={() => navigate('/voyage-loisirs/favoris')} aria-label="Mes favoris" className="text-gg-sun">
                <Heart className="w-4 h-4 fill-gg-sun" />
              </button>
              <button onClick={() => navigate('/voyage-loisirs/profil')} aria-label="Mon compte" className="w-7 h-7 rounded-full bg-gg-mist text-gg-muted flex items-center justify-center">
                <User className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Contenu défilant */}
      <main
        id="voyage-scroll"
        onScroll={(e) => { if (isHome) setScrolled(e.currentTarget.scrollTop > 60); }}
        className="flex-1 overflow-y-auto pb-16 lg:pb-0 relative"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Barre d'onglets mobile */}
      <nav aria-label="Onglets" className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-gg-line pb-[env(safe-area-inset-bottom)]">
        <ul className="grid grid-cols-5 h-16">
          {TABS.map(({ id, path, label, Icon }) => (
            <li key={id}>
              <NavLink to={path} className="h-full flex flex-col items-center justify-center gap-1">
                {({ isActive }) => (
                  <>
                    <Icon className={cx('w-[22px] h-[22px] transition', isActive ? 'text-gg-green' : 'text-gg-muted')} strokeWidth={isActive ? 2.6 : 2} />
                    <span className={cx('text-[11px] leading-none', isActive ? 'text-gg-green font-bold' : 'text-gg-muted font-medium')}>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
