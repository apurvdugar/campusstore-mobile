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

## Assignment 3 — Category Navigation

- Root `src/app/_layout.tsx` is a `Stack`; `(tabs)/_layout.tsx` keeps the native Home/Explore tabs.
- One dynamic route, `src/app/category/[id].tsx`, serves every category (no per-category files).
- Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })` inside the
  card's press callback (replacing the A2 alert).
- The category screen reads `id` with typed `useLocalSearchParams<{ id?: string }>()` and looks it
  up with `categories.find(item => item.id === id)`.
- Header title is set with `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`.
- A valid category shows its name, ID and a "Products coming next" placeholder.
- An invalid ID such as `/category/999` shows **Category not found** with a Go Back button.
- Explore offers shortcuts to a valid category and to `/category/999`.

## Assignment 4 — Product Data and Reusable Cards

- `src/data/products.ts` exports the `Product` type and 12 campus products. Every `categoryId`
  matches a real `Category.id` (Stationery 3, Snacks 3, Study Gear 2, Bottles 2, Hostel 2).
- `src/components/ProductCard.tsx` takes `product: Product` and `onAdd: (product: Product) => void`
  and shows the image (with fallback), name (max 2 lines), pack size, `₹` price and an **ADD** button.
- The category screen uses `products.filter(product => product.categoryId === id)` and renders the
  matching cards with `ScrollView` + `map` (`key={product.id}`).
- **ADD** shows a product-specific alert: `<name> (₹<price>) — Cart is coming soon!`.
  There is no cart state, counter or storage.
- Price is a `number` in the data; the `₹` symbol is added only in the UI.
- Unknown category IDs still show "Category not found".

```ts
export type Product = {
  id: string;
  categoryId: string; // refers to Category.id
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Assignment 5 — Complete Browsing Experience

- The category screen now renders `categoryProducts` with a **`FlatList`**:
  `data`, `renderItem={({ item }) => <ProductCard ... />}`, `keyExtractor={(item) => item.id}`,
  `numColumns={2}` and `columnWrapperStyle` for evenly spaced two-column rows.
- `ListHeaderComponent` shows the category title and item count.
- `ListEmptyComponent` explains that a **valid** category has zero products
  (Campus Merch, `/category/merch`, is intentionally empty).
- An **unknown** ID (`/category/999`) shows a different full-screen **404 / Category not found**
  view with a Back to Home button.
- ADD still only shows the product-specific "coming soon" alert — no cart.
- Explore shows catalog counts and shortcuts to a valid, an empty and an invalid category.

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)/_layout.tsx  — native tabs (no Stack header)
│   ├── index.tsx    Home
│   │   ├── header + location row + controlled search + "Searching for" preview
│   │   └── category grid ── tap ──► router.push('/category/[id]')
│   └── explore.tsx  Explore
│       └── stats + pickup desk + shortcuts ──► /category/stationery | merch | 999
└── category/[id].tsx  (pushed on the root Stack, Back returns to tabs)
    ├── categories.find(...) → undefined  → 404 "Category not found" view
    └── products.filter(...) → FlatList (2 columns)
        ├── items  → ProductCard grid, ADD → Alert
        └── []     → ListEmptyComponent "No products here yet"
```

## Folder Tree

```text
src/
  app/
    _layout.tsx        # Root Stack
    (tabs)/
      _layout.tsx      # Native tabs (Home, Explore)
      index.tsx        # CampusStore Home
      explore.tsx      # Explore (info + route shortcuts)
    category/
      [id].tsx         # Dynamic category screen (FlatList + empty/404 states)
  components/
    CategoryCard.tsx   # Reusable category card
    ProductCard.tsx    # Reusable product card with ADD
  data/
    categories.ts      # Category type + campus categories
    products.ts        # Product type + campus products
```

## TypeScript Models

```ts
// src/data/categories.ts
export type Category = { id: string; name: string; image: string };

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // must match a Category.id
  name: string;
  price: number;      // numeric; "₹" is added in the UI
  quantity: string;   // pack size, e.g. "Pack of 5"
  image: string;
};

// Component props
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps = { product: Product; onAdd: (product: Product) => void };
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
6. Tap each category card → the category screen opens with that category's title and ID.
7. Tap Back → returns to Home with the tabs still visible.
8. Explore → **Unknown Category (/category/999)** → "Category not found" without a crash.
9. Open **Stationery & Notes** → only its 3 products appear (no items from other categories).
10. Tap **ADD** on any product → the alert names that exact product and its price
    (on Android/iOS; `Alert.alert` has no effect in a web browser).
11. Category screens show two cards per row with the title and count above the list.
12. Explore → **Campus Merch (Empty State)** → "No products here yet" inside the normal layout.
13. Explore → **Unknown Category** → the separate 404 view; **Back to Home** returns to Home.
14. Re-check Home search, category grid, tabs and Back after the FlatList refactor.

## Screenshots

| Home | Explore | Category products |
| --- | --- | --- |
| ![Home](docs/screenshots/home.jpg) | ![Explore](docs/screenshots/explore.jpg) | ![Category products](docs/screenshots/category-products.jpg) |

| Valid empty category | Invalid category ID |
| --- | --- |
| ![Empty category](docs/screenshots/empty-category.jpg) | ![Invalid category](docs/screenshots/invalid-category.jpg) |

_Screenshots taken from the web build at a 375×812 phone viewport._

## Checks

```bash
npx tsc --noEmit
npx expo lint
```
