# Hauly

**Move anything across town.**

Hauly is a mobile app concept for booking a bike, van, pickup or truck to carry goods. You post a load, name your price, pick from the drivers who answer, and follow the delivery on a map.

> **This is a prototype with sample data.** There is no backend, no accounts, no payments, no real map and no real drivers. Sign-in accepts anything and sends nothing. Every name, place, price and delivery is made up for the demo.

---

## What you can do

### Get started

- See a welcome screen with an animated truck driving through the city.
- Create an account or sign in. Both are mock forms: nothing is stored or sent.

### Book a delivery

- Choose a pickup and a drop-off from six sample places in Lagos, with search.
- Say what you are moving: the type of load, its size, a note, and how many helpers you need.
- Pick a vehicle. Vehicles too small for your load are switched off, with the reason.

### Name your price

- Set your own offer in steps of ₦500.
- See the usual range for the route and a hint: low, fair or high.

### Choose a driver

- Watch offers arrive one by one. Some drivers accept your price; some counter higher.
- Each offer has a 20-second countdown. Accept one or decline it.
- If every offer is declined or runs out, raise your offer and try again.

### Track it

- Follow the driver along a drawn route, through five status steps.
- Get a receipt when it is delivered, rate the driver and add a tip.

### Look back

- See past deliveries in Activity and open a receipt for each one.

---

## How it works

```mermaid
flowchart LR
  W[Welcome / Sign in] --> H[Home]
  H --> L[Load details] --> V[Vehicle] --> O[Your offer] --> F[Offers] --> T[Tracking] --> D[Delivered] --> H
  S[(Booking store)] --- H & L & V & O & F & T & D
  M[(Sample data)] --- H & V & F
  P[Pricing rules] --- V & O & F
```

1. **One store holds the booking.** Pickup, drop-off, load, vehicle, offer, driver and status live in a small Zustand store, so each screen reads and updates the same booking.
2. **Prices come from simple rules.** A sample distance between two places, a base price and a price per kilometre for each vehicle, and a charge per helper give a suggested range.
3. **Offers are timed, not fetched.** Four sample drivers answer on timers. Each one accepts your price or counters, based on how far your offer is from the fair price.
4. **Tracking runs itself.** The status moves forward every few seconds, and the vehicle marker travels along a drawn curve. There is no map service.

---

## Tech stack

| Area | What |
| --- | --- |
| App | [Expo](https://expo.dev) SDK 58, [React Native](https://reactnative.dev) 0.88, React 19, TypeScript |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction/) (stack and tabs) |
| State | [Zustand](https://zustand.docs.pmnd.rs) |
| Motion | [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) |
| Drawing | [react-native-svg](https://github.com/software-mansion/react-native-svg) (map, route, vehicles, countdown) |
| Icons | [lucide-react-native](https://lucide.dev) |
| Font | Inter Tight, via `@expo-google-fonts/inter-tight` |
| Tests | [Vitest](https://vitest.dev), for pricing and money formatting |

---

## Getting started

You need Node.js 20 or newer.

```bash
git clone https://github.com/Opitien/Hauly.git
cd Hauly
npm install
npm run web
```

There are no environment variables. The app needs no keys and no `.env` file.

| Command | What it does |
| --- | --- |
| `npm run web` | Runs the app in your browser |
| `npm start` | Starts Expo, to open on a phone with Expo Go or a simulator |
| `npm run android` / `npm run ios` | Starts Expo and opens that platform |
| `npm test` | Runs the unit tests |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run lint` | Runs Expo's linter |

---

## Project structure

```text
src/
  app/              # Screens (Expo Router)
    welcome.tsx     # Welcome, with the truck scene
    sign-in.tsx     # Mock sign in
    sign-up.tsx     # Mock sign up
    (tabs)/         # Home, Activity, Account
    book/           # Load, vehicle, offer, offers, tracking, delivered
  ui/               # Shared components: buttons, cards, the map, the truck scene
  store/            # The booking store
  data/             # Sample places, vehicles, drivers and past deliveries
  lib/              # Theme, money formatting, pricing rules and their tests
assets/             # App icons and splash images
```

---

## Deployment

- It runs as a web app with `npm run web`, and exports as a single-page site with `npx expo export --platform web`.
- It has not been built or submitted for the app stores.

## Status and limits

- A concept and prototype. The full booking flow works with sample data.
- The customer side only. There is no driver app.
- State resets when you reload: nothing is saved.
- Checked in the browser at phone size. Not yet tested on a physical phone.

## Security

- No data leaves the device. The app makes no network calls of its own; the font is bundled.
- No secrets, keys or accounts exist in this project.
