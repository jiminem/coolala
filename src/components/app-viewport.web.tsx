import type { ReactNode } from 'react';

export function AppViewport({ children }: { children: ReactNode }) {
  return <div className="coolala-web-app">
    <title>Coolala | Smart Cooling Sportswear</title>
    <style>{`
      html, body, #root { margin: 0; width: 100%; height: 100%; background: #101713; }
      body { overscroll-behavior: none; }
      .coolala-web-app {
        display: flex; flex-direction: column;
        width: 100%; height: 100vh; height: 100dvh;
        box-sizing: border-box; overflow: hidden;
        padding-top: env(safe-area-inset-top, 0px);
        padding-left: env(safe-area-inset-left, 0px);
        padding-right: env(safe-area-inset-right, 0px);
        background: #101713;
      }
      .coolala-web-app > div { flex: 1; min-height: 0; }
      .coolala-web-app [role="tablist"] {
        padding-bottom: max(12px, env(safe-area-inset-bottom, 0px)) !important;
        height: calc(64px + max(12px, env(safe-area-inset-bottom, 0px))) !important;
      }
      .coolala-web-app a, .coolala-web-app [role="button"] { touch-action: manipulation; }
      .coolala-web-app :focus-visible { outline: 2px solid #b7e49c; outline-offset: -3px; }
    `}</style>
    {children}
  </div>;
}
