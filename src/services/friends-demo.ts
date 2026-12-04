export type FriendStatus = 'pending' | 'accepted';
export type DemoFriend = {
  id: string;
  name: string;
  sport: string;
  status: FriendStatus;
  sharesWithMe: boolean;
  iShareWithThem: boolean;
  online: boolean;
  x: number;
  y: number;
  updatedAt: number;
};
export function initialFriends(now: number): DemoFriend[] {
  return [
    { id: 'aina', name: 'Aina', sport: 'Badminton', status: 'accepted', sharesWithMe: true, iShareWithThem: false, online: true, x: 68, y: 31, updatedAt: now },
    { id: 'irfan', name: 'Irfan', sport: 'Tennis', status: 'accepted', sharesWithMe: false, iShareWithThem: false, online: true, x: 25, y: 65, updatedAt: now },
    { id: 'maya', name: 'Maya', sport: 'Hiking', status: 'accepted', sharesWithMe: true, iShareWithThem: false, online: false, x: 78, y: 72, updatedAt: now - 8 * 60000 },
  ];
}
export function canViewFriend(friend: DemoFriend, loggedIn: boolean) {
  return loggedIn && friend.status === 'accepted' && friend.sharesWithMe;
}
export function canViewMe(friend: DemoFriend, loggedIn: boolean, sharing: boolean) {
  return loggedIn && sharing && friend.status === 'accepted' && friend.iShareWithThem;
}
export function locationAge(updatedAt: number, now: number) {
  const seconds = Math.max(0, Math.floor((now - updatedAt) / 1000));
  return seconds < 60 ? `${seconds}s ago` : `${Math.floor(seconds / 60)}m ago`;
}
export function distanceLabel(x: number, y: number, otherX: number, otherY: number) {
  return `${Math.round(Math.hypot(x - otherX, y - otherY) * 12)} m (simulated)`;
}
