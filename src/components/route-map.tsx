import { FriendsMap } from '@/components/friends-map';
import type { RoutePoint } from '@/services/route-demo';

export function RouteMap({ route, progress, name }: { route: RoutePoint[]; progress: number; name: string }) {
  return <FriendsMap markers={[{ id: 'route', name, ...route[progress], stale: false, self: true }]} selected="route" onSelect={() => {}} />;
}
