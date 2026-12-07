import { Text, View } from 'react-native';
import { useAppTheme } from '@/stores/appearance-store';
import { hydrationPoints, type WaterEntry } from '@/services/hydration';
export function HydrationChart({ entries, count }: { entries: WaterEntry[]; count: number }) {
  const { colors } = useAppTheme();
  const values = hydrationPoints(entries);
  const max = Math.max(4, Math.ceil(count / 4) * 4);
  return <View style={{ gap: 12, padding: 16, borderRadius: 16, backgroundColor: colors.raised }}><View accessibilityLabel={`${count} water check-ins logged`} style={{ flexDirection: 'row', height: 100, alignItems: 'flex-end', gap: 8 }}>{values.map((value, index) => <View key={index} style={{ flex: 1, height: Math.max(3, value / max * 100), borderRadius: 4, backgroundColor: colors.accent }} />)}</View><Text accessibilityLiveRegion="polite" style={{ color: colors.muted, fontSize: 12 }}>{count ? `${count} water check-ins this visit` : 'Tap below after a drink to start your graph.'}</Text></View>;
}
