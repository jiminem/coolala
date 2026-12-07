import { useAppTheme } from '@/stores/appearance-store';
import { hydrationPoints, type WaterEntry } from '@/services/hydration';

export function HydrationChart({ entries, count }: { entries: WaterEntry[]; count: number }) {
  const { colors } = useAppTheme();
  const values = hydrationPoints(entries);
  const max = Math.max(4, Math.ceil(count / 4) * 4);
  const x = (index: number) => 22 + index * 300 / Math.max(1, values.length - 1);
  const y = (total: number) => 137 - total / max * 109;
  const line = values.map((total, index) => `${x(index)},${y(total)}`).join(' ');
  const lastX = x(values.length - 1);
  const lastY = y(values.at(-1) ?? 0);
  const time = (timestamp: number) => new Date(timestamp).toLocaleTimeString('en-GB', { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit' });
  return <div style={{ width: '100%', borderRadius: 16, background: colors.raised, padding: '12px 8px', boxSizing: 'border-box' }}>
    <style>{`
      @keyframes water-line { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
      @keyframes water-point { from { r: 3; opacity: .35; } to { r: 12; opacity: 0; } }
      .water-line { animation: water-line .6s ease-out; }
      .water-point { animation: water-point 1s ease-out; }
      @media (prefers-reduced-motion: reduce) { .water-line, .water-point { animation: none; } }
    `}</style>
    <svg viewBox="0 0 360 172" width="100%" role="img" aria-label={`${count} water check-ins this visit. The graph rises by one for each drink logged.`}>
      {[0, max / 2, max].map(total => <g key={total}><line x1="22" x2="322" y1={y(total)} y2={y(total)} stroke={colors.border} /><text x="335" y={y(total) + 4} fill={colors.muted} fontSize="10">{total}</text></g>)}
      {values.length > 1 && <polygon points={`22,137 ${line} ${lastX},137`} fill={colors.pill} opacity="0.85" />}
      <polyline key={`line-${count}`} className={count ? 'water-line' : undefined} points={line} fill="none" stroke={colors.accent} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" pathLength="1" strokeDasharray="1" />
      {values.map((total, index) => <circle key={index} cx={x(index)} cy={y(total)} r="3.5" fill={colors.surface} stroke={colors.accent} strokeWidth="2" />)}
      {count > 0 && <circle key={`pulse-${count}`} className="water-point" cx={lastX} cy={lastY} r="3" fill="none" stroke={colors.accent} strokeWidth="2" opacity="0" />}
      <circle cx={lastX} cy={lastY} r="5" fill={colors.accent} />
      <text x="22" y="161" fill={colors.muted} fontSize="9">{entries.length > 8 ? 'Earlier check-ins' : 'Start'}</text>
      <text x="322" y="161" textAnchor="end" fill={colors.muted} fontSize="9">{entries.length ? `Latest ${time(entries.at(-1)!.timestamp)}` : 'Your next check-in'}</text>
    </svg>
    <div aria-live="polite" aria-atomic="true" style={{ color: colors.muted, font: '12px/1.5 system-ui', textAlign: 'center' }}>{count ? `${count} ${count === 1 ? 'check-in' : 'check-ins'} logged${entries.length ? ` / last drink ${time(entries.at(-1)!.timestamp)}` : ''}` : 'Tap below after a drink to start your graph.'}</div>
  </div>;
}
