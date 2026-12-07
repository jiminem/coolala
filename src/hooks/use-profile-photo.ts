import { useSyncExternalStore } from 'react';
import { readPhoto, savePhoto, subscribePhoto } from '@/services/profile-photo';
const serverPhoto = () => null;
export function useProfilePhoto() {
  return { photo: useSyncExternalStore(subscribePhoto, readPhoto, serverPhoto), savePhoto };
}
