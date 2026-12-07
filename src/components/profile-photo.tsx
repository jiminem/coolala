import { Image, Text, View } from 'react-native';
import { useAppTheme } from '@/stores/appearance-store';
import { useProfile } from '@/stores/profile-store';
import { useProfilePhoto } from '@/hooks/use-profile-photo';
export function ProfilePhoto({ size = 84, controls = false }: { size?: number; controls?: boolean }) {
  const { colors } = useAppTheme();
  const { name } = useProfile();
  const { photo } = useProfilePhoto();
  return <View style={{ alignItems: 'center', gap: 8 }}><View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.pill, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>{photo ? <Image source={{ uri: photo }} style={{ width: size, height: size }} /> : <Text style={{ fontSize: 36, color: colors.accentText }}>{name.slice(0, 1).toUpperCase()}</Text>}</View>{controls && <Text style={{ color: colors.muted, fontSize: 12 }}>Choose your photo in the Coolala web app.</Text>}</View>;
}
