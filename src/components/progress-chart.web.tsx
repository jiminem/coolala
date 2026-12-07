import { useAppTheme } from '@/stores/appearance-store';

export function ProgressChart({ values, labels, selected, onSelect }: { values: number[]; labels: string[]; selected: number; onSelect: (index: number) => void }) {
  const { colors } = useAppTheme();
  const max = Math.max(1, ...values);
  const x = (index: number) => 18 + index * 29;
  const y = (value: number) => 140 - value / max * 110;
  const line = values.map((value, index) => `${x(index)},${y(value)}`).join(' ');
  return <svg viewBox="0 0 372 180" width="100%" role="group" aria-label="Weekly distance chart. Select a week for its summary.">
    {[0, 0.5, 1].map(level => <g key={level}><line x1="18" x2="337" y1={y(level * max)} y2={y(level * max)} stroke={colors.border} /><text x="344" y={y(level * max) + 4} fill={colors.muted} fontSize="9">{(level * max).toFixed(1)}</text></g>)}
    <polygon points={`18,140 ${line} ${x(values.length - 1)},140`} fill={colors.pill} opacity="0.8" />
    <line x1={x(selected)} x2={x(selected)} y1="24" y2="145" stroke={colors.muted} strokeDasharray="3 3" />
    <polyline points={line} fill="none" stroke={colors.accent} strokeWidth="2.8" strokeLinejoin="round" />
    {values.map((value, index) => <g key={index} role="button" tabIndex={0} aria-label={`${labels[index]}, ${value.toFixed(2)} kilometres`} aria-pressed={selected === index} onClick={() => onSelect(index)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(index); } }} style={{ cursor: 'pointer' }}><circle cx={x(index)} cy={y(value)} r="13" fill="transparent" /><circle cx={x(index)} cy={y(value)} r={selected === index ? 5 : 3.5} fill={selected === index ? colors.accent : colors.surface} stroke={colors.accent} strokeWidth="2" /></g>)}
    {[0, 4, 8, 11].map(index => <text key={index} x={x(index)} y="168" textAnchor="middle" fill={colors.muted} fontSize="9">{labels[index]}</text>)}
  </svg>;
}
