import { useAppTheme } from '@/stores/appearance-store';
import { Text, View } from 'react-native';
import { Button, Card, Copy, Heading, Screen, useAppStyles, useSensors } from '@/components/coolala';
import { duration } from '@/services/sensors';
import { Link } from 'expo-router';
import { useProfile } from '@/stores/profile-store';
import { HydrationChart } from '@/components/hydration-chart';
export default function Dashboard() {
  const s = useAppStyles();
  const { colors } = useAppTheme();
  const state = useSensors();
  const profile = useProfile();
  const sample = state.samples.at(-1);
  const live = state.connected && state.running;
  const warm = state.temperatureAlerts && state.flags?.temperature;
  const sweat = state.reminders && state.flags?.sweat;
  return <Screen title="Stay in your element." subtitle="OVERVIEW / SMART COOLING SPORTSWEAR">
    <Card><Heading>{profile.loggedIn ? `Welcome back, ${profile.name}.` : 'Meet your Coolala circle.'}</Heading><Copy>{profile.loggedIn ? `${profile.friends.filter(friend => friend.status === 'accepted').length} preview friends / ${profile.sharing ? `${profile.viewers.length} can see your simulated position` : 'location sharing off'}` : 'Log in as Nana to explore fictional friends and mutual location sharing.'}</Copy><Link href={profile.loggedIn ? '/friends' : '/profile'} style={s.link}>{profile.loggedIn ? 'Open my friends map' : 'Open Nana profile'}</Link></Card>
    <Card dark><View style={s.row}><Text style={s.pill}>{live ? 'SIMULATION LIVE' : 'READINGS PAUSED'}</Text><Text style={s.copy}>Shirt 01 / {state.connected ? '85% battery (simulated)' : 'Disconnected'}</Text></View><Text style={{ color: colors.text, fontSize: 27, fontWeight: '600', lineHeight: 35 }}>Built for movement.{'\n'}Designed for comfort.</Text><Copy>Surface temperature, sweat awareness, and your activity in one view.</Copy></Card>
    <View style={s.grid}>
      <View style={s.cell}><Card><Text style={s.label}>SURFACE TEMPERATURE</Text><Text style={s.number}>{sample?.temperature.toFixed(1) ?? '--'}<Text style={{ fontSize: 18 }}> C</Text></Text><Copy>{!live ? 'Last reading - not live' : warm ? 'Preview threshold reached' : 'Sensor simulation active'}</Copy></Card></View>
      <View style={s.cell}><Card><Text style={s.label}>SWEAT / MOISTURE</Text><Text style={s.number}>{sample?.moisture ?? '--'}<Text style={{ fontSize: 18 }}> %</Text></Text><Copy>{!live ? 'Last reading - not live' : sweat ? 'Elevated preview moisture' : 'Relative preview sensor level'}</Copy></Card></View>
    </View>
    {warm && <Card><Heading>Temperature awareness alert</Heading><Copy>The simulated surface reading meets your {state.temperatureLimit} C threshold. {state.vibration ? 'A shirt vibration signal is previewed in the notification log.' : 'Vibration preview is off.'}</Copy></Card>}
    <Card><View style={s.row}><Heading>Hydration check-in</Heading><Text style={s.pill}>{state.water} WATER CHECK-INS</Text></View><Copy>{sweat ? 'Moisture has reached your preview threshold. Consider a water check-in.' : state.due ? 'Your hydration reminder interval has elapsed.' : state.reminders ? `Your reminder interval is ${state.minutes} minutes.` : 'Hydration reminders are off.'}</Copy><HydrationChart entries={state.waterEntries} count={state.water} /><Button title="I had some water +" onPress={state.drink} /><Copy>Each tap logs one check-in and moves the graph. This tracks your check-ins, not water volume or hydration status. Records reset on reload.</Copy></Card>
    <Card><View style={s.row}><Heading>{state.session ? state.session.sport : 'Ready for your next activity?'}</Heading><Text style={s.pill}>{state.session ? duration(state.elapsed) : 'SESSION IDLE'}</Text></View><Copy>{state.session ? state.paused ? 'Your activity is paused. Resume or finish it in Activity.' : 'Your activity is in progress. Open Activity for the map, readings, and session controls.' : 'Choose your sport in Activity, then start a timed session.'}</Copy><Link href="/activity" style={s.link}>{state.session ? 'Open current activity' : 'Choose an activity'}</Link></Card>
    <View style={s.row}><Heading>Notifications</Heading><Text style={s.pill}>{state.notices.length} THIS SESSION</Text></View>
    {state.notices.length ? state.notices.slice(0, 4).map(notice => <Card key={notice.id}><Heading>{notice.title}</Heading><Copy>{notice.detail}</Copy><Text style={s.label}>{new Date(notice.timestamp).toLocaleTimeString()}</Text></Card>) : <Copy>No notifications yet. Try the warm or sweaty preview scenario in Device to preview alerts.</Copy>}
    {!!state.notices.length && <Button title="Clear notifications" onPress={state.clearNotices} secondary />}
    <Card><Heading>AI heat-risk prediction</Heading><Text style={s.pill}>FUTURE FEATURE</Text><Copy>Proposed inputs include temperature trends, activity duration, ambient temperature, and humidity. Data collection, model development, and validation are still required. No risk score is generated.</Copy></Card>
  </Screen>;
}
