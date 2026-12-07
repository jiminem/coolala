export type ColorMode = 'light' | 'dark';
const key = 'coolala-appearance';
let fallback: ColorMode = 'light';
let override: ColorMode | null = null;
const listeners = new Set<() => void>();
export function readMode(): ColorMode {
  if (override) return override;
  try {
    const value = window.localStorage.getItem(key);
    return value === 'dark' ? 'dark' : 'light';
  } catch { return fallback; }
}
export function saveMode(value: ColorMode) {
  fallback = value;
  override = value;
  try { window.localStorage.setItem(key, value); } catch { /* Private browsing may disable storage. */ }
  listeners.forEach(listener => listener());
}
export function subscribeMode(listener: () => void) {
  listeners.add(listener);
  const changed = (event: StorageEvent) => { if (event.key === key || event.key === null) { override = null; listener(); } };
  window.addEventListener('storage', changed);
  return () => { listeners.delete(listener); window.removeEventListener('storage', changed); };
}
