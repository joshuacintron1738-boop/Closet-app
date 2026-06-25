# Closet App Prototype

A clickable React prototype of a 3D-closet / outfit-builder app — search for pieces, try them on an avatar, save outfits, manage a cart, and browse your closet.

## Setup

1. Install [Node.js](https://nodejs.org) if you don't already have it (this includes `npm`).
2. Open a terminal in this folder and run:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open the URL it prints (usually `http://localhost:5173`) in your browser.

The app live-reloads as you edit files in `src/`.

## Project structure

- `src/App.jsx` — the entire app (all screens: Avatar, Search, Closet, Cart, Settings)
- `src/main.jsx` — React entry point, mounts `App` into the page
- `src/index.css` — Tailwind setup + page background
- `tailwind.config.js` / `postcss.config.js` — styling setup
- `vite.config.js` — build tool config

## Building for production

```bash
npm run build
```

This outputs a static site into `dist/`, which you can deploy anywhere that serves static files (Vercel, Netlify, GitHub Pages, etc.) or open directly.

## Notes

- All data (closet items, search results, brands) is currently hardcoded mock data inside `App.jsx` — search for `CLOSET_ITEMS`, `SEARCHABLE_PRODUCTS`, and `SAVED_BRANDS` to edit or replace it with a real backend later.
- The avatar is a simple 2D SVG illustration, not a 3D model — it's a placeholder to validate the concept and flow.
- State (cart, closet, saved outfits) resets on page refresh since there's no backend or persistence yet.
