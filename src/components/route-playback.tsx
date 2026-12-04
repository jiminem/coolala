import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Choices, Copy, Heading, s } from '@/components/coolala';
import { RouteMap } from '@/components/route-map';
import { demoRoute, routeDistance } from '@/services/route-demo';
import { duration } from '@/services/sensors';
import { useProfile } from '@/stores/profile-store';

export function RoutePlayback() {
  const { name } = useProfile();
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const finished = progress === demoRoute.length - 1;
  useEffect(() => {
    if (!playing || finished) return;
    const timer = setInterval(() => setProgress(value => Math.min(demoRoute.length - 1, value + 1)), 1000 / speed);
    return () => clearInterval(timer);
  }, [playing, speed, finished]);
  const elapsed = progress * 4;
  return <Card>
    <View style={s.row}><Heading>{name}&apos;s route</Heading><Text style={s.pill}>{finished ? 'ROUTE COMPLETE' : playing ? 'MOVING PREVIEW' : 'PAUSED'}</Text></View>
    <RouteMap route={demoRoute} progress={progress} name={name} />
    <View style={s.row}><View><Text style={s.label}>DISTANCE</Text><Text style={s.number}>{(routeDistance(progress) / 1000).toFixed(2)}<Text style={{ fontSize: 15 }}> km</Text></Text></View><View><Text style={s.label}>ROUTE TIME</Text><Text style={s.number}>{duration(elapsed)}</Text></View></View>
    <View style={{ height: 5, borderRadius: 5, backgroundColor: '#61404B', overflow: 'hidden' }}><View style={{ height: 5, width: `${progress / (demoRoute.length - 1) * 100}%`, backgroundColor: '#E63859' }} /></View>
    <Copy>The red line grows behind your moving marker. Dashed line = remaining route. Distance and route time are simulated; each playback step represents 4 seconds of activity.</Copy>
    <View style={s.grid}><View style={{ flex: 1 }}><Button title={finished ? 'Replay route' : playing ? 'Pause movement' : 'Resume movement'} onPress={() => { if (finished) setProgress(0); setPlaying(finished || !playing); }} /></View><View style={{ flex: 1 }}><Button title="Restart route" onPress={() => { setProgress(0); setPlaying(true); }} secondary /></View></View>
    <Choices values={[1, 2, 4]} value={speed} onChange={setSpeed} label={value => `${value}x playback`} />
    <Copy>Simulated: no GPS permission, real location, or route upload. Playback is separate from your activity timer.</Copy>
  </Card>;
}
