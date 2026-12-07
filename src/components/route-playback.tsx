import { useAppTheme, type AppColors } from '@/stores/appearance-store';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Copy } from '@/components/coolala';
import { RouteMap } from '@/components/route-map';
import { demoRoute } from '@/services/route-demo';
import { isRouteSport, routeProgress, sessionDistance } from '@/services/activity-session';
import { duration } from '@/services/sensors';
import { useProfile } from '@/stores/profile-store';
import { useSensors } from '@/stores/sensor-store';

export function RoutePlayback() {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const { name } = useProfile();
  const state = useSensors();
  const { width } = useWindowDimensions();
  const [expanded, setExpanded] = useState(false);
  const sport = state.session?.sport ?? state.sport;
  const routeSport = isRouteSport(sport);
  const progress = routeProgress(state.elapsed);
  const distance = (sessionDistance(sport, state.elapsed) ?? 0) / 1000;
  const pace = distance > 0 ? duration(Math.round(state.elapsed / distance)) : '-:--';
  const status = !state.session ? 'READY TO START' : state.paused ? 'PAUSED' : 'IN PROGRESS';
  const metrics = routeSport ? [[duration(state.elapsed), 'Active time'], [pace, 'Avg. pace /km'], [distance.toFixed(2), 'Distance (km)']] : [[duration(state.elapsed), 'Active time']];
  return <View style={styles.container}>
    {routeSport && <RouteMap route={demoRoute} progress={progress} name={name} />}
    <View style={[styles.stats, !routeSport && { marginTop: 14 }]}>
      <View style={styles.titleRow}><Text style={styles.sport}>{sport}</Text><Pressable accessibilityRole="button" accessibilityLabel={expanded ? 'Hide session details' : 'Show session details'} onPress={() => setExpanded(!expanded)} style={styles.details}><Text style={{ color: colors.text, fontSize: 20 }}>{expanded ? '\u2212' : '\u2197'}</Text></Pressable></View>
      <Text style={styles.status}>{status} / SIMULATED SESSION</Text>
      <View style={styles.metrics}>{metrics.map(([value, label]) => <View key={label} style={styles.metric}><Text style={[styles.value, { fontSize: width < 380 ? 27 : 34 }]}>{value}</Text><Text style={styles.label}>{label}</Text></View>)}</View>
      {expanded && <Text style={styles.detailText}>{routeSport ? 'The fictional route follows this session timer. Pausing freezes time and route progress. Distance is simulated, not GPS.' : 'Court and gym sessions record active time and simulated shirt readings without a route or pace.'} Finish saves a summary.</Text>}
    </View>
    <View style={styles.controls}>
      <View style={styles.actions}>
        <View style={styles.action}><Text style={styles.status}>{state.session ? state.paused ? 'TAKE A BREAK' : 'KEEP MOVING' : 'LET\u2019S GO'}</Text></View>
        <View style={styles.action}><Pressable accessibilityRole="button" accessibilityLabel={!state.session ? 'Start activity' : state.paused ? 'Resume activity' : 'Pause activity'} onPress={state.session ? state.togglePause : state.start} style={({ pressed }) => [styles.start, pressed && { opacity: 0.7 }]}><Text style={{ color: '#FFF', fontSize: 36, fontWeight: '800' }}>{state.session && !state.paused ? '\u2161' : '\u25b6'}</Text></Pressable><Text style={[styles.actionLabel, { color: colors.accentText, fontWeight: '700' }]}>{!state.session ? 'Start' : state.paused ? 'Resume' : 'Pause'}</Text></View>
        <View style={styles.action}>{state.session ? <><Pressable accessibilityRole="button" accessibilityLabel="Finish and save activity" onPress={state.finish} style={styles.smallCircle}><Text style={{ fontSize: 24, color: colors.text }}>{'\u25a0'}</Text></Pressable><Text style={styles.actionLabel}>Finish & save</Text></> : <Text style={styles.status}>ONE SESSION</Text>}</View>
      </View>
      {routeSport && progress === demoRoute.length - 1 && state.session && <Copy>Fictional route completed. Finish to save, or keep the timer running. No additional distance is generated.</Copy>}
      <Copy>{state.session ? 'Pause for a break or finish to save this session. Paused time and readings are excluded from the summary.' : 'Tap Start when you are ready. One timer controls your session and route.'}</Copy>
    </View>
  </View>;
}
const createStyles = (colors: AppColors) => StyleSheet.create({
  container: { borderRadius: 24, overflow: 'hidden', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  stats: { marginHorizontal: 14, marginTop: -34, borderRadius: 22, padding: 18, backgroundColor: colors.surface, gap: 18, borderWidth: 1, borderColor: colors.border },
  titleRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', position: 'relative', minHeight: 36 },
  sport: { fontSize: 21, fontWeight: '700', color: colors.text }, details: { position: 'absolute', right: 0, padding: 8, minHeight: 44, minWidth: 44, alignItems: 'center' },
  status: { color: colors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 1, textAlign: 'center' },
  metrics: { flexDirection: 'row', gap: 4, paddingBottom: 8 }, metric: { flex: 1, alignItems: 'center', gap: 8 },
  value: { color: colors.text, fontWeight: '800', fontVariant: ['tabular-nums'], letterSpacing: -1 }, label: { color: colors.muted, fontSize: 11, fontWeight: '600', textAlign: 'center' },
  detailText: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  controls: { padding: 20, gap: 20 },
  actions: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingVertical: 6 }, action: { flex: 1, alignItems: 'center', gap: 12 },
  smallCircle: { height: 60, width: 60, borderRadius: 30, backgroundColor: colors.secondary, alignItems: 'center', justifyContent: 'center' },
  start: { width: 86, height: 86, borderRadius: 43, backgroundColor: '#D83454', alignItems: 'center', justifyContent: 'center' }, actionLabel: { color: colors.text, fontSize: 12, textAlign: 'center' },
});
