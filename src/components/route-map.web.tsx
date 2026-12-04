import type { RoutePoint } from '@/services/route-demo';

export function RouteMap({ route, progress, name }: { route: RoutePoint[]; progress: number; name: string }) {
  const point = route[progress];
  const path = route.map(p => `${p.x * 4},${p.y * 4}`).join(' ');
  const completed = route.slice(0, progress + 1).map(p => `${p.x * 4},${p.y * 4}`).join(' ');
  return <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', maxHeight: 480, borderRadius: 0, overflow: 'hidden', background: '#222A35' }}>
    <svg viewBox="0 0 400 400" preserveAspectRatio="none" width="100%" height="100%" role="img" aria-label={`Fictional route map: ${name}'s moving preview position and completed trail`}>
      <defs><filter id="route-glow"><feGaussianBlur stdDeviation="3" /></filter></defs>
      <rect width="400" height="400" fill="#29323D" />
      <path d="M15 150 L165 130 L220 90 L390 110 M140 0 L170 90 L200 125 L185 310 L225 400 M0 300 L120 280 L200 300 L400 250 M260 0 L240 85 L285 175 L260 400" stroke="#6555A9" strokeWidth="4" fill="none" />
      <path d="M25 -20 C120 65 -20 160 50 235 S130 340 50 440" stroke="#214C61" strokeWidth="47" fill="none" />
      <path d="M0 95 L400 45 M0 230 L400 180 M85 0 L130 400 M310 0 L355 400 M0 350 L400 295" stroke="#414C5D" strokeWidth="18" fill="none" />
      <path d="M0 95 L400 45 M0 230 L400 180 M85 0 L130 400 M310 0 L355 400 M0 350 L400 295" stroke="#1D2530" strokeWidth="1" fill="none" />
      <rect x="180" y="140" width="95" height="100" rx="18" fill="#283E3A" />
      <rect x="195" y="158" width="30" height="55" fill="#3B5551" stroke="#FFF" />
      <rect x="233" y="158" width="30" height="55" fill="#3B5551" stroke="#FFF" />
      <path d="M40 380 Q130 250 85 140 M365 370 Q290 300 330 230" stroke="#304444" strokeWidth="26" fill="none" />
      <text x="185" y="252" fill="#8BA8A1" fontSize="10" fontFamily="system-ui">SPORTS COURTS</text>
      <text x="130" y="112" fill="#B2BACA" fontSize="11" fontFamily="system-ui" transform="rotate(-8 130 112)">Riverside Avenue</text>
      <text x="145" y="359" fill="#B2BACA" fontSize="11" fontFamily="system-ui">Park Loop</text>
      <polyline points={path} fill="none" stroke="#4C3C95" strokeWidth="10" opacity="0.7" filter="url(#route-glow)" strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={path} fill="none" stroke="#7569D7" strokeWidth="4" strokeDasharray="4 6" strokeLinejoin="round" />
      <polyline points={completed} fill="none" stroke="#FA4269" strokeWidth="12" opacity="0.6" filter="url(#route-glow)" strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={completed} fill="none" stroke="#FF6F8A" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={route[0].x * 4} cy={route[0].y * 4} r="7" fill="#C9324B" stroke="white" strokeWidth="3" />
    </svg>
    <div style={{ position: 'absolute', left: `${point.x}%`, top: `${point.y}%`, transform: 'translate(-50%, -50%)', transition: 'left 0.9s linear, top 0.9s linear', pointerEvents: 'none' }}>
      <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#E63859', border: '4px solid white', boxShadow: '0 0 0 9px #E638592A, 0 2px 8px #0004' }} />
      <span style={{ position: 'absolute', top: -25, left: '50%', transform: 'translateX(-50%)', background: '#3B101B', color: 'white', borderRadius: 5, padding: '3px 7px', font: '600 11px system-ui', whiteSpace: 'nowrap' }}>{name} (preview)</span>
    </div>
    <span style={{ position: 'absolute', top: 12, left: 12, padding: '7px 10px', background: '#111318ED', borderRadius: 20, color: '#D3D7E1', font: '700 10px system-ui', letterSpacing: 1 }}>FICTIONAL ROUTE PLAYBACK</span>
    <span style={{ position: 'absolute', bottom: 12, right: 12, padding: 6, background: '#111318DC', borderRadius: 5, font: '10px system-ui', color: '#D3D7E1' }}>Illustration / not a navigation map</span>
  </div>;
}
