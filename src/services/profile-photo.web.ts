const key = 'coolala-profile-photo';
let photo: string | null = null;
let loaded = false;
const listeners = new Set<() => void>();
export function validPhoto(value: string | null): boolean {
  return value === null || (value.length <= 2000000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value));
}
export function readPhoto() {
  if (!loaded) {
    try {
      const saved = window.localStorage.getItem(key);
      photo = validPhoto(saved) ? saved : null;
      loaded = true;
    } catch { /* Keep the in-memory photo if storage is disabled. */ }
  }
  return photo;
}
export function savePhoto(value: string | null) {
  if (!validPhoto(value)) throw new Error('Invalid local photo format.');
  photo = value;
  loaded = true;
  let persisted = true;
  try {
    if (value) window.localStorage.setItem(key, value);
    else window.localStorage.removeItem(key);
  } catch { persisted = false; }
  listeners.forEach(listener => listener());
  return persisted;
}
export function subscribePhoto(listener: () => void) {
  listeners.add(listener);
  const changed = (event: StorageEvent) => {
    if (event.key === key || event.key === null) { loaded = false; listener(); }
  };
  window.addEventListener('storage', changed);
  return () => { listeners.delete(listener); window.removeEventListener('storage', changed); };
}
