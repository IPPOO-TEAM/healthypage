import { lazy, Suspense, useEffect, useState } from 'react';
import { AppRouter } from './routes';
import { LocaleProvider } from './i18n';
import { AIAssistant } from './components/AIAssistant';
import { UniversalAuthProvider } from './auth/UniversalAuth';
import { GlobalTranslator } from './i18n/GlobalTranslator';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OfflineBanner } from './components/OfflineBanner';
import { HpToaster } from './components/Notify';
import { installCSP } from './components/csp';
import { installAutoFlush } from './components/offlineQueue';
import { replayMutation } from './components/api';

const InstallBanner = lazy(() =>
  import('./components/InstallBanner').then((m) => ({ default: m.InstallBanner }))
);

// Installer la CSP avant tout rendu (idempotent, no-op côté Node).
try { installCSP(); } catch { /* noop */ }
// Rejeu automatique des mutations enfilées hors-ligne à la reconnexion.
try { installAutoFlush(replayMutation); } catch { /* noop */ }

export default function App() {
  const [pwaReady, setPwaReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import('./components/pwa').then(({ installPWA }) => {
      if (cancelled) return;
      try { installPWA(); } catch { /* noop */ }
      setPwaReady(true);
    }).catch(() => { /* noop */ });
    return () => { cancelled = true; };
  }, []);

  return (
    <ErrorBoundary>
      <a href="#hp-main" className="hp-skip-link">Aller au contenu principal</a>
      <OfflineBanner />
      <LocaleProvider>
        <UniversalAuthProvider>
          <div id="hp-main" tabIndex={-1}>
            <AppRouter />
          </div>
          <AIAssistant />
          <GlobalTranslator />
          <HpToaster />
          {pwaReady && (
            <ErrorBoundary scope="install-banner">
              <Suspense fallback={null}>
                <InstallBanner />
              </Suspense>
            </ErrorBoundary>
          )}
        </UniversalAuthProvider>
      </LocaleProvider>
    </ErrorBoundary>
  );
}
