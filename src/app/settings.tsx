import { Switch, View } from 'react-native';
import { useAppTheme } from '@/stores/appearance-store';
import { Card, Choices, Copy, Heading, Screen, useAppStyles, useSensors } from '@/components/coolala';
function Toggle({ title, value, onChange }: { title: string; value: boolean; onChange: (value: boolean) => void }) {
  const s = useAppStyles();
  return <View style={s.row}><Heading>{title}</Heading><Switch accessibilityLabel={title} value={value} onValueChange={onChange} trackColor={{ true: '#D74B63', false: '#70545E' }} /></View>;
}
export default function Settings() {
  const state = useSensors();
  const { mode, setMode } = useAppTheme();
  return <Screen title="Set your own rhythm." subtitle="SETTINGS / AWARENESS PREFERENCES">
    <Card><Heading>Appearance</Heading><Choices values={['light', 'dark'] as const} value={mode} onChange={setMode} label={value => value === 'light' ? 'Light mode' : 'Dark mode'} /><Copy>Light mode uses a white background. Your choice is saved in this browser.</Copy></Card>
    <Card><Toggle title="Temperature alerts" value={state.temperatureAlerts} onChange={state.setTemperatureAlerts} /><Copy>Notify when a simulated surface reading meets your selected threshold. These are sample trigger values, not medical limits.</Copy><Choices values={[35, 36, 37, 38]} value={state.temperatureLimit} onChange={state.setTemperatureLimit} label={value => `${value} C`} /></Card>
    <Card><Toggle title="Hydration reminders" value={state.reminders} onChange={state.setReminders} /><Copy>Foreground reminders use your selected time interval or a moisture threshold crossing. They do not assess dehydration.</Copy><Heading>Reminder interval</Heading><Choices values={[15, 30, 60]} value={state.minutes} onChange={state.setMinutes} label={value => `${value} min`} /><Heading>Moisture preview threshold</Heading><Choices values={[60, 70, 80]} value={state.moistureLimit} onChange={state.setMoistureLimit} label={value => `${value}%`} /></Card>
    <Card><Toggle title="Vibration preview" value={state.vibration} onChange={state.setVibration} /><Copy>Enable the phone vibration test in Device. Tap to request two buzzes on supported phones and browsers. Automatic temperature events still create preview notifications only; physical shirt vibration requires hardware integration.</Copy></Card>
    <Card><Heading>Private, offline prototype</Heading><Copy>No account, backend, or internet is needed for simulation. Activity records, notifications, sensor preferences, and readings reset on reload. Appearance is remembered in this browser.</Copy></Card>
    <Card><Heading>VentiCore Technologies</Heading><Copy>Coolala Smart Cooling Sportswear / ENT600 new product development prototype. Cooling performance, sensor accuracy, and AI predictions require further development and validation.</Copy></Card>
  </Screen>;
}
