import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { initialFriends, type DemoFriend, canViewMe } from '@/services/friends-demo';

function useProfileModel() {
  const [name, setName] = useState('Nana');
  const [bio, setBio] = useState('Move comfortably. Stay connected.');
  const [loggedIn, setLoggedIn] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [position, setPosition] = useState({ x: 40, y: 53 });
  const [friends, setFriends] = useState(() => initialFriends(Date.now()));
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    if (!loggedIn) return;
    const timer = setInterval(() => {
      const time = Date.now();
      setNow(time);
      setFriends(old => old.map((friend, index) => friend.status === 'accepted' && friend.online && friend.sharesWithMe
        ? { ...friend, x: (friend.id === 'aina' ? 68 : 30 + (index * 17) % 45) + Math.sin(time / 25000 + index) * 4, y: (friend.id === 'aina' ? 31 : 30 + (index * 14) % 40) + Math.cos(time / 25000 + index) * 3, updatedAt: time }
        : friend));
      if (sharing) setPosition({ x: 40 + Math.sin(time / 30000) * 5, y: 53 + Math.cos(time / 30000) * 4 });
    }, 3000);
    return () => clearInterval(timer);
  }, [loggedIn, sharing]);

  function updateFriend(id: string, patch: Partial<DemoFriend>) {
    if (!loggedIn) return;
    setFriends(old => old.map(friend => friend.id === id ? { ...friend, ...patch } : friend));
  }
  function login(displayName: string) {
    const cleaned = displayName.trim().slice(0, 30);
    if (!cleaned) return;
    setName(cleaned);
    setLoggedIn(true);
    setNow(Date.now());
  }
  function stopSharing() {
    setSharing(false);
    setHelp(false);
    setFriends(old => old.map(friend => ({ ...friend, iShareWithThem: false })));
  }
  function logout() {
    stopSharing();
    setLoggedIn(false);
    setCheckIn(null);
    setPosition({ x: 40, y: 53 });
  }
  function invite(displayName: string) {
    const cleaned = displayName.trim().slice(0, 30);
    if (!loggedIn || !cleaned || cleaned.toLowerCase() === name.toLowerCase() || friends.some(friend => friend.name.toLowerCase() === cleaned.toLowerCase())) return false;
    setFriends(old => [...old, { id: `friend-${Date.now()}`, name: cleaned, sport: 'Walking', status: 'pending', sharesWithMe: false, iShareWithThem: false, online: true, x: 30, y: 35, updatedAt: Date.now() }]);
    return true;
  }
  return {
    name, bio, loggedIn, login, logout, sharing, startSharing: () => { if (loggedIn) setSharing(true); }, stopSharing,
    updateProfile: (displayName: string, description: string) => {
      if (!displayName.trim()) return false;
      setName(displayName.trim().slice(0, 30));
      setBio(description.trim().slice(0, 140));
      return true;
    },
    now, position, friends, updateFriend, invite, checkIn, help,
    viewers: friends.filter(friend => canViewMe(friend, loggedIn, sharing)),
    removeFriend: (id: string) => setFriends(old => old.filter(friend => friend.id !== id)),
    sendCheckIn: () => { if (loggedIn) { setCheckIn('I am OK. Taking a break at the park.'); setHelp(false); } },
    previewHelp: () => { if (loggedIn) { setHelp(true); setCheckIn('Preview: I need a check-in from my friends.'); } },
  };
}
const Context = createContext<ReturnType<typeof useProfileModel> | null>(null);
export function ProfileProvider({ children }: { children: ReactNode }) {
  const profile = useProfileModel();
  return <Context.Provider value={profile}>{children}</Context.Provider>;
}
export function useProfile() {
  const profile = useContext(Context);
  if (!profile) throw new Error('ProfileProvider is required');
  return profile;
}
