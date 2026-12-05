import { Outlet, useLocation, useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Home, BookOpen, FolderClosed, User } from 'lucide-react';
import { ZmTopBar, ZmTabBar, ZmLegal, ZmWatermarks, WM, SWATCH } from '../../zoun-min/ui/ZmChrome';

const TABS = [
  { to: '/assistance-juridique/accueil', label: 'Accueil', Icon: Home },
  { to: '/assistance-juridique/domaines', label: 'Domaines', Icon: BookOpen },
  { to: '/assistance-juridique/dossiers', label: 'Mes dossiers', Icon: FolderClosed },
  { to: '/assistance-juridique/profil', label: 'Profil', Icon: User },
];

export default function LegalShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const isDetail = /\/assistance-juridique\/(domaine|centre)\//.test(location.pathname);

  return (
    <div className="zm zm-wm zm-t-indigo h-screen bg-[#f5f1e8] flex flex-col">
        <ZmWatermarks icons={WM.justice} color="#2f5a94" />
      <ZmTopBar
        name="Justice Page"
        tagline="Tes droits, expliqués"
        swatch={SWATCH.indigo}
        onBack={() => (isDetail ? navigate(-1) : navigate('/'))}
        backLabel={isDetail ? 'Retour' : 'Quitter'}
        right={<span className="uppercase tracking-[0.2em] text-[11px]">Bénin</span>}
      />

      <main id="legal-scroll" className="flex-1 overflow-y-auto pb-[5.5rem]">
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

      {!isDetail && <ZmTabBar tabs={TABS} swatch={SWATCH.indigo} />}
    </div>
  );
}
