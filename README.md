# CampusStore Mobile

CampusStore is a campus-essentials browsing app built with Expo, React Native and Expo Router.
Students can browse stationery, snacks, study gear, bottles and hostel essentials before
collecting them from the Student Union Pickup Desk. It is a browsing interface only (no checkout).

## Current milestone: Assignment 1 — Static Home Shell

- `SafeAreaView` (top edge) so the header never sits under the status bar / notch.
- Header with the app name (`CAMPUSSTORE`), tagline (`Ready for your next class`) and a
  `NORTH QUAD` campus badge laid out in a row with `flexDirection: 'row'`.
- Campus location row (📍 Student Union & Hostel Block B).
- Search `TextInput` with an informative placeholder (uncontrolled for now).
- `ScrollView` containing the **Shop by Category** title, introductory text and a pickup desk
  info card.
- All styles live in `StyleSheet.create`; every string is inside a `<Text>`.

## Folder Tree

```text
src/
  app/
    _layout.tsx        # Root Stack
    (tabs)/
      _layout.tsx      # Native tabs (Home, Explore)
      index.tsx        # CampusStore Home (static)
      explore.tsx      # Explore (static info)
```

## Run Locally

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` (Android emulator) / `i` (iOS simulator).

## Test Scenarios

1. App opens on the Home tab without crashing.
2. Header, location row, search box and "Shop by Category" section are visible.
3. On a small phone the content stays readable and the ScrollView scrolls.
