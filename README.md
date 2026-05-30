# Money Bands 👔

A simple, offline-first **closet tracker** mobile app. Catalog your wardrobe with
photos, browse it as a grid, and filter by category — all stored locally on your
device, no account or internet required.

Built with [Expo](https://expo.dev) (React Native + TypeScript).

## Features

- 📸 **Add items** with a photo (camera or library), name, category, color, and notes
- 🗂️ **Browse your closet** in a clean two-column photo grid
- 🔖 **Filter** by category — Tops, Bottoms, Dresses, Outerwear, Shoes, Accessories
- 🔍 **Item detail** view with edit and delete
- 💾 **Saved on-device** with AsyncStorage — your data stays private and works offline

## Running the app

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npm start
   ```

3. Open it on your phone:
   - Install **Expo Go** from the App Store / Play Store
   - Scan the QR code shown in the terminal (use the Camera app on iOS, or the
     Expo Go app on Android)

   …or run in a simulator with `npm run ios` / `npm run android`.

## Project structure

```
App.tsx                       # Main screen: header, filter bar, grid, FAB
src/
  types.ts                    # ClothingItem type + category list
  theme.ts                    # Colors, spacing, radii
  storage.ts                  # AsyncStorage load/save helpers
  components/
    CategoryChips.tsx         # Horizontal selectable filter pills
    ItemCard.tsx              # Single grid tile
    ItemFormModal.tsx         # Add / edit form with photo picker
    ItemDetailModal.tsx       # Full item view with edit & delete
```

## Ideas for later

- Outfits: combine saved items into looks
- Search by name/color
- Tags (season, occasion), wear count, "haven't worn in a while"
- Cloud sync / backup
