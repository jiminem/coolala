import { Switch, View } from 'react-native';
import { Card, Choices, Copy, Heading, Screen, s, useSensors } from '@/components/coolala';
function Toggle({ title, value, onChange }: { title: string; value: boolean; onChange: (value: boolean) => void }) {
  return <View style={s.row}><Heading>{title}</Heading><Switch accessibilityLabel={title} value={value} onValueChange={onChange} trackColor={{ true: '#6A984F', false: '#56645B' }} /></View>;
}
export default function Settings() {
  const state = useSensors();
  return <Screen title="Set your own rhythm." subtitle="SETTINGS / AWARENESS PREFERENCES">
    <Card><Toggle title="Temperature alerts" value={state.temperatureAlerts} onChange={state.setTemperatureAlerts} /><Copy>Notify when a simulated surface reading meets your selected threshold. These are demonstration trigger values, not medical limits.</Copy><Choices values={[35, 36, 37, 38]} value={state.temperatureLimit} onChange={state.setTemperatureLimit} label={value => `${value} C`} /></Card>
    <Card><Toggle title="Hydration reminders" value={state.reminders} onChange={state.setReminders} /><Copy>Foreground reminders use your selected time interval or a moisture threshold crossing. They do not assess dehydration.</Copy><Heading>Reminder interval</Heading><Choices values={[15, 30, 60]} value={state.minutes} onChange={state.setMinutes} label={value => `${value} min`} /><Heading>Moisture demo threshold</Heading><Choices values={[60, 70, 80]} value={state.moistureLimit} onChange={state.setMoistureLimit} label={value => `${value}%`} /></Card>
    <Card><Toggle title="Vibration preview" value={state.vibration} onChange={state.setVibration} /><Copy>Enable the phone vibration test in Device. Tap to request two buzzes on supported phones and browsers. Automatic temperature events still create demo notifications only; physical shirt vibration requires hardware integration.</Copy></Card>
    <Card><Heading>Private, offline prototype</Heading><Copy>No account, backend, or internet is needed for simulation. Activity records, notifications, preferences, and readings stay in memory and reset on reload.</Copy></Card>
    <Card><Heading>VentiCore Technologies</Heading><Copy>Coolala Smart Cooling Sportswear / ENT600 new product development prototype. Cooling performance, sensor accuracy, and AI predictions require further development and validation.</Copy></Card>
  </Screen>;
}
