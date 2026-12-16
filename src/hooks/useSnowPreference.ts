import { useEffect, useState } from 'react';

const SNOW_PREF_EVENT = 'dear-santa:snow-toggle';
const SNOW_STORAGE_KEY = 'dear_santa_snow_enabled';

function readInitialSnowPref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.sessionStorage.getItem(SNOW_STORAGE_KEY);
    return stored === null ? true : stored === 'true';
  } catch {
    return true;
  }
}

export function useSnowPreference(): [boolean, () => void] {
  const [enabled, setEnabled] = useState<boolean>(readInitialSnowPref);

  useEffect(() => {
    const onSync = (event: Event) => {
      const custom = event as CustomEvent<boolean>;
      setEnabled(custom.detail);
    };
    window.addEventListener(SNOW_PREF_EVENT, onSync);
    return () => window.removeEventListener(SNOW_PREF_EVENT, onSync);
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    try {
      window.sessionStorage.setItem(SNOW_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage error
    }
    window.dispatchEvent(new CustomEvent<boolean>(SNOW_PREF_EVENT, { detail: next }));
  };

  return [enabled, toggle];
}
