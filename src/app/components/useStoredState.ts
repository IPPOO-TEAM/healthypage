import { useCallback, useEffect, useState } from 'react';
import { safeStorage } from './safeStorage';

function readKey<T>(key: string, fallback: T): T {
  return safeStorage.getJSON<T>(key, fallback);
}

export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => readKey(key, initial));

  useEffect(() => {
    safeStorage.setJSON(key, value);
    try {
      window.dispatchEvent(new CustomEvent('hp-storage-changed', { detail: { key } }));
    } catch {}
  }, [key, value]);

  useEffect(() => {
    const sync = () => {
      setValue((prev) => {
        const next = readKey(key, initial);
        return JSON.stringify(prev) === JSON.stringify(next) ? prev : next;
      });
    };
    const onStorage = (e: StorageEvent) => { if (e.key === key) sync(); };
    const onCustom = (e: Event) => {
      const k = (e as CustomEvent).detail?.key;
      if (k === key) sync();
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('hp-storage-changed', onCustom as EventListener);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('hp-storage-changed', onCustom as EventListener);
    };
  }, [key]);

  const reset = useCallback(() => {
    safeStorage.del(key);
    setValue(initial);
  }, [key, initial]);

  return [value, setValue, reset] as const;
}

export interface PatientPreferences {
  preferredDestination?: string;
  preferredFormule?: string;
  preferredDuration?: number;
  notificationsEmail?: boolean;
  notificationsSms?: boolean;
  language?: string;
  reducedMotion?: boolean;
  lastBooking?: { sejourId: string; startISO: string; nights: number; guests: number } | null;
  sejourFavorites?: string[];
  experienceFavorites?: string[];
  eventFavorites?: string[];
}

const PREF_KEY = 'healthy-page:preferences';
const PREF_DEFAULTS: PatientPreferences = {
  notificationsEmail: true,
  notificationsSms: false,
  reducedMotion: false,
  sejourFavorites: [],
  experienceFavorites: [],
  eventFavorites: [],
};

export function usePatientPreferences() {
  const [prefs, setPrefs] = useStoredState<PatientPreferences>(PREF_KEY, PREF_DEFAULTS);

  const update = useCallback((patch: Partial<PatientPreferences>) => {
    setPrefs((p) => ({ ...p, ...patch }));
  }, [setPrefs]);

  const toggleSejourFavorite = useCallback((sejourId: string) => {
    setPrefs((p) => {
      const list = p.sejourFavorites ?? [];
      const next = list.includes(sejourId) ? list.filter((x) => x !== sejourId) : [...list, sejourId];
      return { ...p, sejourFavorites: next };
    });
  }, [setPrefs]);

  const isSejourFavorite = useCallback(
    (sejourId: string) => (prefs.sejourFavorites ?? []).includes(sejourId),
    [prefs.sejourFavorites]
  );

  const toggleIn = useCallback((field: 'experienceFavorites' | 'eventFavorites', id: string) => {
    setPrefs((p) => {
      const list = p[field] ?? [];
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
      return { ...p, [field]: next };
    });
  }, [setPrefs]);

  const toggleExperienceFavorite = useCallback((id: string) => toggleIn('experienceFavorites', id), [toggleIn]);
  const isExperienceFavorite = useCallback(
    (id: string) => (prefs.experienceFavorites ?? []).includes(id),
    [prefs.experienceFavorites]
  );
  const toggleEventFavorite = useCallback((id: string) => toggleIn('eventFavorites', id), [toggleIn]);
  const isEventFavorite = useCallback(
    (id: string) => (prefs.eventFavorites ?? []).includes(id),
    [prefs.eventFavorites]
  );

  return {
    prefs, update,
    toggleSejourFavorite, isSejourFavorite,
    toggleExperienceFavorite, isExperienceFavorite,
    toggleEventFavorite, isEventFavorite,
  };
}
