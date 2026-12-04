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
- Activity chart, recent readings, pause/resume, and history clearing.
- Demo device connect/disconnect controls.
- Hydration logging and configurable foreground reminder intervals.
- Shared state across all four Expo Router tabs.
- Responsive full-screen web application with the assignment's shirt illustration.
- Temperature and sweat threshold alerts with configurable demo triggers.
- Timed sports activities and session summaries.
- Shirt vibration preview and cooling-zone/module-care information.

## Web deployment

Run `npm run build` to generate static pages in `dist/`. Vercel configuration is included: import this repository with the app directory as the project root. The build command is `npm run build` and the output directory is `dist`. No environment variables or backend server are required.

The product illustration is sourced from the user-supplied ENT600 assignment. Physical Bluetooth, shirt vibration, background notifications, and validated AI prediction are not implemented.

All readings are demonstration values. Shirt temperature does not represent core body temperature. Preferences and readings live in memory and reset on reload. Reminders appear on the dashboard while the app is open; no background notifications are scheduled.

## Hardware follow-up

Real Bluetooth is not implemented. Before adding it, confirm the ESP32 BLE service UUID, notification characteristic UUID, payload encoding, units, and sample frequency. Add react-native-ble-plx with Expo's SDK-compatible installer and configure permissions for the target mobile platforms. Native BLE requires a development build; Expo Go cannot load that module. Keep the simulated source available for development without hardware.

## Checks

```sh
npx tsc --noEmit
npx expo lint
npx expo export --platform web
```
