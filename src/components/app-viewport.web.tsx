import type { ReactNode } from 'react';
import { useAppTheme } from '@/stores/appearance-store';

export function AppViewport({ children }: { children: ReactNode }) {
  const { colors, mode } = useAppTheme();
  return <div className="coolala-web-app">
    <title>Coolala | Smart Cooling Sportswear</title>
    <meta name="theme-color" content={colors.background} />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <style>{`
      html, body, #root { margin: 0; width: 100%; height: 100%; background: ${colors.background}; }
      :root { color-scheme: ${mode}; }
      body { overscroll-behavior: none; }
      .coolala-web-app {
        display: flex; flex-direction: column;
        width: 100%; height: 100vh; height: 100dvh;
        box-sizing: border-box; overflow: hidden;
        padding-top: env(safe-area-inset-top, 0px);
        padding-left: env(safe-area-inset-left, 0px);
        padding-right: env(safe-area-inset-right, 0px);
        padding-bottom: env(safe-area-inset-bottom, 0px);
        background: ${colors.background};
      }
      .coolala-web-app > div { flex: 1; min-height: 0; }
      .coolala-web-app a, .coolala-web-app [role="button"] { touch-action: manipulation; }
      .coolala-web-app :focus-visible { outline: 2px solid ${colors.accentText}; outline-offset: -3px; }
    `}</style>
    {children}
  </div>;
}
