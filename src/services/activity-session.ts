import { demoRoute, routeDistance } from './route-demo';
import type { SensorData } from './sensors';

export const sports = ['Running', 'Walking', 'Cycling', 'Hiking', 'Badminton', 'Tennis', 'Football', 'Futsal', 'Gym', 'Outdoor'] as const;
export function isRouteSport(sport: string) { return ['Running', 'Walking', 'Cycling', 'Hiking', 'Outdoor'].includes(sport); }
export type ActivitySession = { started: number; sport: string; activeMs: number; resumedAt: number | null };
export type ActivityRecord = { id: number; sport: string; seconds: number; average: number | null; moisture: number | null; count: number; distance: number | null };
export function elapsedMs(session: ActivitySession, now: number) {
  return session.activeMs + (session.resumedAt === null ? 0 : Math.max(0, now - session.resumedAt));
}
export function pauseSession(session: ActivitySession, now: number): ActivitySession {
  return { ...session, activeMs: elapsedMs(session, now), resumedAt: null };
}
export function resumeSession(session: ActivitySession, now: number): ActivitySession {
  return session.resumedAt === null ? { ...session, resumedAt: now } : session;
}
export function routeProgress(seconds: number) { return Math.min(demoRoute.length - 1, Math.max(0, Math.floor(seconds / 2))); }
export function sessionDistance(sport: string, seconds: number) { return isRouteSport(sport) ? routeDistance(routeProgress(seconds)) / 4 : null; }
export function summarizeSession(session: ActivitySession, now: number, samples: SensorData[]): ActivityRecord {
  const seconds = Math.floor(elapsedMs(session, now) / 1000);
  return { id: session.started, sport: session.sport, seconds,
    average: samples.length ? samples.reduce((total, point) => total + point.temperature, 0) / samples.length : null,
    moisture: samples.length ? samples.reduce((total, point) => total + point.moisture, 0) / samples.length : null,
    count: samples.length, distance: sessionDistance(session.sport, seconds),
  };
}
