# Coolala

An offline React Native + Expo Router prototype for a smart shirt, written in TypeScript.

## Run

```sh
npm install
npm start
```

On Windows PowerShell, use `npm.cmd start` if script execution policy blocks npm.
Use Expo Go for the simulated prototype, or `npm run web` for the browser version.

## Included

- Dashboard with simulated shirt temperature, moisture, and battery status.
- Two-second sensor updates and a rolling history of up to 120 samples.
- One activity session with Start, Pause/Resume, Finish, and a saved summary. Paused time and readings are excluded.
- Demo device connect/disconnect controls.
- Hydration logging and configurable foreground reminder intervals.
- Animated hydration check-in chart: each drink button tap adds a timestamp, extends the cumulative line, and pulses the latest point. Reduced-motion preferences are respected. It counts check-ins rather than estimating water volume or hydration status; records reset on reload.
- Shared state across all four Expo Router tabs.
- Responsive full-screen web application with the assignment's shirt illustration.
- Coolala V-mark and white/red wordmark branding in `assets/brand/`, used for the header, app icon, favicon, splash, Android adaptive icon, and iOS icon layers. Web home-screen icons and manifest are in `public/`. Source geometry is in `assets/brand/mark.svg`; PNG variants can be rebuilt on Windows using `scripts/build-brand-assets.ps1` from the project root. The digital badge uses a flat black background for clarity at small sizes.
- White default appearance with a red accent, plus dark mode. Switch in any screen header or Profile > Settings > Appearance. Browser preference is saved locally; it does not reset the current activity.
- Temperature and sweat threshold alerts with configurable demo triggers.
- Timed sports activities and session summaries.
- Shirt vibration preview and cooling-zone/module-care information.
- Tap-to-test phone vibration in Device, with unsupported/blocked-browser feedback. This requests two 200 ms buzzes separated by 150 ms; browsers cannot confirm that hardware actually vibrated.
- Nana demo profile with local login/logout (no password or authentication service).
- Profile hub with editable name/bio, Progress/Activities/Gallery/More tabs, 12-week distance chart, sport filter, active-week streak, and monthly activity calendar based on saved sessions. The Share action copies only the generic app link; no local profile or locations are published.
- Profile photo picker in the avatar and Edit profile. JPG/PNG/WebP images up to 10 MB are resized locally to a 512 px square. Only the resulting photo is stored in this browser; nothing is uploaded or added to the public site. Remove photo returns to the initial avatar. Native app builds currently display the avatar; choosing a photo is available in the browser version.
- Fictional friend requests, acceptance, removal, and individually controlled mutual sharing.
- Simulated map movement, friend-view preview, last-known offline positions, and check-in previews.
- Light fictional route map with a red trail, moving marker, distance, and pace, all driven by the activity timer. Court and gym sports hide route metrics.
- Badminton, tennis, walking, cycling, hiking, and the original sports.

## Friends and profile demo

Open Profile, keep the name Nana, and select Log in. Open Friends, start demo sharing, then explicitly enable a friend who may see Nana. Select a friend and open Friend preview to see the reverse view. The demo controls act out each fictional friend's consent and online state. Add a fictional friend, simulate acceptance, and enable their sharing to add them to the map. Logout turns off Nana's sharing with everyone.

All names and map positions are fictional. No GPS API is called, no real location is collected, and no messages or emergency alerts are sent. Profiles and friend state are in memory and reset on reload. This is not secure authentication or a missing-person rescue service. A real version would need authenticated accounts, consent-enforced server permissions, and clearly marked stale positions; browser background location cannot be relied on.

## Activity flow

Choose a sport before starting. Running, walking, cycling, hiking, and outdoor sessions show the fictional route; badminton, tennis, football, futsal, and gym focus on duration and shirt readings. Start begins a single timer shared across screens. Pause freezes active time, route progress, and session sample collection. Finish saves active duration, optional simulated distance, average temperature/moisture, and sample count. Sensor history is expandable and contains only the current session's readings. Recent activities can be expanded to view summaries. The independent speed-controlled route player has been removed.

## Web deployment

Run `npm run build` to generate static pages in `dist/`. Vercel configuration is included: import this repository with the app directory as the project root. The build command is `npm run build` and the output directory is `dist`. No environment variables or backend server are required.

The product illustration is sourced from the user-supplied ENT600 assignment. Physical Bluetooth, shirt vibration, background notifications, and validated AI prediction are not implemented. The phone vibration test uses the browser Vibration API where supported and is triggered only by tapping its button. Automatic sensor alerts remain in-app notifications.

All readings are demonstration values. Shirt temperature does not represent core body temperature. Preferences and readings live in memory and reset on reload. Reminders appear on the dashboard while the app is open; no background notifications are scheduled.

## Hardware follow-up

Real Bluetooth is not implemented. Before adding it, confirm the ESP32 BLE service UUID, notification characteristic UUID, payload encoding, units, and sample frequency. Add react-native-ble-plx with Expo's SDK-compatible installer and configure permissions for the target mobile platforms. Native BLE requires a development build; Expo Go cannot load that module. Keep the simulated source available for development without hardware.

## Checks

```sh
npx tsc --noEmit
node scripts/check-activity.cjs
npx expo lint
npx expo export --platform web
```
