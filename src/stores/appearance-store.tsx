import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';
import { readMode, saveMode, subscribeMode, type ColorMode } from '@/services/theme-preference';

export const lightColors = {
  background: '#FFFFFF', surface: '#FFFFFF', raised: '#FAF6F7', hero: '#FFF0F3',
  text: '#291A20', muted: '#735D66', border: '#E8DCE1', accent: '#C12C48',
  accentText: '#AA203C', pill: '#FCE8ED', secondary: '#F5E9ED', selected: '#FFE2E9', error: '#AB253B',
};
export type AppColors = typeof lightColors;
const darkColors: AppColors = {
  background: '#180E10', surface: '#25171B', raised: '#211215', hero: '#431B25',
  text: '#FFF0F2', muted: '#C6ADB3', border: '#493037', accent: '#D83454',
  accentText: '#FF9DAD', pill: '#4B202B', secondary: '#3A222A', selected: '#512430', error: '#F7B4A6',
};
const serverMode = (): ColorMode => 'light';
const Context = createContext<{ mode: ColorMode; colors: AppColors; setMode: (mode: ColorMode) => void } | null>(null);
export function AppearanceProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribeMode, readMode, serverMode);
  return <Context.Provider value={{ mode, colors: mode === 'dark' ? darkColors : lightColors, setMode: saveMode }}>{children}</Context.Provider>;
}
export function useAppTheme() {
  const theme = useContext(Context);
  if (!theme) throw new Error('AppearanceProvider is required');
  return theme;
}
