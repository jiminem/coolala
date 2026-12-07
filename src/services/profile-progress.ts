import type { ActivityRecord } from './activity-session';
const dayMs = 86400000;
const dayFormatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', year: 'numeric', month: '2-digit', day: '2-digit' });
const labelFormatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short' });
// Convert timestamps to Malaysian calendar days before grouping activity records.
export function calendarDay(time: number) {
  const parts = dayFormatter.formatToParts(new Date(time));
  const value = (kind: string) => Number(parts.find(part => part.type === kind)?.value);
  return Date.UTC(value('year'), value('month') - 1, value('day'));
}
export function weekStart(day: number) { return day - ((new Date(day).getUTCDay() + 6) % 7) * dayMs; }
export function weekLabel(day: number) {
  return labelFormatter.format(new Date(day));
}
export function progressWeeks(records: ActivityRecord[], now: number, sport: string) {
  const thisWeek = weekStart(calendarDay(now));
  const grouped = new Map<number, ActivityRecord[]>();
  for (const record of records) {
    if (sport !== 'All sports' && record.sport !== sport) continue;
    const week = weekStart(calendarDay(record.id));
    grouped.set(week, [...(grouped.get(week) ?? []), record]);
  }
  return Array.from({ length: 12 }, (_, index) => {
    const start = thisWeek - (11 - index) * 7 * dayMs;
    const entries = grouped.get(start) ?? [];
    return { start, label: weekLabel(start), endLabel: weekLabel(start + 6 * dayMs), count: entries.length,
      seconds: entries.reduce((sum, record) => sum + record.seconds, 0),
      km: entries.reduce((sum, record) => sum + (record.distance ?? 0), 0) / 1000,
    };
  });
}
export function activeWeekStreak(records: ActivityRecord[], now: number) {
  const weeks = new Set(records.map(record => weekStart(calendarDay(record.id))));
  let current = weekStart(calendarDay(now));
  if (!weeks.has(current)) current -= 7 * dayMs;
  let count = 0;
  while (weeks.has(current)) { count++; current -= 7 * dayMs; }
  return count;
}
export function monthActivity(records: ActivityRecord[], now: number) {
  const today = new Date(calendarDay(now));
  const start = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1);
  const count = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 0)).getUTCDate();
  const active = new Set(records.map(record => calendarDay(record.id)));
  return { offset: (new Date(start).getUTCDay() + 6) % 7,
    label: new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', month: 'long', year: 'numeric' }).format(new Date(start)),
    days: Array.from({ length: count }, (_, index) => ({ day: index + 1, active: active.has(start + index * dayMs) })),
  };
}
