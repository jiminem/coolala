import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { SensorProvider } from '@/components/coolala';
import { AppViewport } from '@/components/app-viewport';
import { ProfileProvider } from '@/stores/profile-store';
export default function Layout() {
  return <ProfileProvider><SensorProvider><AppViewport><Tabs screenOptions={{ headerShown: false, tabBarLabelPosition: 'below-icon', tabBarLabelStyle: { fontSize: 11, lineHeight: 16 }, sceneStyle: { backgroundColor: '#180E10' }, tabBarActiveTintColor: '#FF8D97', tabBarInactiveTintColor: '#BBA1A8', tabBarStyle: { backgroundColor: '#211215', borderTopColor: '#493037', height: 76, flexShrink: 0, paddingBottom: 12, paddingTop: 9 } }}>
    {([['index', 'Overview', '\u25c9'], ['activity', 'Activity', '\u25a5'], ['device', 'Device', '\u25c7'], ['profile', 'Profile', '\u25ce']] as const).map(([name, title, icon]) => <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 24 }}>{icon}</Text> }} />)}
    <Tabs.Screen name="friends" options={{ href: null }} />
    <Tabs.Screen name="settings" options={{ href: null }} />
    <Tabs.Screen name="explore" options={{ href: null }} />
  </Tabs></AppViewport></SensorProvider></ProfileProvider>;
}
