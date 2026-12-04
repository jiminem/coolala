export type RoutePoint = { x: number; y: number };
// Fictional map-space coordinates, not latitude/longitude.
const stops: RoutePoint[] = [
  { x: 36, y: 76 }, { x: 27, y: 65 }, { x: 30, y: 48 }, { x: 39, y: 33 },
  { x: 54, y: 24 }, { x: 70, y: 29 }, { x: 78, y: 44 }, { x: 72, y: 61 },
  { x: 58, y: 70 }, { x: 47, y: 79 }, { x: 36, y: 76 },
];
export const demoRoute: RoutePoint[] = stops.flatMap((point, index) => {
  const next = stops[index + 1];
  if (!next) return [point];
  return Array.from({ length: 8 }, (_, step) => ({ x: point.x + (next.x - point.x) * step / 8, y: point.y + (next.y - point.y) * step / 8 }));
});
export function routeDistance(index: number) {
  const end = Math.max(0, Math.min(demoRoute.length - 1, index));
  return demoRoute.slice(1, end + 1).reduce((total, point, i) => total + Math.hypot(point.x - demoRoute[i].x, point.y - demoRoute[i].y) * 12, 0);
}
