/* ==========================================================================
   ZOUN-MIN — routes prêtes à brancher dans un routeur React Router (v7).
     createBrowserRouter([ ...zounMinRoutes(), …autres routes ])
   Les chemins suivent `basePath` (voir configureZounMin).
   ========================================================================== */
import { Suspense, lazy } from 'react';
import type { ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router';
import type { RouteObject } from 'react-router';
import { getZounMinConfig } from './config';

const ZounMinScreen = lazy(() => import('./screens/ZounMinScreen'));
const ZounMinPlantesScreen = lazy(() => import('./screens/ZounMinPlantesScreen'));
const ZounMinPlanteScreen = lazy(() => import('./screens/ZounMinPlanteScreen'));

function Loading() {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="flex items-center justify-center min-h-[40vh]">
      <span className="sr-only">Chargement…</span>
      <div className="w-24 h-px bg-[#2c3a2a]/40 animate-pulse" aria-hidden="true" />
    </div>
  );
}

/** Coque d'une page ZOUN-MIN : scope `.zm zm-ref`, fond lin, défilement interne. */
export function ZounMinShell({ children }: { children: ReactNode }) {
  return (
    <div className="zm zm-ref h-screen overflow-y-auto bg-[#f5f1e8]">
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </div>
  );
}

function useHome() {
  const navigate = useNavigate();
  return () => navigate(getZounMinConfig().homeHref);
}

export function ZounMinHomeRoute() {
  const home = useHome();
  return <ZounMinShell><ZounMinScreen onStart={home} /></ZounMinShell>;
}

export function ZounMinPlantesRoute() {
  const home = useHome();
  return <ZounMinShell><ZounMinPlantesScreen onStart={home} /></ZounMinShell>;
}

export function ZounMinPlanteRoute() {
  const home = useHome();
  const { slug = '' } = useParams();
  return <ZounMinShell><ZounMinPlanteScreen slug={slug} onStart={home} /></ZounMinShell>;
}

export function zounMinRoutes(): RouteObject[] {
  const base = getZounMinConfig().basePath;
  return [
    { path: base || '/', Component: ZounMinHomeRoute },
    { path: `${base}/plantes-medicinales`, Component: ZounMinPlantesRoute },
    { path: `${base}/plantes-medicinales/:slug`, Component: ZounMinPlanteRoute },
  ];
}
