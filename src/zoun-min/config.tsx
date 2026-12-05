/* ==========================================================================
   ZOUN-MIN — configuration du module
   Le module ne dépend d'aucun fichier du projet hôte. Le projet qui l'intègre
   peut, une seule fois au démarrage, injecter :
     · basePath : préfixe des URL (défaut « /zoun-min »)
     · Header / Footer : sa propre navigation et son propre pied de page
     · legal : mention légale du pied de page par défaut
   ========================================================================== */
import type { ComponentType } from 'react';
import { Link } from 'react-router';
import { MoveLeft } from 'lucide-react';

export type ZmChromeProps = { onStart: () => void };

export type ZounMinConfig = {
  basePath: string;
  Header?: ComponentType<ZmChromeProps>;
  Footer?: ComponentType<ZmChromeProps>;
  legal: string;
  homeHref: string;
  homeLabel: string;
};

const config: ZounMinConfig = {
  basePath: '/zoun-min',
  legal: '© 2026 HEALTHY PAGE. Édité par IPPOO · APTDC-Z-UP.2. Tous droits réservés.',
  homeHref: '/',
  homeLabel: 'Accueil',
};

export function configureZounMin(next: Partial<ZounMinConfig>) {
  Object.assign(config, next);
  config.basePath = '/' + config.basePath.replace(/^\/+|\/+$/g, '');
  if (config.basePath === '/') config.basePath = '';
}

export const getZounMinConfig = (): Readonly<ZounMinConfig> => config;

/** Chemins du module, toujours calculés au rendu (respectent basePath). */
export const zmPath = (sub = '') => `${config.basePath}${sub}` || '/';
export const zmHub = () => zmPath('/plantes-medicinales');
export const zmPlant = (slug: string) => `${zmHub()}/${slug}`;

/* ---------- En-tête et pied de page (surchargeables) ---------- */

function DefaultHeader() {
  return (
    <header className="sticky top-0 z-30 bg-[#f5f1e8] border-b border-[#2c3a2a]/15 [font-family:Urbanist,ui-sans-serif,system-ui,sans-serif]">
      <div className="max-w-7xl mx-auto h-16 px-5 sm:px-10 flex items-center justify-between gap-6 text-[#2c3a2a]">
        <Link to={zmPath()} className="text-[13px] tracking-[0.32em] font-medium">ZOUN-MIN</Link>
        <nav className="flex items-center gap-6 text-[13px]">
          <Link to={zmHub()} className="hidden sm:inline hover:underline underline-offset-4">Plantes médicinales</Link>
          <Link to={config.homeHref} className="inline-flex items-center gap-2 hover:underline underline-offset-4">
            <MoveLeft className="w-5 h-5" strokeWidth={1.25} aria-hidden />
            {config.homeLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}

function DefaultFooter() {
  return (
    <footer className="bg-[#2c3a2a] text-[#f0eee4] [font-family:Urbanist,ui-sans-serif,system-ui,sans-serif]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 py-8 text-[12px] leading-relaxed">{config.legal}</div>
    </footer>
  );
}

export function ZmHeader(props: ZmChromeProps) {
  const H = config.Header ?? DefaultHeader;
  return <H {...props} />;
}

export function ZmFooter(props: ZmChromeProps) {
  const F = config.Footer ?? DefaultFooter;
  return <F {...props} />;
}
