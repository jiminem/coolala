import { useMemo, type ReactNode } from 'react';
import { useAppTheme, type AppColors } from '@/stores/appearance-store';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandBadge } from '@/components/brand-badge';
export { SensorProvider, useSensors } from '@/stores/sensor-store';
export function Screen({ title, subtitle, children, hideHeading = false }: { title: string; subtitle: string; children: ReactNode; hideHeading?: boolean }) {
  const s = useAppStyles();
  const { width } = useWindowDimensions();
  const compact = width < 480;
  const { mode, setMode } = useAppTheme();
  return <SafeAreaView style={s.safe} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={[s.page, compact && { paddingHorizontal: 16, paddingTop: 18, gap: 14 }]}>
      <View style={s.row}><View style={{ gap: 6 }}><BrandBadge /><Text style={s.label}>BY VENTICORE TECHNOLOGIES</Text></View><Pressable accessibilityRole="button" accessibilityLabel={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} onPress={() => setMode(mode === 'light' ? 'dark' : 'light')} style={[s.themeToggle]}><Text accessible={false} style={[s.themeIcon]}>{mode === 'light' ? '\u263e' : '\u2600'}</Text></Pressable></View>
      {!hideHeading && <View style={{ marginTop: 16, marginBottom: 8 }}><Text style={s.label}>{subtitle}</Text><Text accessibilityRole="header" style={[s.title, compact && { fontSize: 29, lineHeight: 35 }]}>{title}</Text></View>}
      {children}
      <Text style={s.foot}>Coolala Smart Cooling Sportswear - ENT600 prototype{'\n'}Simulated surface readings, not core body temperature.{'\n'}Awareness information only; no validated heat-risk prediction.</Text>
    </ScrollView>
  </SafeAreaView>;
}
export function Card({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  const s = useAppStyles();
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  return <View style={[s.card, width < 480 && { padding: 18 }, dark && { backgroundColor: colors.hero, borderColor: colors.border }]}>{children}</View>;
}
export function Heading({ children }: { children: ReactNode }) {
  const s = useAppStyles(); return <Text style={s.heading}>{children}</Text>; }
export function Copy({ children }: { children: ReactNode }) {
  const s = useAppStyles(); return <Text style={s.copy}>{children}</Text>; }
export function Button({ title, onPress, secondary = false }: { title: string; onPress: () => void; secondary?: boolean }) {
  const s = useAppStyles();
  const { colors } = useAppTheme();
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.button, secondary && { backgroundColor: colors.secondary }, pressed && { opacity: 0.6 }]}><Text style={{ color: secondary ? colors.accentText : '#FFFFFF', fontWeight: '700', textAlign: 'center' }}>{title}</Text></Pressable>;
}
export function Choices<T extends string | number>({ values, value, onChange, label }: { values: readonly T[]; value: T; onChange: (value: T) => void; label?: (value: T) => string }) {
  const s = useAppStyles();
  const { colors } = useAppTheme();
  return <View style={s.grid}>{values.map(item => <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: value === item }} onPress={() => onChange(item)} style={[s.choice, item === value && { borderColor: colors.accentText, backgroundColor: colors.selected }]}><Text style={{ color: item === value ? colors.accentText : colors.muted, textAlign: 'center', fontWeight: '600' }}>{label ? label(item) : item}</Text></Pressable>)}</View>;
}
export function useAppStyles() {
  const { colors } = useAppTheme();
  return useMemo(() => createStyles(colors), [colors]);
}
const createStyles = (colors: AppColors) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  themeToggle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.pill },
  themeIcon: { fontSize: 25, lineHeight: 30, color: colors.accentText },
  page: { width: '100%', maxWidth: 840, alignSelf: 'center', padding: 24, gap: 16, paddingBottom: 36 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  brand: { fontSize: 32, fontWeight: '800', letterSpacing: -1.5, color: colors.text },
  pill: { fontSize: 9, letterSpacing: 1, color: colors.accentText, fontWeight: '700', padding: 9, backgroundColor: colors.pill, borderRadius: 20 },
  label: { fontSize: 10, letterSpacing: 1.7, color: colors.muted, fontWeight: '700', marginBottom: 8 },
  title: { fontSize: 34, fontWeight: '700', letterSpacing: -1.2, color: colors.text },
  card: { padding: 24, borderRadius: 22, backgroundColor: colors.surface, gap: 16, borderWidth: 1, borderColor: colors.border },
  heading: { fontSize: 19, fontWeight: '700', color: colors.text },
  copy: { fontSize: 14, lineHeight: 22, color: colors.muted },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 14, minHeight: 50, color: colors.text, backgroundColor: colors.background, fontSize: 16 },
  link: { color: colors.accentText, fontWeight: '700', fontSize: 15, paddingVertical: 12, minHeight: 48 },
  error: { color: colors.error, fontSize: 14, lineHeight: 21 },
  button: { backgroundColor: colors.accent, minHeight: 48, padding: 15, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  choice: { flexGrow: 1, minWidth: 70, minHeight: 48, justifyContent: 'center', padding: 13, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  foot: { fontSize: 11, lineHeight: 19, color: colors.muted, textAlign: 'center', marginTop: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 }, cell: { flex: 1, minWidth: 140 },
  number: { fontSize: 38, fontWeight: '600', color: colors.text, letterSpacing: -1.5 },
});
