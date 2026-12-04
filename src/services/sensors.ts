export interface SensorData {
  temperature: number;
  moisture: number;
  batteryLevel: number;
  timestamp: number;
}
export type Scenario = 'steady' | 'warm' | 'sweat';
export function simulate(timestamp: number, scenario: Scenario): SensorData {
  return {
    temperature: +(scenario === 'warm' ? 37.6 : 34.2 + Math.sin(timestamp / 18000) * 0.6).toFixed(1),
    moisture: scenario === 'sweat' ? 82 : Math.round(45 + Math.sin(timestamp / 23000) * 8),
    batteryLevel: 85,
    timestamp,
  };
}
export function evaluate(sample: SensorData, temperatureLimit: number, moistureLimit: number) {
  return { temperature: sample.temperature >= temperatureLimit, sweat: sample.moisture >= moistureLimit };
}
export function duration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
