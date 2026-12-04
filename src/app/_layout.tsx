import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { SensorProvider } from '@/components/coolala';
import { AppViewport } from '@/components/app-viewport';
export default function Layout() {
  return <SensorProvider><AppViewport><Tabs screenOptions={{ headerShown: false, tabBarLabelPosition: 'below-icon', tabBarLabelStyle: { fontSize: 12, lineHeight: 16 }, sceneStyle: { backgroundColor: '#101713' }, tabBarActiveTintColor: '#B7E49C', tabBarInactiveTintColor: '#A5B5A9', tabBarStyle: { backgroundColor: '#18221C', borderTopColor: '#303D34', height: 76, flexShrink: 0, paddingBottom: 12, paddingTop: 9 } }}>
    {([['index', 'Overview', '\u25c9'], ['activity', 'Activity', '\u25a5'], ['device', 'Device', '\u25c7'], ['settings', 'Settings', '\u2699']] as const).map(([name, title, icon]) => <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 24 }}>{icon}</Text> }} />)}
    <Tabs.Screen name="explore" options={{ href: null }} />
  </Tabs></AppViewport></SensorProvider>;
}
