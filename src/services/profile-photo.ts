let photo: string | null = null;
const listeners = new Set<() => void>();
export function readPhoto() { return photo; }
export function savePhoto(value: string | null) { photo = value; listeners.forEach(listener => listener()); return false; }
export function subscribePhoto(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; }
