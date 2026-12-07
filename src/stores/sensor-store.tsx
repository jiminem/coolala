import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { evaluate, simulate, type Scenario, type SensorData } from '@/services/sensors';
import { previewPhoneVibration } from '@/services/haptics';
import type { VibrationFeedback } from '@/services/haptics-types';
import { logWater, type HydrationLog } from '@/services/hydration';
import { elapsedMs, pauseSession, resumeSession, summarizeSession, type ActivitySession, type ActivityRecord } from '@/services/activity-session';

type Notice = { id: number; title: string; detail: string; timestamp: number };
function useStateModel() {
  const [connected, setConnected] = useState(true);
  const [running, setRunning] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [temperatureAlerts, setTemperatureAlerts] = useState(true);
  const [vibration, setVibration] = useState(true);
  const [vibrationFeedback, setVibrationFeedback] = useState<VibrationFeedback | null>(null);
  const [temperatureLimit, setTemperatureLimit] = useState(37);
  const [moistureLimit, setMoistureLimit] = useState(70);
  const [scenario, setScenario] = useState<Scenario>('steady');
  const [minutes, setMinutes] = useState(30);
  const [hydration, setHydration] = useState<HydrationLog>({ count: 0, entries: [] });
  const [lastDrink, setLastDrink] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [samples, setSamples] = useState<SensorData[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [sport, setSport] = useState('Running');
  const [session, setSession] = useState<ActivitySession | null>(null);
  const [records, setRecords] = useState<ActivityRecord[]>([]);
  const [lastRecord, setLastRecord] = useState<ActivityRecord | null>(null);
  const [activitySamples, setActivitySamples] = useState<SensorData[]>([]);
  const sessionRef = useRef<ActivitySession | null>(null);
  const sessionSamples = useRef<SensorData[]>([]);
  const triggered = useRef({ temperature: false, sweat: false, hydration: false });
  const sequence = useRef(0);
  const notify = (title: string, detail: string) => setNotices(old => [{ id: ++sequence.current, title, detail, timestamp: Date.now() }, ...old].slice(0, 20));

  useEffect(() => {
    const timer = setInterval(() => {
      const timestamp = Date.now();
      setNow(timestamp);
      const hydration = reminders && timestamp - lastDrink >= minutes * 60000;
      if (hydration && !triggered.current.hydration) notify('Time for a hydration check-in', 'Your selected reminder interval has elapsed.');
      triggered.current.hydration = hydration;
      if (!connected || !running) return;
      const sample = simulate(timestamp, scenario);
      setSamples(old => [...old, sample].slice(-120));
      if (sessionRef.current && sessionRef.current.resumedAt !== null) {
        sessionSamples.current.push(sample);
        setActivitySamples(old => [...old, sample].slice(-120));
      }
      const flags = evaluate(sample, temperatureLimit, moistureLimit);
      const temperature = flags.temperature && temperatureAlerts;
      const sweat = flags.sweat && reminders;
      if (temperature && !triggered.current.temperature) notify('Surface temperature threshold reached', `${sample.temperature.toFixed(1)} C meets your ${temperatureLimit} C preview threshold.${vibration ? ' Shirt vibration signal previewed; no hardware command sent.' : ''}`);
      if (sweat && !triggered.current.sweat) notify('Sweat awareness reminder', 'Moisture reached your preview threshold. Consider a hydration check-in. Moisture does not measure hydration status.');
      triggered.current.temperature = temperature;
      triggered.current.sweat = sweat;
    }, 2000);
    return () => clearInterval(timer);
  }, [connected, running, scenario, temperatureLimit, moistureLimit, temperatureAlerts, reminders, minutes, lastDrink, vibration, session]);

  useEffect(() => {
    if (!session || session.resumedAt === null) return;
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(clock);
  }, [session]);

  const start = () => {
    if (sessionRef.current) return;
    const time = Date.now();
    const next = { started: time, sport, activeMs: 0, resumedAt: time };
    sessionSamples.current = [];
    setActivitySamples([]);
    sessionRef.current = next;
    setSession(next);
    setNow(time);
    setLastRecord(null);
  };
  const togglePause = () => {
    const current = sessionRef.current;
    if (!current) return;
    const time = Date.now();
    const next = current.resumedAt === null ? resumeSession(current, time) : pauseSession(current, time);
    sessionRef.current = next;
    setSession(next);
    setNow(time);
  };
  const finish = () => {
    const current = sessionRef.current;
    if (!current) return;
    const record = summarizeSession(current, Date.now(), sessionSamples.current);
    setRecords(old => [record, ...old].slice(0, 30));
    setLastRecord(record);
    sessionRef.current = null;
    setSession(null);
  };
  const latest = samples.at(-1);
  return {
    connected, setConnected, running, setRunning, reminders, setReminders, minutes, setMinutes,
    temperatureAlerts, setTemperatureAlerts, vibration, setVibration, temperatureLimit, setTemperatureLimit,
    moistureLimit, setMoistureLimit, scenario, setScenario, water: hydration.count, waterEntries: hydration.entries, samples, notices, sport, setSport,
    session, records, lastRecord, start, finish, togglePause, paused: !!session && session.resumedAt === null,
    elapsed: session ? Math.floor(elapsedMs(session, now) / 1000) : 0,
    dismissSummary: () => setLastRecord(null),
    activitySamples,
    due: reminders && now - lastDrink >= minutes * 60000,
    flags: latest && connected && running ? evaluate(latest, temperatureLimit, moistureLimit) : null,
    drink: () => { const time = Date.now(); setHydration(previous => logWater(previous, time)); setLastDrink(time); },
    clear: () => setSamples([]), clearNotices: () => setNotices([]),
    vibrationFeedback,
    previewVibration: () => {
      if (!vibration) return;
      const feedback = previewPhoneVibration();
      setVibrationFeedback(feedback);
      notify('Phone vibration preview', feedback.message);
    },
  };
}
const Context = createContext<ReturnType<typeof useStateModel> | null>(null);
export function SensorProvider({ children }: { children: ReactNode }) {
  const state = useStateModel();
  return <Context.Provider value={state}>{children}</Context.Provider>;
}
export function useSensors() {
  const state = useContext(Context);
  if (!state) throw new Error('SensorProvider required');
  return state;
}
