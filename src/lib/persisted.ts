/** A small value kept in localStorage, for useSyncExternalStore. Also follows changes in other tabs. */
export function persisted<T>(key: string, fallback: T, isValid: (v: unknown) => v is T) {
  let value = fallback;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
      value = isValid(parsed) ? parsed : fallback;
    } catch {
      value = fallback;
    }
    loaded = true;
  };

  return {
    get: () => {
      if (!loaded) load();
      return value;
    },
    getServer: () => fallback,
    set: (next: T) => {
      value = next;
      loaded = true;
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Private mode or full storage: keep it in memory only.
      }
      listeners.forEach((l) => l());
    },
    subscribe: (listener: () => void) => {
      const onStorage = (e: StorageEvent) => {
        if (e.key !== key) return;
        load();
        listener();
      };
      listeners.add(listener);
      window.addEventListener('storage', onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', onStorage);
      };
    },
  };
}
