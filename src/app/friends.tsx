import { useAppTheme } from '@/stores/appearance-store';
import { useState } from 'react';
import { Link } from 'expo-router';
import { Switch, Text, TextInput, View } from 'react-native';
import { Button, Card, Choices, Copy, Heading, Screen, useAppStyles } from '@/components/coolala';
import { FriendsMap, type MapMarker } from '@/components/friends-map';
import { useProfile } from '@/stores/profile-store';
import { canViewFriend, canViewMe, distanceLabel, locationAge } from '@/services/friends-demo';

export default function Friends() {
  const s = useAppStyles();
  const { colors } = useAppTheme();
  const profile = useProfile();
  const [selected, setSelected] = useState('aina');
  const [draft, setDraft] = useState('');
  const [message, setMessage] = useState('');
  const [perspective, setPerspective] = useState('My view');
  if (!profile.loggedIn) return <Screen title="Good company. More confidence." subtitle="FRIENDS / LOCATION SHARING"><Card dark><Heading>Stay connected with your circle</Heading><Copy>Try mutual location sharing, friend requests, and check-ins with Nana and fictional Coolala friends.</Copy><Link href="/profile" style={s.link}>Log in as Nana to explore</Link></Card><Copy>This preview does not access GPS or track real people.</Copy></Screen>;

  const visible = profile.friends.filter(friend => canViewFriend(friend, profile.loggedIn));
  const chosen = profile.friends.find(friend => friend.id === selected);
  const markers: MapMarker[] = visible.map(friend => ({ id: friend.id, name: friend.name, x: friend.x, y: friend.y, stale: !friend.online }));
  if (profile.sharing) markers.push({ id: 'me', name: profile.name, ...profile.position, stale: false, self: true });
  const friendCanSeeMe = chosen && canViewMe(chosen, profile.loggedIn, profile.sharing);
  const previewMarkers: MapMarker[] = friendCanSeeMe ? [{ id: 'me', name: profile.name, ...profile.position, stale: false, self: true }] : [];
  return <Screen title="Your circle, a little closer." subtitle="FRIENDS / SIMULATED LOCATION">
    <View style={s.row}><Text style={s.pill}>FICTIONAL LOCATIONS ONLY</Text><Text style={s.copy}>{visible.length} friends sharing</Text></View>
    <Card dark><View style={s.row}><Heading>{profile.sharing ? 'Your sharing is on' : 'Your sharing is off'}</Heading><Text style={s.pill}>{profile.viewers.length} VIEWERS</Text></View><Copy>{profile.sharing ? 'Choose who can see you using the switches below. You can stop sharing at any time.' : 'Start preview sharing, then enable individual accepted friends. Nothing is shared automatically.'}</Copy><Button title={profile.sharing ? 'Stop sharing with everyone' : 'Start location sharing'} onPress={profile.sharing ? profile.stopSharing : profile.startSharing} /></Card>
    <Choices values={['My view', 'Friend preview']} value={perspective} onChange={setPerspective} />
    {perspective === 'My view' ? <><FriendsMap markers={markers} selected={selected} onSelect={setSelected} /><Copy>Tap a marker to select it. Rose = friend sharing; coral = you; grey = an offline friend&apos;s last known preview position.</Copy></> : <Card><Heading>What can {chosen?.name ?? 'a friend'} see?</Heading><Copy>This is a local role preview, not a real friend&apos;s account. Select a friend below to inspect their view of your position.</Copy><FriendsMap markers={previewMarkers} selected="me" onSelect={() => {}} /><Copy>{friendCanSeeMe ? `${chosen?.name} can see ${profile.name}'s simulated position because you explicitly enabled sharing with them.` : `${chosen?.name ?? 'This friend'} cannot see your position. Both an accepted friendship and your sharing permission are needed.`}</Copy></Card>}
    {selected === 'me' && profile.sharing && <Card><Heading>{profile.name}&apos;s preview position</Heading><Copy>Simulated position updates every 3 seconds while this preview is open. Shared with: {profile.viewers.map(friend => friend.name).join(', ') || 'nobody yet'}.</Copy></Card>}
    <Heading>Your friends</Heading>
    {profile.friends.map(friend => {
      const viewable = canViewFriend(friend, profile.loggedIn);
      return <Card key={friend.id}>
        <View style={s.row}><Heading>{friend.name}</Heading><Text style={s.pill}>{friend.status === 'pending' ? 'REQUEST PENDING' : friend.online ? 'ONLINE' : 'OFFLINE'}</Text></View>
        <Copy>{friend.sport} / Coolala Shirt</Copy>
        {friend.status === 'pending' ? <><Copy>Fictional request created. This friend cannot see you, and you cannot see them until they accept and choose to share.</Copy><Button title={`Simulate ${friend.name} accepting`} onPress={() => profile.updateFriend(friend.id, { status: 'accepted' })} secondary /></> : <>
          <Copy>{viewable ? `${friend.online ? 'Simulated update' : 'Last known preview location'}: ${locationAge(friend.updatedAt, profile.now)}${friend.online ? ' / accuracy +/- 12 m (simulated)' : ' / stale; not a live position'}` : `${friend.name} is not sharing their position with you.`}</Copy>
          {viewable && profile.sharing && friend.online && <Copy>From you: {distanceLabel(profile.position.x, profile.position.y, friend.x, friend.y)}</Copy>}
          <View style={s.row}><Text style={[s.copy, { flex: 1 }]}>Let {friend.name} see my preview location</Text><Switch accessibilityLabel={`Share my preview location with ${friend.name}`} disabled={!profile.sharing} value={profile.sharing && friend.iShareWithThem} onValueChange={value => profile.updateFriend(friend.id, { iShareWithThem: value })} trackColor={{ true: '#D74B63', false: '#70545E' }} /></View>
          {!profile.sharing && <Copy>Start sharing above to enable this control.</Copy>}
          <Button title={selected === friend.id ? `${friend.name} selected` : `Select ${friend.name}`} onPress={() => setSelected(friend.id)} secondary />
          {selected === friend.id && <View style={{ gap: 12, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 16 }}><Text style={s.label}>SIMULATE YOUR FRIEND</Text><Copy>These switches only act out the other person&apos;s choices for this demonstration.</Copy><View style={s.row}><Copy>{friend.name} shares with me</Copy><Switch accessibilityLabel={`Simulate ${friend.name} sharing with me`} value={friend.sharesWithMe} onValueChange={value => profile.updateFriend(friend.id, { sharesWithMe: value, updatedAt: Date.now() })} trackColor={{ true: '#D74B63', false: '#70545E' }} /></View><View style={s.row}><Copy>{friend.name} is online</Copy><Switch accessibilityLabel={`Simulate ${friend.name} online`} value={friend.online} onValueChange={value => profile.updateFriend(friend.id, { online: value })} trackColor={{ true: '#D74B63', false: '#70545E' }} /></View></View>}
        </>}
        <Button title={friend.status === 'pending' ? 'Cancel request' : `Remove ${friend.name}`} onPress={() => profile.removeFriend(friend.id)} secondary />
      </Card>;
    })}
    {!profile.friends.length && <Copy>Your circle is empty. Add a fictional friend below.</Copy>}
    <Card><Heading>Add a friend</Heading><Copy>Enter a fictional name to try a friend request. No invitation is sent to a real person.</Copy><TextInput accessibilityLabel="Fictional friend name" value={draft} onChangeText={setDraft} maxLength={30} placeholder="e.g. Sara" placeholderTextColor={colors.muted} style={s.input} /><Button title="Create friend request" onPress={() => { const added = profile.invite(draft); setMessage(added ? 'Preview request created. Simulate acceptance in the new friend card.' : 'Use a different, non-empty friend name.'); if (added) setDraft(''); }} />{!!message && <Text accessibilityLiveRegion="polite" style={s.copy}>{message}</Text>}</Card>
    <Card><Heading>Check in with your circle</Heading><Copy>Try the messages friends could use to check on one another. This preview sends no messages or emergency alerts.</Copy><Button title="Preview: I am OK" onPress={profile.sendCheckIn} /><Button title="Preview: Ask friends to check in" onPress={profile.previewHelp} secondary />{profile.checkIn && <View style={{ gap: 8 }}><Text style={s.pill}>{profile.help ? 'CHECK-IN REQUEST PREVIEW' : 'CHECK-IN PREVIEW'}</Text><Copy>{profile.name}: {profile.checkIn}</Copy><Copy>Preview recipients: {profile.friends.filter(friend => friend.status === 'accepted').map(friend => friend.name).join(', ') || 'no accepted friends'}.</Copy></View>}</Card>
    <Copy>This fictional map is not a rescue or emergency service. A real browser app can stop updating when closed, offline, or when the phone locks; an old position must always be shown as last known.</Copy>
  </Screen>;
}
