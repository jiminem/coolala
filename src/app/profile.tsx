import { useState } from 'react';
import { Link } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppTheme, type AppColors } from '@/stores/appearance-store';
import { Button, Card, Choices, Copy, Heading, Screen, useAppStyles, useSensors } from '@/components/coolala';
import { useProfile } from '@/stores/profile-store';
import { ProgressChart } from '@/components/progress-chart';
import { ProfilePhoto } from '@/components/profile-photo';
import { activeWeekStreak, monthActivity, progressWeeks } from '@/services/profile-progress';
import { sports } from '@/services/activity-session';
import { duration } from '@/services/sensors';

const tabs = [['Progress', '\u25a5'], ['Activities', '\u223f'], ['Gallery', '\u25a6'], ['More', '\u2630']] as const;
type Tab = typeof tabs[number][0];
export default function Profile() {
  const s = useAppStyles();
  const { colors } = useAppTheme();
  const styles = createStyles(colors);
  const profile = useProfile();
  const { records } = useSensors();
  const [tab, setTab] = useState<Tab>('Progress');
  const [editing, setEditing] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [draft, setDraft] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [message, setMessage] = useState('');
  const [filter, setFilter] = useState('All sports');
  const [showFilter, setShowFilter] = useState(false);
  const [query, setQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState(11);
  const [today] = useState(() => Date.now());
  const weeks = progressWeeks(records, today, filter);
  const week = weeks[selectedWeek];
  const streak = activeWeekStreak(records, today);
  const month = monthActivity(records, today);
  const friends = profile.friends.filter(friend => friend.status === 'accepted');
  const filteredRecords = records.filter(record => record.sport.toLowerCase().includes(query.toLowerCase()));
  const routeRecords = records.filter(record => record.distance !== null);
  const appUrl = 'https://coolala.vercel.app/profile';
  async function copyLink() {
    try {
      if (Platform.OS !== 'web' || !navigator.clipboard) { setMessage('Open coolala.vercel.app/profile to share the app.'); return; }
      await navigator.clipboard.writeText(appUrl);
      setMessage('App link copied. Your local profile details are not included.');
    } catch { setMessage('Copy this link from the field below. Clipboard access is unavailable.'); }
  }
  return <Screen title={profile.name} subtitle="YOUR PROFILE" hideHeading>
    <View style={s.row}><Link href="/activity" accessibilityLabel="Add an activity" style={styles.tool}>+</Link><Text style={styles.toolbarTitle}>Your profile</Text><View style={{ flexDirection: 'row', gap: 8 }}><Pressable accessibilityRole="button" accessibilityLabel="Search activities" onPress={() => { setTab('Activities'); setShowSearch(!showSearch); }} style={styles.toolButton}><Text style={styles.toolIcon}>{'\u2315'}</Text></Pressable><Link href="/settings" accessibilityLabel="Open settings" style={styles.tool}>{'\u2699'}</Link></View></View>
    <View style={styles.identity}><ProfilePhoto /><View style={{ flex: 1, gap: 5 }}><Text accessibilityRole="header" style={styles.name}>{profile.name}</Text><Copy>{records.length} {records.length === 1 ? 'activity' : 'activities'}</Copy><Text style={styles.bio}>{profile.bio}</Text></View></View>
    <View style={s.row}><Link href="/friends" style={styles.social}>{friends.length} friends  /  {profile.viewers.length} location viewers</Link><Text style={s.pill}>{profile.loggedIn ? 'LOCAL PROFILE ACTIVE' : 'SIGNED OUT'}</Text></View>
    <View style={s.grid}><Pressable accessibilityRole="button" onPress={() => { setDraft(profile.name); setBio(profile.bio); setMessage(''); setEditing(!editing); setSharing(false); }} style={styles.outline}><Text style={styles.outlineText}>Edit profile</Text></Pressable><Pressable accessibilityRole="button" onPress={() => { setSharing(!sharing); setEditing(false); setMessage(''); }} style={styles.outline}><Text style={styles.outlineText}>Share profile</Text></Pressable></View>
    {editing && <Card><Heading>Edit your local profile</Heading><ProfilePhoto size={112} controls /><Text style={s.label}>DISPLAY NAME</Text><TextInput accessibilityLabel="Profile display name" value={draft} onChangeText={setDraft} maxLength={30} style={s.input} placeholderTextColor={colors.muted} /><Text style={s.label}>BIO</Text><TextInput accessibilityLabel="Profile bio" value={bio} onChangeText={setBio} maxLength={140} style={s.input} multiline /><View style={s.grid}><View style={s.cell}><Button title="Save changes" onPress={() => { if (profile.updateProfile(draft, bio)) { setEditing(false); setMessage('Profile updated for this visit.'); } else setMessage('Enter a display name.'); }} /></View><View style={s.cell}><Button title="Cancel" onPress={() => setEditing(false)} secondary /></View></View></Card>}
    {sharing && <Card><Heading>Share Coolala</Heading><Copy>Your profile is local to this browser session. This link opens Coolala; it does not publish your name, activity history, or locations.</Copy><TextInput accessibilityLabel="Coolala app link" value={appUrl} editable={false} selectTextOnFocus style={s.input} /><Button title="Copy app link" onPress={() => { void copyLink(); }} /></Card>}
    {!!message && <Text accessibilityLiveRegion="polite" style={s.copy}>{message}</Text>}
    {!profile.loggedIn && <View style={{ gap: 8 }}><Button title={`Log in as ${profile.name}`} onPress={() => profile.login(profile.name)} /><Text style={styles.fine}>Local preview profile. No password or online account.</Text></View>}
    <View accessibilityRole="tablist" style={styles.tabs}>{tabs.map(([label, icon]) => <Pressable key={label} accessibilityRole="tab" accessibilityState={{ selected: tab === label }} onPress={() => setTab(label)} style={[styles.tab, tab === label && { borderBottomColor: colors.accent }]}><Text style={[styles.tabIcon, tab === label && { color: colors.text }]}>{icon}</Text><Text style={[styles.tabLabel, tab === label && { color: colors.accentText, fontWeight: '700' }]}>{label}</Text></Pressable>)}</View>
    {tab === 'Progress' && <>
      <Card><View style={s.row}><Heading>{week.label} - {week.endLabel}</Heading><Pressable accessibilityRole="button" accessibilityLabel="Filter weekly progress by sport" onPress={() => setShowFilter(!showFilter)} style={styles.filter}><Text style={{ color: colors.text, fontWeight: '600' }}>{filter} {showFilter ? '\u2303' : '\u2304'}</Text></Pressable></View>
        {showFilter && <Choices values={['All sports', ...sports]} value={filter} onChange={value => { setFilter(value); setShowFilter(false); }} />}
        <View style={styles.metrics}>{[[`${week.km.toFixed(2)} km`, 'Distance'], [`${Math.floor(week.seconds / 60)}m`, 'Active time'], [String(week.count), 'Sessions']].map(([value, label]) => <View key={label} style={{ flex: 1, gap: 7 }}><Text style={styles.metricLabel}>{label}</Text><Text style={styles.metricValue}>{value}</Text></View>)}</View>
        <Copy>Past 12 weeks / select a point to view that week</Copy><ProgressChart values={weeks.map(item => item.km)} labels={weeks.map(item => item.label)} selected={selectedWeek} onSelect={setSelectedWeek} />
        {!records.length && <Text style={styles.fine}>No saved sessions yet. Finish an activity to build your progress. Distance comes from simulated route sessions.</Text>}
      </Card>
      <Card><View style={s.row}><Heading>Consistency</Heading><Text style={styles.fine}>{month.label}</Text></View><View style={styles.streakRow}><View style={{ alignItems: 'center', minWidth: 88, gap: 4 }}><Text style={{ fontSize: 38, color: colors.accent }}>{'\u2668'}</Text><Text style={{ fontSize: 35, fontWeight: '800', color: colors.text }}>{streak}</Text><Text style={styles.metricLabel}>{streak === 1 ? 'active week' : 'active weeks'}</Text></View><View style={{ flex: 1 }}><View style={styles.calendar}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => <Text key={index} style={styles.calendarLabel}>{day}</Text>)}{Array.from({ length: month.offset }, (_, index) => <View key={`blank-${index}`} style={styles.calendarCell} />)}{month.days.map(day => <View key={day.day} accessibilityLabel={`Day ${day.day}${day.active ? ', activity recorded' : ''}`} style={styles.calendarCell}><View style={[styles.dot, day.active && { backgroundColor: colors.accent, borderColor: colors.accent }]} /></View>)}</View></View></View><Copy>Highlighted days have saved sessions. A week counts toward your streak when you finish at least one activity.</Copy></Card>
      <Link href="/activity" style={s.link}>Start your next activity</Link>
    </>}
    {tab === 'Activities' && <>
      <View style={s.row}><Heading>Your activities</Heading><Link href="/activity" style={s.link}>+ Add</Link></View>
      {showSearch && <TextInput accessibilityLabel="Search saved activities by sport" placeholder="Search a sport..." placeholderTextColor={colors.muted} value={query} onChangeText={setQuery} style={s.input} />}
      {!filteredRecords.length && <Card><Heading>{records.length ? 'No matching activities' : 'Your story starts with one session.'}</Heading><Copy>{records.length ? 'Try another sport name.' : 'Choose a sport in Activity, then finish the session to save it here.'}</Copy><Link href="/activity" style={s.link}>Open Activity</Link></Card>}
      {filteredRecords.map(record => <Card key={record.id}><View style={s.row}><Heading>{record.sport}</Heading><Text style={s.pill}>SIMULATED SESSION</Text></View><Copy>{new Date(record.id).toLocaleString('en-GB', {timeZone:'Asia/Kuala_Lumpur'})}</Copy><View style={s.row}><Text style={styles.metricValue}>{duration(record.seconds)}</Text>{record.distance !== null && <Text style={styles.metricValue}>{(record.distance / 1000).toFixed(2)} km</Text>}</View><Copy>{record.count} readings / average surface temperature {record.average === null ? '--' : record.average.toFixed(1) + ' C'}</Copy></Card>)}
    </>}
    {tab === 'Gallery' && <><Heading>Route gallery</Heading><Copy>A visual collection of your saved simulated route sessions. No photos are uploaded.</Copy>{!routeRecords.length && <Card><Heading>No route cards yet</Heading><Copy>Finish a running, walking, cycling, hiking, or outdoor session to add a card.</Copy><Link href="/activity" style={s.link}>Record an activity</Link></Card>}{routeRecords.map(record => <Card key={record.id}><View style={styles.routeArt}><View style={styles.routeShape} /><Text style={{ color: colors.accentText, fontWeight: '800', fontSize: 24 }}>{(record.distance! / 1000).toFixed(2)} km</Text><Text style={styles.fine}>SIMULATED ROUTE CARD</Text></View><View style={s.row}><Heading>{record.sport}</Heading><Text style={styles.fine}>{duration(record.seconds)}</Text></View></Card>)}</>}
    {tab === 'More' && <>
      <Card><Heading>Your circle</Heading><Copy>{friends.length} fictional friends / {profile.viewers.length} can see your simulated position.</Copy><Link href="/friends" style={s.link}>Friends & location sharing</Link>{profile.sharing && <Button title="Stop sharing with everyone" onPress={profile.stopSharing} secondary />}</Card>
      <Card><Heading>Preferences</Heading><Link href="/settings" style={s.link}>Appearance, alerts & reminders</Link><Copy>Light and dark mode are available from the screen header too.</Copy></Card>
      <Card><Heading>Your local profile</Heading><Copy>Activities, profile text, and fictional friends reset on reload. Your selected photo stays in this browser until you remove it. No real GPS, messages, or emergency notifications are sent.</Copy>{profile.loggedIn ? <Button title="Log out" onPress={profile.logout} secondary /> : <Button title={`Log in as ${profile.name}`} onPress={() => profile.login(profile.name)} />}</Card>
    </>}
  </Screen>;
}
const createStyles = (colors: AppColors) => StyleSheet.create({
  toolbarTitle: { color: colors.text, fontSize: 16, fontWeight: '700' }, tool: { color: colors.text, fontSize: 25, width: 44, height: 44, lineHeight: 42, textAlign: 'center', borderRadius: 22, borderWidth: 1, borderColor: colors.border }, toolButton: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }, toolIcon: { color: colors.text, fontSize: 28 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 8 }, avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.pill, alignItems: 'center', justifyContent: 'center' }, initial: { fontSize: 36, fontWeight: '700', color: colors.accentText }, name: { fontSize: 27, fontWeight: '800', color: colors.text, letterSpacing: -0.7 }, bio: { fontSize: 13, lineHeight: 20, color: colors.muted }, social: { color: colors.text, fontSize: 14, paddingVertical: 10 },
  outline: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 24, padding: 13, minHeight: 48, alignItems: 'center', justifyContent: 'center' }, outlineText: { fontWeight: '700', color: colors.text, fontSize: 14 },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.border, marginTop: 2 }, tab: { flex: 1, alignItems: 'center', gap: 5, paddingVertical: 12, borderBottomWidth: 3, borderBottomColor: 'transparent', minHeight: 68 }, tabIcon: { fontSize: 25, color: colors.muted }, tabLabel: { color: colors.muted, fontSize: 11 },
  filter: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 10, borderRadius: 12, backgroundColor: colors.raised }, metrics: { flexDirection: 'row', gap: 10 }, metricLabel: { color: colors.muted, fontSize: 12 }, metricValue: { color: colors.text, fontWeight: '800', fontSize: 23 }, fine: { color: colors.muted, fontSize: 11, lineHeight: 18 },
  streakRow: { flexDirection: 'row', gap: 20, alignItems: 'center' }, calendar: { flexDirection: 'row', flexWrap: 'wrap' }, calendarLabel: { width: '14.285%', textAlign: 'center', fontSize: 9, color: colors.muted, marginBottom: 6 }, calendarCell: { width: '14.285%', height: 24, alignItems: 'center', justifyContent: 'center' }, dot: { width: 11, height: 11, borderRadius: 6, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.raised },
  routeArt: { height: 150, borderRadius: 16, backgroundColor: colors.raised, alignItems: 'center', justifyContent: 'center', gap: 8, overflow: 'hidden' }, routeShape: { position: 'absolute', width: 100, height: 190, borderRadius: 70, borderWidth: 3, borderColor: colors.border, transform: [{ rotate: '40deg' }] },
});
