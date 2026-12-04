import { Text, View } from 'react-native';
import { Button, Card, Choices, Copy, Heading, Screen, s, useSensors } from '@/components/coolala';
import { duration } from '@/services/sensors';
import { RoutePlayback } from '@/components/route-playback';
export default function Activity() {
  const state = useSensors();
  const recent = state.samples.slice(-24);
  return <Screen title="Every session tells a story." subtitle="ACTIVITY / TEMPERATURE HISTORY">
    <RoutePlayback />
    <Card><Heading>{state.session ? `${state.session.sport} in progress` : 'Choose your activity'}</Heading>
      {state.session ? <Text style={s.number}>{duration(state.elapsed)}</Text> : <Choices values={['Running', 'Walking', 'Badminton', 'Tennis', 'Football', 'Futsal', 'Cycling', 'Hiking', 'Gym', 'Outdoor']} value={state.sport} onChange={state.setSport} />}
      <Button title={state.session ? 'Finish and save activity' : 'Start activity'} onPress={state.session ? state.finish : state.start} />
      <Copy>Activity duration is timed. Sensor readings are simulated and recorded only while connected and running.</Copy>
    </Card>
    <Card><Heading>Surface temperature history</Heading><Copy>Last {recent.length} samples / fixed 32-40 C chart scale</Copy>
      {recent.length ? <View accessibilityLabel="Recent simulated temperature readings; individual readings listed below" style={{ height: 144, flexDirection: 'row', alignItems: 'flex-end', gap: 3 }}>{recent.map(sample => <View key={sample.timestamp} style={{ flex: 1, height: Math.min(144, Math.max(4, (sample.temperature - 32) * 18)), borderRadius: 4, backgroundColor: sample.temperature >= state.temperatureLimit ? '#F09A7C' : '#E85C76' }} />)}</View> : <Copy>No readings yet. Connect the preview device and resume simulation.</Copy>}
      <View style={s.row}><Text style={s.copy}>32 C baseline</Text><Text style={s.copy}>Latest sample on right</Text></View>
      <Button title={state.running ? 'Pause sensor simulation' : 'Resume sensor simulation'} onPress={() => state.setRunning(!state.running)} secondary />
    </Card>
    <Card><Heading>Saved activities</Heading>{state.records.length ? state.records.map(record => <View key={record.id} style={{ gap: 5 }}><View style={s.row}><Heading>{record.sport}</Heading><Text style={s.pill}>{duration(record.seconds)}</Text></View><Copy>{new Date(record.id).toLocaleString()} / {record.count} readings / Average {record.average === null ? '--' : record.average.toFixed(1)} C</Copy></View>) : <Copy>Finish an activity to see its duration and average simulated surface temperature here.</Copy>}</Card>
    <Card><Heading>Recent readings</Heading>{state.samples.slice(-8).reverse().map(sample => <View key={sample.timestamp} style={s.row}><Text style={s.copy}>{new Date(sample.timestamp).toLocaleTimeString()}</Text><Text style={s.copy}>{sample.temperature.toFixed(1)} C / {sample.moisture}% moisture</Text></View>)}{!state.samples.length && <Copy>Waiting for a sample.</Copy>}</Card>
    <Button title="Clear temperature history" onPress={state.clear} secondary /><Copy>Clears the chart and sample list. Saved activity summaries remain until reload.</Copy>
  </Screen>;
}
