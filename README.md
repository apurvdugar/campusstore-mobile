# CampusStore Mobile

CampusStore is a campus-essentials browsing app built with Expo, React Native and Expo Router.
Students can browse stationery, snacks, study gear, bottles and hostel essentials before
collecting them from the Student Union Pickup Desk. It is a browsing interface only (no checkout).

## Assignment 1 — Static Home Shell

- `SafeAreaView` (top edge) so the header never sits under the status bar / notch.
- Header with the app name (`CAMPUSSTORE`), tagline (`Ready for your next class`) and a
  `NORTH QUAD` campus badge laid out in a row with `flexDirection: 'row'`.
- Campus location row (📍 Student Union & Hostel Block B).
- Search `TextInput` with an informative placeholder (uncontrolled for now).
- `ScrollView` containing the **Shop by Category** title, introductory text and a pickup desk
  info card.
- All styles live in `StyleSheet.create`; every string is inside a `<Text>`.

## Assignment 2 — Interactive Home + Data-Driven Categories

- Search is now a **controlled** `TextInput`: `searchQuery` lives in `useState` and is bound
  with `value` / `onChangeText`.
- A `✕` clear button appears only while the input is non-empty.
- When `searchQuery.trim()` is non-empty a `Searching for: ...` preview is shown (no filtering yet).
- `src/data/categories.ts` exports the `Category` type and 6 campus categories.
- `src/components/CategoryCard.tsx` is a reusable, accessible `Pressable` card that receives
  `category: Category` and an `onPress(category)` callback, and shows an image (with a text
  fallback if the image fails to load) plus the category name.
- Home renders `categories.map(...)` with `key={category.id}` into a 3-column `flexWrap` grid.
- Tapping a card shows an `Alert` with that category's name.

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

## Folder Tree

```text
src/
  app/
    _layout.tsx        # Root Stack
    (tabs)/
      _layout.tsx      # Native tabs (Home, Explore)
      index.tsx        # CampusStore Home
      explore.tsx      # Explore (static info)
  components/
    CategoryCard.tsx   # Reusable category card
  data/
    categories.ts      # Category type + campus categories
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
4. Type `pen` → `✕` appears and `Searching for: pen` is shown; categories are not filtered.
5. Tap `✕` → input clears and the preview disappears. Typing only spaces shows no preview.
6. Tap each category card → an alert names the tapped category.
