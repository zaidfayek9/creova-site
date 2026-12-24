# Créova site

Single-page site for **Créova** (@creova_0), handmade air-dry clay jewellery, dishes, lighters and charms. "art is for you".

Page order: intro animation (her own shapes growing out of the logo), hero with the mushroom piece and the brand name behind it, the shop split into her five categories, a plain feedback block, footer. No prices anywhere; every order goes through an Instagram DM to @creova_0.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # production build into dist/
npm run preview  # serve the build
```

## What is where

- `src/App.tsx` — all content: the 23 pieces with their English and Arabic names and photos, the five categories, the intro SVG animation, the hero, the shop, the feedback block, the footer.
- `src/style.css` — palette (green `#123a2b`, deep green `#0e2e22`, cream `#faf5ec`), the type scale, the intro animation, the responsive rules.
- `src/photos/` — the 28 product photos that make up the 23 pieces, straight from her Instagram.
- `src/fonts/` — self-hosted webfonts: Great Vibes (the script name), Baskervville (display), Trirong (body), Aref Ruqaa (Arabic). No external font or image requests, no analytics, no tracking.

## Notes

- The intro runs once per visit, about 3.4 seconds, and can be skipped.
- Arabic uses Aref Ruqaa with no letter-spacing, so the two scripts never collide.
- All copy is hers: the Arabic lines in the feedback block and the footer are her own words from her profile and captions.
