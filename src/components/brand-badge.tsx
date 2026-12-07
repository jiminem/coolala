import { Image, View } from 'react-native';

export function BrandBadge() {
  return <View style={{ backgroundColor: '#0B0B0D', borderRadius: 12, overflow: 'hidden' }}>
    <Image source={require('../../assets/brand/wordmark.png')} accessibilityLabel="Coolala logo" resizeMode="contain" style={{ width: 205, height: 48 }} />
  </View>;
}
