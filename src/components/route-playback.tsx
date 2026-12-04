import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Choices, Copy } from '@/components/coolala';
import { RouteMap } from '@/components/route-map';
import { demoRoute, routeDistance } from '@/services/route-demo';
import { duration } from '@/services/sensors';
import { useProfile } from '@/stores/profile-store';
import { useSensors } from '@/stores/sensor-store';

export function RoutePlayback() {
  const { name } = useProfile();
  const { sport } = useSensors();
  const { width } = useWindowDimensions();
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const finished = progress === demoRoute.length - 1;
  useEffect(() => {
    if (!playing || finished) return;
    const timer = setInterval(() => setProgress(value => Math.min(demoRoute.length - 1, value + 1)), 1000 / speed);
    return () => clearInterval(timer);
  }, [playing, speed, finished]);
  const elapsed = progress * 4;
  const distance = routeDistance(progress) / 1000;
  const pace = distance > 0 ? duration(Math.round(elapsed / distance)) : '-:--';
  function toggle() {
    if (finished) setProgress(0);
    setPlaying(finished || !playing);
  }
  return <View style={styles.container}>
    <RouteMap route={demoRoute} progress={progress} name={name} />
    <View style={styles.stats}>
      <View style={styles.titleRow}><Text style={styles.sport}>{sport}</Text><Pressable accessibilityRole="button" accessibilityLabel={expanded ? 'Hide route details' : 'Show route details'} onPress={() => setExpanded(!expanded)} style={styles.details}><Text style={{ color: 'white', fontSize: 20 }}>{expanded ? '\u2212' : '\u2197'}</Text></Pressable></View>
      <View style={styles.metrics}>{[[duration(elapsed), 'Time'], [pace, 'Avg. pace /km'], [distance.toFixed(2), 'Distance (km)']].map(([value, label]) => <View key={label} style={styles.metric}><Text style={[styles.value, { fontSize: width < 380 ? 27 : 34 }]}>{value}</Text><Text style={styles.label}>{label}</Text></View>)}</View>
      {expanded && <Text style={styles.detailText}>{Math.round(progress / (demoRoute.length - 1) * 100)}% complete. Red trail: travelled route. Purple dashes: remaining route. All values are simulated.</Text>}
    </View>
    <View style={styles.controls}>
      <View style={styles.handle} />
      <View style={styles.actions}>
        <View style={styles.action}><View style={[styles.smallCircle, { backgroundColor: '#501A28' }]}><Text style={{ fontSize: 24, color: '#FF849A' }}>{'\u2197'}</Text></View><Text style={styles.actionLabel}>{sport}</Text></View>
        <View style={styles.action}><Pressable accessibilityRole="button" accessibilityLabel={finished ? 'Replay route' : playing ? 'Pause route' : progress ? 'Resume route' : 'Start route'} onPress={toggle} style={({ pressed }) => [styles.start, pressed && { opacity: 0.7 }]}><Text style={{ color: '#FFF', fontSize: 36, fontWeight: '800' }}>{playing && !finished ? '\u2161' : '\u25b6'}</Text></Pressable><Text style={[styles.actionLabel, { color: '#FF718B', fontWeight: '700' }]}>{finished ? 'Replay' : playing ? 'Pause' : progress ? 'Resume' : 'Start'}</Text></View>
        <View style={styles.action}><Pressable accessibilityRole="button" accessibilityLabel="Reset route" onPress={() => { setProgress(0); setPlaying(false); }} style={styles.smallCircle}><Text style={{ fontSize: 28, color: '#FFF' }}>{'\u21ba'}</Text></Pressable><Text style={styles.actionLabel}>Reset route</Text></View>
      </View>
      <Choices values={[1, 2, 4]} value={speed} onChange={setSpeed} label={value => `${value}x playback`} />
      <Copy>Simulated route playback. No real GPS or location upload. Each step represents 4 seconds; separate from your activity timer.</Copy>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  container: { borderRadius: 24, overflow: 'hidden', backgroundColor: '#111113', borderWidth: 1, borderColor: '#493037' },
  stats: { marginHorizontal: 14, marginTop: -34, borderRadius: 22, padding: 18, backgroundColor: '#111113', gap: 24, borderWidth: 1, borderColor: '#333139' },
  titleRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', position: 'relative', minHeight: 36 },
  sport: { fontSize: 21, fontWeight: '700', color: '#E9E7EB' }, details: { position: 'absolute', right: 0, padding: 8, minHeight: 44, minWidth: 44, alignItems: 'center' },
  metrics: { flexDirection: 'row', gap: 4, paddingBottom: 8 }, metric: { flex: 1, alignItems: 'center', gap: 8 },
  value: { color: '#FFF', fontWeight: '800', fontVariant: ['tabular-nums'], letterSpacing: -1 }, label: { color: '#C0BCC3', fontSize: 11, fontWeight: '600', textAlign: 'center' },
  detailText: { color: '#C0BCC3', fontSize: 13, lineHeight: 20 },
  controls: { padding: 20, gap: 20 }, handle: { width: 48, height: 5, borderRadius: 4, backgroundColor: '#626066', alignSelf: 'center' },
  actions: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingVertical: 6 }, action: { flex: 1, alignItems: 'center', gap: 12 },
  smallCircle: { height: 64, width: 64, borderRadius: 32, backgroundColor: '#343136', alignItems: 'center', justifyContent: 'center' },
  start: { width: 86, height: 86, borderRadius: 43, backgroundColor: '#D83454', alignItems: 'center', justifyContent: 'center' }, actionLabel: { color: '#EEE9EE', fontSize: 12, textAlign: 'center' },
});
