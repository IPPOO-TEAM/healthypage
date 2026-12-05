import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

/**
 * Bandeau global affiché quand la connexion réseau est perdue.
 * Annoncé aux lecteurs d'écran (role="status").
 */
export function OfflineBanner() {
  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine,
  );

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  if (online) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-0 inset-x-0 z-[9998] flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 text-white text-sm font-bold shadow"
    >
      <WifiOff className="w-4 h-4" aria-hidden="true" />
      <span>Connexion perdue — vos modifications seront enregistrées dès le retour en ligne.</span>
    </div>
  );
}

export default OfflineBanner;
