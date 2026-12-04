import type { RoutePoint } from '@/services/route-demo';

export function RouteMap({ route, progress, name }: { route: RoutePoint[]; progress: number; name: string }) {
  const point = route[progress];
  const path = route.map(p => `${p.x * 4},${p.y * 4}`).join(' ');
  const completed = route.slice(0, progress + 1).map(p => `${p.x * 4},${p.y * 4}`).join(' ');
  return <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', maxHeight: 450, borderRadius: 18, overflow: 'hidden', background: '#DFE8D4' }}>
    <svg viewBox="0 0 400 400" preserveAspectRatio="none" width="100%" height="100%" role="img" aria-label={`Fictional route map: ${name}'s moving preview position and completed trail`}>
      <rect width="400" height="400" fill="#E4EAD9" />
      <path d="M25 -20 C120 65 -20 160 50 235 S130 340 50 440" stroke="#ADD1DB" strokeWidth="47" fill="none" />
      <path d="M0 95 L400 45 M0 230 L400 180 M85 0 L130 400 M310 0 L355 400 M0 350 L400 295" stroke="#F9FAEF" strokeWidth="18" fill="none" />
      <path d="M0 95 L400 45 M0 230 L400 180 M85 0 L130 400 M310 0 L355 400 M0 350 L400 295" stroke="#CFD4C4" strokeWidth="1" fill="none" />
      <rect x="180" y="140" width="95" height="100" rx="18" fill="#C0D6AC" />
      <rect x="195" y="158" width="30" height="55" fill="#9EC1A4" stroke="#FFF" />
      <rect x="233" y="158" width="30" height="55" fill="#9EC1A4" stroke="#FFF" />
      <path d="M40 380 Q130 250 85 140 M365 370 Q290 300 330 230" stroke="#A7C08C" strokeWidth="26" fill="none" />
      <text x="185" y="252" fill="#68845C" fontSize="10" fontFamily="system-ui">SPORTS COURTS</text>
      <text x="130" y="112" fill="#87977C" fontSize="11" fontFamily="system-ui" transform="rotate(-8 130 112)">Riverside Avenue</text>
      <text x="145" y="359" fill="#87977C" fontSize="11" fontFamily="system-ui">Park Loop</text>
      <polyline points={path} fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={path} fill="none" stroke="#8F9D86" strokeWidth="4" strokeDasharray="4 6" strokeLinejoin="round" />
      <polyline points={completed} fill="none" stroke="#E63859" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={route[0].x * 4} cy={route[0].y * 4} r="7" fill="#203C2A" stroke="white" strokeWidth="3" />
    </svg>
    <div style={{ position: 'absolute', left: `${point.x}%`, top: `${point.y}%`, transform: 'translate(-50%, -50%)', transition: 'left 0.9s linear, top 0.9s linear', pointerEvents: 'none' }}>
      <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#E63859', border: '4px solid white', boxShadow: '0 0 0 9px #E638592A, 0 2px 8px #0004' }} />
      <span style={{ position: 'absolute', top: -25, left: '50%', transform: 'translateX(-50%)', background: '#3B101B', color: 'white', borderRadius: 5, padding: '3px 7px', font: '600 11px system-ui', whiteSpace: 'nowrap' }}>{name} (preview)</span>
    </div>
    <span style={{ position: 'absolute', top: 12, left: 12, padding: '7px 10px', background: '#FFFFFFED', borderRadius: 20, color: '#304337', font: '700 10px system-ui', letterSpacing: 1 }}>FICTIONAL ROUTE PLAYBACK</span>
    <span style={{ position: 'absolute', bottom: 12, right: 12, padding: 6, background: '#FFFFFFDC', borderRadius: 5, font: '10px system-ui', color: '#304337' }}>Illustration / not a navigation map</span>
  </div>;
}
