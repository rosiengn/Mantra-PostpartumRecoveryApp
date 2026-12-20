import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

/**
 * Small localStorage layer so a demo session survives a page reload.
 *
 * Everything lives on this device only: there is no account or server yet.
 * Keys are namespaced and versioned, so a future change to the saved shape can
 * bump the version instead of reading stale data.
 *
 * Visiting the app with `?reset` in the URL clears everything saved here and
 * starts again from the splash screen (handy when showing the demo).
 */
const PREFIX = "mantra:v1:";

function storage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    // Private browsing or blocked storage: run without saving.
    return null;
  }
}

export function loadSaved<T>(key: string, fallback: T): T {
  const s = storage();
  if (!s) return fallback;
  try {
    const raw = s.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T) {
  const s = storage();
  if (!s) return;
  try {
    s.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Quota exceeded or storage blocked: keep working in memory.
  }
}

export function clearSaved() {
  const s = storage();
  if (!s) return;
  try {
    for (let i = s.length - 1; i >= 0; i--) {
      const k = s.key(i);
      if (k && k.startsWith(PREFIX)) s.removeItem(k);
    }
  } catch {
    /* ignore */
  }
}

/** Clears saved data when the page is opened with `?reset` in the URL. */
export function resetIfRequested() {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (!url.searchParams.has("reset")) return;
  clearSaved();
  url.searchParams.delete("reset");
  window.history.replaceState(null, "", url.pathname + url.search + url.hash);
}

/**
 * useState that is read from and written to localStorage under `key`.
 * `initial` is used only when nothing has been saved yet.
 */
export function usePersistentState<T>(
  key: string,
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    const fallback = typeof initial === "function" ? (initial as () => T)() : initial;
    return loadSaved(key, fallback);
  });
  useEffect(() => {
    save(key, value);
  }, [key, value]);
  return [value, setValue];
}

/** Today's date as yyyy-mm-dd in the device's own time zone (not UTC). */
export function localDay(d: Date = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
