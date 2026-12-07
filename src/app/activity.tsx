import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button, Card, Choices, Copy, Heading, Screen, useAppStyles, useSensors } from '@/components/coolala';
import { duration } from '@/services/sensors';
import { RoutePlayback } from '@/components/route-playback';
import { sports, isRouteSport, type ActivityRecord } from '@/services/activity-session';

function Summary({ record }: { record: ActivityRecord }) {
  const s = useAppStyles();
  return <View style={{ gap: 12 }}><View style={s.row}><Heading>{record.sport}</Heading><Text style={s.pill}>{duration(record.seconds)} ACTIVE</Text></View>
    <Copy>{new Date(record.id).toLocaleString()}</Copy>
    {record.distance !== null && <Copy>Simulated distance: {(record.distance / 1000).toFixed(2)} km</Copy>}
    <Copy>Average surface temperature: {record.average === null ? '--' : `${record.average.toFixed(1)} C`} / moisture: {record.moisture === null ? '--' : `${Math.round(record.moisture)}%`}</Copy>
    <Text style={s.label}>{record.count} SIMULATED READINGS</Text>
  </View>;
}
export default function Activity() {
  const s = useAppStyles();
  const state = useSensors();
  const [showHistory, setShowHistory] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<number | null>(null);
  const readings = state.session ? state.activitySamples : [];
  const recent = readings.slice(-24);
  const latest = readings.at(-1);
  return <Screen title="Move with purpose." subtitle="ACTIVITY / YOUR SESSION">
    {state.lastRecord && !state.session ? <Card dark><Text style={s.pill}>SESSION SAVED</Text><Summary record={state.lastRecord} /><Button title="Choose next activity" onPress={state.dismissSummary} /><Copy>Saved for this visit. Reloading clears activity history.</Copy></Card> : <>
      {!state.session && <Card><Heading>What are you doing today?</Heading><Choices values={sports} value={state.sport} onChange={state.setSport} /><Copy>{isRouteSport(state.sport) ? 'Route session: active time, simulated distance and pace, plus shirt readings.' : 'Court or gym session: active time and shirt readings. No route map or pace.'}</Copy></Card>}
      <RoutePlayback />
      <View style={s.grid}><View style={s.cell}><Card><Text style={s.label}>SURFACE TEMPERATURE</Text><Text style={s.number}>{latest?.temperature.toFixed(1) ?? '--'}<Text style={{ fontSize: 16 }}> C</Text></Text></Card></View><View style={s.cell}><Card><Text style={s.label}>MOISTURE</Text><Text style={s.number}>{latest?.moisture ?? '--'}<Text style={{ fontSize: 16 }}> %</Text></Text></Card></View></View>
      <Copy>{!state.session ? 'Shirt readings appear after you start.' : state.paused ? 'Session paused. Readings and route progress are frozen.' : !state.connected ? 'Shirt disconnected. Timer continues, but no new sensor readings are recorded.' : !state.running ? 'Sensor simulation is paused in Device. Timer continues without new readings.' : 'Simulated shirt readings update every 2 seconds.'}</Copy>
      {state.session && <Card><Pressable accessibilityRole="button" accessibilityState={{ expanded: showHistory }} onPress={() => setShowHistory(!showHistory)} style={[s.row, { minHeight: 44 }]}><Heading>Session sensor history</Heading><Text style={s.pill}>{showHistory ? 'HIDE -' : 'SHOW +'}</Text></Pressable>{showHistory && <>
        <Copy>Only readings from this session. Paused periods are excluded.</Copy>
        {recent.length ? <View accessibilityLabel="Session surface-temperature chart; recent readings below" style={{ height: 120, flexDirection: 'row', alignItems: 'flex-end', gap: 3 }}>{recent.map(sample => <View key={sample.timestamp} style={{ flex: 1, height: Math.min(120, Math.max(4, (sample.temperature - 32) * 15)), borderRadius: 4, backgroundColor: sample.temperature >= state.temperatureLimit ? '#F09A7C' : '#E85C76' }} />)}</View> : <Copy>No session readings yet. Check the connection in Device.</Copy>}
        <Copy>32-40 C chart scale / latest sample on the right</Copy>
        {readings.slice(-4).reverse().map(sample => <View key={sample.timestamp} style={s.row}><Text style={s.copy}>{new Date(sample.timestamp).toLocaleTimeString()}</Text><Text style={s.copy}>{sample.temperature.toFixed(1)} C / {sample.moisture}%</Text></View>)}
      </>}</Card>}
    </>}
    <Heading>Recent activities</Heading>
    {!state.records.length && <Card><Copy>Your finished sessions will appear here. Choose a sport and tap Start to begin.</Copy></Card>}
    {state.records.map(record => <Card key={record.id}><Pressable accessibilityRole="button" accessibilityState={{ expanded: selectedRecord === record.id }} onPress={() => setSelectedRecord(selectedRecord === record.id ? null : record.id)} style={[s.row, { minHeight: 44 }]}><View style={{ gap: 5 }}><Heading>{record.sport}</Heading><Text style={s.copy}>{new Date(record.id).toLocaleDateString()} / {duration(record.seconds)} active{record.distance !== null ? ` / ${(record.distance / 1000).toFixed(2)} km` : ''}</Text></View><Text style={s.pill}>{selectedRecord === record.id ? '-' : '+'}</Text></Pressable>{selectedRecord === record.id && <Summary record={record} />}</Card>)}
    <Copy>Simulated sessions. Routes are fictional; no GPS is collected. History stays on this page visit and resets on reload.</Copy>
  </Screen>;
}
