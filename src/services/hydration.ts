export type WaterEntry = { id: number; timestamp: number; total: number };
export type HydrationLog = { count: number; entries: WaterEntry[] };
export function logWater(previous: HydrationLog, timestamp: number): HydrationLog {
  const count = previous.count + 1;
  return { count, entries: [...previous.entries, { id: count, timestamp, total: count }].slice(-24) };
}
export function hydrationPoints(entries: WaterEntry[]) {
  const recent = entries.slice(-8);
  const baseline = Math.max(0, (recent[0]?.total ?? 1) - 1);
  return [baseline, ...recent.map(entry => entry.total)];
}
