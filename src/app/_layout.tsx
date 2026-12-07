import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { SensorProvider } from '@/components/coolala';
import { AppViewport } from '@/components/app-viewport';
import { ProfileProvider } from '@/stores/profile-store';
import { AppearanceProvider, useAppTheme } from '@/stores/appearance-store';
export default function Layout() {
  return <AppearanceProvider><Navigation /></AppearanceProvider>;
}
function Navigation() {
  const { colors } = useAppTheme();
  return <ProfileProvider><SensorProvider><AppViewport><Tabs screenOptions={{ headerShown: false, tabBarLabelPosition: 'below-icon', tabBarLabelStyle: { fontSize: 11, lineHeight: 16 }, sceneStyle: { backgroundColor: colors.background }, tabBarActiveTintColor: colors.accentText, tabBarInactiveTintColor: colors.muted, tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, height: 76, flexShrink: 0, paddingBottom: 12, paddingTop: 9 } }}>
    {([['index', 'Overview', '\u25c9'], ['activity', 'Activity', '\u25a5'], ['device', 'Device', '\u25c7'], ['profile', 'Profile', '\u25ce']] as const).map(([name, title, icon]) => <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 24 }}>{icon}</Text> }} />)}
    <Tabs.Screen name="friends" options={{ href: null }} />
    <Tabs.Screen name="settings" options={{ href: null }} />
    <Tabs.Screen name="explore" options={{ href: null }} />
  </Tabs></AppViewport></SensorProvider></ProfileProvider>;
}
