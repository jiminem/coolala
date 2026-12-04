import type { VibrationFeedback } from './haptics-types';

export function previewPhoneVibration(): VibrationFeedback {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return { status: 'unsupported', message: 'This browser does not support phone vibration. Pattern preview: buzz 200 ms, pause 150 ms, buzz 200 ms. Try a supported Android browser. No shirt signal is sent.' };
  }
  try {
    const accepted = navigator.vibrate([200, 150, 200]);
    return accepted
      ? { status: 'requested', message: 'Two short phone buzzes requested. If you do not feel them, check your phone vibration and Do Not Disturb settings. The browser cannot confirm physical vibration. No shirt signal is sent.' }
      : { status: 'blocked', message: 'The browser did not accept the vibration request. Tap again while this page is active, or check browser and phone settings. Pattern: two short buzzes.' };
  } catch {
    return { status: 'blocked', message: 'Phone vibration is blocked or unavailable in this browser. Pattern preview: two short buzzes with a pause.' };
  }
}
