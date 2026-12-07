import { Pressable, Text, View } from 'react-native';
import { useAppTheme } from '@/stores/appearance-store';
export function ProgressChart({ values, labels, selected, onSelect }: { values: number[]; labels: string[]; selected: number; onSelect: (index: number) => void }) {
  const { colors } = useAppTheme();
  const max = Math.max(1, ...values);
  return <View style={{ height: 160, flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>{values.map((value, index) => <Pressable key={index} accessibilityRole="button" accessibilityLabel={`${labels[index]}, ${value.toFixed(2)} kilometres`} accessibilityState={{ selected: selected === index }} onPress={() => onSelect(index)} style={{ flex: 1, minHeight: 44, justifyContent: 'flex-end' }}><View style={{ height: Math.max(4, value / max * 120), backgroundColor: selected === index ? colors.accent : colors.pill }} /><Text style={{ color: colors.muted, fontSize: 8 }}>{index % 4 === 0 ? labels[index] : ''}</Text></Pressable>)}</View>;
}
