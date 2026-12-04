import { Pressable, Text, View } from 'react-native';

export type MapMarker = { id: string; name: string; x: number; y: number; stale: boolean; self?: boolean };
export function FriendsMap({ markers, selected, onSelect }: { markers: MapMarker[]; selected: string; onSelect: (id: string) => void }) {
  return <View style={{ height: 310, overflow: 'hidden', borderRadius: 18, backgroundColor: '#223C2A', borderWidth: 1, borderColor: '#426249' }} accessibilityLabel="Fictional park map. All positions and routes are simulated.">
    <View style={{ position: 'absolute', width: 85, height: 390, left: '8%', top: -35, backgroundColor: '#254C58', transform: [{ rotate: '-15deg' }] }} />
    <View style={{ position: 'absolute', width: '110%', height: 26, left: '-5%', top: '46%', backgroundColor: '#6F7253', transform: [{ rotate: '-18deg' }] }} />
    <View style={{ position: 'absolute', width: '42%', height: 22, left: '48%', top: '67%', backgroundColor: '#6F7253', transform: [{ rotate: '44deg' }] }} />
    <View style={{ position: 'absolute', width: '27%', height: 62, left: '56%', top: '15%', borderColor: '#669679', borderWidth: 2, borderRadius: 8, backgroundColor: '#304D36' }} />
    <Text style={{ position: 'absolute', top: 13, left: 13, color: '#D8E6C9', fontSize: 10, fontWeight: '700', backgroundColor: '#13231BDD', padding: 7, borderRadius: 6 }}>FICTIONAL PARK / SIMULATED MAP</Text>
    <Text style={{ position: 'absolute', top: '15%', left: '57%', color: '#C6D5B7', fontSize: 9 }}>SPORTS COURTS</Text>
    <Text style={{ position: 'absolute', bottom: 15, left: 16, color: '#B3C6C5', fontSize: 10 }}>Riverside path</Text>
    <Text style={{ position: 'absolute', bottom: 15, right: 16, color: '#C6D5B7', fontSize: 10 }}>Woodland trail</Text>
    {markers.map(marker => <Pressable key={marker.id} accessibilityRole="button" accessibilityLabel={`${marker.name}, ${marker.stale ? 'last known preview position' : 'simulated position'}`} onPress={() => onSelect(marker.id)} style={{ position: 'absolute', left: `${Math.min(85, Math.max(10, marker.x))}%`, top: `${Math.min(80, Math.max(18, marker.y))}%`, alignItems: 'center', transform: [{ translateX: -22 }, { translateY: -22 }], minWidth: 44, minHeight: 48 }}>
      <View style={{ width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: marker.stale ? '#8E8573' : marker.self ? '#FF8D97' : '#E0A4B9', borderWidth: selected === marker.id ? 3 : 2, borderColor: selected === marker.id ? '#FFFFFF' : '#23362B' }}><Text style={{ color: '#10221A', fontWeight: '800', fontSize: 13 }}>{marker.name.slice(0, 1).toUpperCase()}</Text></View>
      <Text style={{ color: '#FFF', backgroundColor: '#13231BEE', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, fontSize: 10 }}>{marker.name}{marker.stale ? ' (last)' : ''}</Text>
    </Pressable>)}
  </View>;
}
