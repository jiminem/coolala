import type { ReactNode } from 'react';

export function PhoneFrame({ children }: { children: ReactNode }) {
  if (!__DEV__) return <>{children}</>;

  return <div className="phone-stage">
    <style>{`
      .phone-stage {
        height: 100vh; height: 100dvh; box-sizing: border-box;
        display: flex; align-items: center; justify-content: center;
        padding: 24px; overflow: hidden;
        background: radial-gradient(ellipse at 50% 35%, #35483c 0%, #19241e 50%, #0b110e 100%);
      }
      .coolala-phone {
        width: 414px; max-width: 100%; height: min(896px, calc(100dvh - 48px));
        box-sizing: border-box; display: flex; flex-direction: column;
        border: 7px solid #080b09; border-radius: 48px;
        background: #101713; overflow: hidden; position: relative;
        box-shadow: 0 0 0 2px #566057, 0 0 0 4px #1c251f, 0 28px 70px #0009;
      }
      .phone-status {
        height: 44px; flex-shrink: 0; display: flex; align-items: center;
        justify-content: space-between; padding: 0 22px;
        color: #edf4e9; font: 600 12px system-ui, sans-serif;
        position: relative; user-select: none;
      }
      .phone-island {
        position: absolute; left: 50%; transform: translateX(-50%);
        top: 8px; width: 112px; height: 27px; border-radius: 20px;
        background: #050806;
      }
      .phone-island::after {
        content: ''; position: absolute; right: 10px; top: 9px;
        width: 8px; height: 8px; border-radius: 50%; background: #15241f;
      }
      .phone-app { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }
      .phone-app > div { flex: 1; min-height: 0; }
      .phone-home { height: 16px; flex-shrink: 0; background: #18221c; display: flex; align-items: center; justify-content: center; }
      .phone-home::after { content: ''; width: 110px; height: 4px; border-radius: 4px; background: #d6e1d9; }
      @media (max-width: 460px) {
        .phone-stage { padding: 12px; }
        .coolala-phone { height: calc(100dvh - 24px); border-width: 5px; border-radius: 36px; }
      }
    `}</style>
    <div className="coolala-phone">
      <div className="phone-status" aria-hidden="true"><span>9:41</span><div className="phone-island" /><span>LTE &#9646;&#9646;&#9646; &#9648;</span></div>
      <div className="phone-app">{children}</div>
      <div className="phone-home" aria-hidden="true" />
    </div>
  </div>;
}
