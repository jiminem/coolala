import { useAppTheme } from '@/stores/appearance-store';
import { useState } from 'react';
import { Link } from 'expo-router';
import { Text, TextInput, View } from 'react-native';
import { Button, Card, Copy, Heading, Screen, useAppStyles } from '@/components/coolala';
import { useProfile } from '@/stores/profile-store';

export default function Profile() {
  const s = useAppStyles();
  const { colors } = useAppTheme();
  const profile = useProfile();
  const [draft, setDraft] = useState('Nana');
  const [error, setError] = useState('');
  return <Screen title={profile.loggedIn ? `Hello, ${profile.name}.` : 'Your adventure starts here.'} subtitle="PROFILE / YOUR CIRCLE">
    <Card dark><View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: '#FF8D97', alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 30, fontWeight: '700', color: '#3B101B' }}>{(profile.loggedIn ? profile.name : 'Nana').slice(0, 1).toUpperCase()}</Text></View><Heading>{profile.loggedIn ? profile.name : 'Meet Nana'}</Heading><Copy>Your Coolala shirt, activities, and circle of friends in one place.</Copy><Text style={s.pill}>{profile.loggedIn ? 'LOCAL PROFILE ACTIVE' : 'SIGNED OUT'}</Text></Card>
    {!profile.loggedIn ? <Card><Heading>Your profile</Heading><Copy>Use Nana or choose a display name. This is a local profile, with no password, real account, or server connection.</Copy><Text style={s.label}>DISPLAY NAME</Text><TextInput accessibilityLabel="Profile display name" value={draft} onChangeText={setDraft} maxLength={30} placeholder="Nana" placeholderTextColor={colors.muted} style={s.input} autoCapitalize="words" onSubmitEditing={() => { if (draft.trim()) { profile.login(draft); setError(''); } else setError('Enter a display name to continue.'); }} /><Button title={`Log in as ${draft.trim() || 'Nana'}`} onPress={() => { if (!draft.trim()) { setError('Enter a display name to continue.'); return; } profile.login(draft); setError(''); }} />{!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}</Card> : <>
      <Card><Heading>Your circle</Heading><View style={s.row}><Copy>Accepted friends</Copy><Text style={s.pill}>{profile.friends.filter(friend => friend.status === 'accepted').length}</Text></View><View style={s.row}><Copy>Friends who can see your preview position</Copy><Text style={s.pill}>{profile.viewers.length}</Text></View><Link href="/friends" style={s.link}>Open Friends & location sharing</Link></Card>
      <Card><Heading>Your location, your choice</Heading><Copy>{profile.sharing ? 'Sharing is on. Only friends you individually enable can see your simulated position.' : 'Location sharing is off. Friends cannot see your simulated position.'}</Copy>{profile.sharing && <Button title="Stop sharing with everyone" onPress={profile.stopSharing} secondary />}</Card>
      <Button title="Log out" onPress={profile.logout} secondary /><Copy>Logging out stops sharing and removes your position from the map. Your profile and fictional friends reset when the page reloads.</Copy>
    </>}
    <Card><Heading>App preferences</Heading><Copy>Choose light or dark mode, and adjust temperature alerts, hydration reminders, and shirt vibration previews.</Copy><Link href="/settings" style={s.link}>Open Settings</Link></Card>
    <Copy>All friends and map positions in this preview are fictional. No real GPS, messages, or emergency notifications are sent.</Copy>
  </Screen>;
}
