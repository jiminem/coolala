export type ColorMode = 'light' | 'dark';
let mode: ColorMode = 'light';
const listeners = new Set<() => void>();
export function readMode(): ColorMode { return mode; }
export function saveMode(value: ColorMode) { mode = value; listeners.forEach(listener => listener()); }
export function subscribeMode(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; }
