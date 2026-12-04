import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export { SensorProvider, useSensors } from '@/stores/sensor-store';
export function Screen({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const { width } = useWindowDimensions();
  const compact = width < 480;
  return <SafeAreaView style={s.safe} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={[s.page, compact && { paddingHorizontal: 16, paddingTop: 18, gap: 14 }]}>
      <View style={s.row}><View><Text style={s.brand}>coolala<Text style={{ color: '#F15B6B' }}> /</Text></Text><Text style={s.label}>BY VENTICORE TECHNOLOGIES</Text></View><Text style={s.pill}>SMART SPORTSWEAR</Text></View>
      <View style={{ marginTop: 16, marginBottom: 8 }}><Text style={s.label}>{subtitle}</Text><Text accessibilityRole="header" style={[s.title, compact && { fontSize: 29, lineHeight: 35 }]}>{title}</Text></View>
      {children}
      <Text style={s.foot}>Coolala Smart Cooling Sportswear - ENT600 prototype{'\n'}Simulated surface readings, not core body temperature.{'\n'}Awareness information only; no validated heat-risk prediction.</Text>
    </ScrollView>
  </SafeAreaView>;
}
export function Card({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  const { width } = useWindowDimensions();
  return <View style={[s.card, width < 480 && { padding: 18 }, dark && { backgroundColor: '#431B25', borderColor: '#7D3444' }]}>{children}</View>;
}
export function Heading({ children }: { children: ReactNode }) { return <Text style={s.heading}>{children}</Text>; }
export function Copy({ children }: { children: ReactNode }) { return <Text style={s.copy}>{children}</Text>; }
export function Button({ title, onPress, secondary = false }: { title: string; onPress: () => void; secondary?: boolean }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.button, secondary && { backgroundColor: '#3A222A' }, pressed && { opacity: 0.6 }]}><Text style={{ color: secondary ? '#F5D6DC' : '#FFFFFF', fontWeight: '700', textAlign: 'center' }}>{title}</Text></Pressable>;
}
export function Choices<T extends string | number>({ values, value, onChange, label }: { values: readonly T[]; value: T; onChange: (value: T) => void; label?: (value: T) => string }) {
  return <View style={s.grid}>{values.map(item => <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: value === item }} onPress={() => onChange(item)} style={[s.choice, item === value && { borderColor: '#FF8D97', backgroundColor: '#512430' }]}><Text style={{ color: item === value ? '#FFC3C8' : '#C6ADB3', textAlign: 'center', fontWeight: '600' }}>{label ? label(item) : item}</Text></Pressable>)}</View>;
}
export const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#180E10' },
  page: { width: '100%', maxWidth: 840, alignSelf: 'center', padding: 24, gap: 16, paddingBottom: 36 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  brand: { fontSize: 32, fontWeight: '800', letterSpacing: -1.5, color: '#FFF3F4' },
  pill: { fontSize: 9, letterSpacing: 1, color: '#FF8D97', fontWeight: '700', padding: 9, backgroundColor: '#4B202B', borderRadius: 20 },
  label: { fontSize: 10, letterSpacing: 1.7, color: '#BBA1A8', fontWeight: '700', marginBottom: 8 },
  title: { fontSize: 34, fontWeight: '700', letterSpacing: -1.2, color: '#FFF3F4' },
  card: { padding: 24, borderRadius: 22, backgroundColor: '#25171B', gap: 16, borderWidth: 1, borderColor: '#493037' },
  heading: { fontSize: 19, fontWeight: '700', color: '#FFF0F2' },
  copy: { fontSize: 14, lineHeight: 22, color: '#C6ADB3' },
  input: { borderWidth: 1, borderColor: '#7C4C59', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 14, minHeight: 50, color: '#FFF0F2', backgroundColor: '#180E10', fontSize: 16 },
  link: { color: '#FFB1BA', fontWeight: '700', fontSize: 15, paddingVertical: 12, minHeight: 48 },
  error: { color: '#F7B4A6', fontSize: 14, lineHeight: 21 },
  button: { backgroundColor: '#C9324B', minHeight: 48, padding: 15, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  choice: { flexGrow: 1, minWidth: 70, minHeight: 48, justifyContent: 'center', padding: 13, borderRadius: 12, borderWidth: 1, borderColor: '#61404B' },
  foot: { fontSize: 11, lineHeight: 19, color: '#B89BA4', textAlign: 'center', marginTop: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 }, cell: { flex: 1, minWidth: 140 },
  number: { fontSize: 38, fontWeight: '600', color: '#FFF0F2', letterSpacing: -1.5 },
});
