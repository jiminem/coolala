import type { ReactNode } from 'react';

export function AppViewport({ children }: { children: ReactNode }) {
  return <div className="coolala-web-app">
    <title>Coolala | Smart Cooling Sportswear</title>
    <style>{`
      html, body, #root { margin: 0; width: 100%; height: 100%; background: #180E10; }
      body { overscroll-behavior: none; }
      .coolala-web-app {
        display: flex; flex-direction: column;
        width: 100%; height: 100vh; height: 100dvh;
        box-sizing: border-box; overflow: hidden;
        padding-top: env(safe-area-inset-top, 0px);
        padding-left: env(safe-area-inset-left, 0px);
        padding-right: env(safe-area-inset-right, 0px);
        padding-bottom: env(safe-area-inset-bottom, 0px);
        background: #180E10;
      }
      .coolala-web-app > div { flex: 1; min-height: 0; }
      .coolala-web-app a, .coolala-web-app [role="button"] { touch-action: manipulation; }
      .coolala-web-app :focus-visible { outline: 2px solid #ff8d97; outline-offset: -3px; }
    `}</style>
    {children}
  </div>;
}
