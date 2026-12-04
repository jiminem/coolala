import { Platform, Vibration } from 'react-native';
import type { VibrationFeedback } from './haptics-types';

export function previewPhoneVibration(): VibrationFeedback {
  try {
    Vibration.vibrate(Platform.OS === 'android' ? [0, 200, 150, 200] : [0, 150], false);
    return { status: 'requested', message: 'Phone vibration requested. Pulse duration depends on your device. No shirt signal is sent.' };
  } catch {
    return { status: 'unsupported', message: 'Phone vibration is unavailable on this device. Pattern preview: two short buzzes.' };
  }
}
