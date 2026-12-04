import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { evaluate, simulate, type Scenario, type SensorData } from '@/services/sensors';
import { previewPhoneVibration } from '@/services/haptics';
import type { VibrationFeedback } from '@/services/haptics-types';

type Notice = { id: number; title: string; detail: string; timestamp: number };
type Activity = { id: number; sport: string; seconds: number; average: number | null; count: number };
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
  const [water, setWater] = useState(0);
  const [lastDrink, setLastDrink] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [samples, setSamples] = useState<SensorData[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [sport, setSport] = useState('Running');
  const [session, setSession] = useState<{ started: number; sport: string } | null>(null);
  const [records, setRecords] = useState<Activity[]>([]);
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
      if (session) sessionSamples.current.push(sample);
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

  const start = () => { sessionSamples.current = []; setSession({ started: Date.now(), sport }); };
  const finish = () => {
    if (!session) return;
    const data = sessionSamples.current;
    setRecords(old => [{ id: session.started, sport: session.sport, seconds: Math.floor((Date.now() - session.started) / 1000), average: data.length ? data.reduce((sum, item) => sum + item.temperature, 0) / data.length : null, count: data.length }, ...old].slice(0, 30));
    setSession(null);
  };
  const latest = samples.at(-1);
  return {
    connected, setConnected, running, setRunning, reminders, setReminders, minutes, setMinutes,
    temperatureAlerts, setTemperatureAlerts, vibration, setVibration, temperatureLimit, setTemperatureLimit,
    moistureLimit, setMoistureLimit, scenario, setScenario, water, samples, notices, sport, setSport,
    session, records, start, finish, elapsed: session ? Math.max(0, Math.floor((now - session.started) / 1000)) : 0,
    due: reminders && now - lastDrink >= minutes * 60000,
    flags: latest && connected && running ? evaluate(latest, temperatureLimit, moistureLimit) : null,
    drink: () => { setWater(value => value + 1); setLastDrink(Date.now()); },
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
