# Reel Engine

A reusable, themeable arcade reel-game platform.

The first theme is **Fruity Puppy: Kudoken Reels**. The second theme is **Kudoken Shinobi** (glowing blue tokens, ninjas, shinobi; Ipo is the wild card), selected with `?theme=shinobi`. Default remains Fruity Puppy.

## Current status

- Extracted engine (`src/engine/`) + first theme (`src/themes/fruity-puppy.js`) + second theme (`src/themes/kudoken-shinobi.js`, assets in `public/assets/kudoken-shinobi/`)
- 5 reels × 4 rows visual prototype
- Demo-only evaluator (not a verified ways implementation)
- Local demo credits and spins
- Image support ready on symbols (assets not yet wired)

## Run locally

```bash
npm install
npm run dev
```

## Architecture

- Engine is theme-agnostic.
- Themes are plain objects under `src/themes/`.
- Future Base / Kudoken wallet integration is documented in `docs/integration-boundary.md` and is **not** implemented.

## Important prototype boundary

This is a front-end demonstration only. It does **not** issue, transfer, or verify real Kudokens. Demo credits are local. Real rewards require server-authoritative outcomes and onchain distribution.

## Next practical steps

1. Wire the 12 approved symbol images into the Fruity Puppy theme.
2. Implement the documented spin-request boundary when a server exists.

## Asset fallback notes

- If a symbol has no `image` field, the emoji fallback renders.
- If a symbol has an `image` field but the file is missing or fails to load, the tile shows a broken image (emoji does not appear).  
  This is current behavior, not a blocker. A future improvement can add an `onError` handler on the `<img>` so a failed load also falls back to the emoji.

## Releases

- **v0.1.0-fruity-puppy** — First verified Fruity Puppy theme. Engine extracted, 12 approved assets wired, production build and visual verification passed.
- **Kudoken Shinobi theme** — Second theme added inside the engine workflow: shinobi symbols, dojo background, Shinobi host, Ipo wild card (repo-approved Ipo art). Open with `?theme=shinobi`; demo credits only, no real Kudokens.
- **Fruity Puppy gap-fill win videos** — 8-second win videos for the two Fruity Puppy results that had none: the free jar (`jar-win.mp4`, mapped at `VIDEOS.jar`) and the Kudoken token (`kdu-win.mp4`, mapped at `VIDEOS.symbols.kdu`), in `public/assets/videos/`, mapped in `src/themes/fruity-puppy-videos.js`. Every Fruity Puppy winner now has a video.
- **Kudoken Shinobi win videos** — 8-second win video for every shinobi winner (Ipo wild card, Kudoken jackpot, Gold Mask, White Hood, Katana, Shuriken, Kunai, Red Mask), Blue Flame free spins, and a no-win "make your own luck" clip, in `public/assets/videos/shinobi-*.mp4`, mapped in `src/themes/kudoken-shinobi-videos.js`. Video selection in the engine is theme-driven (`theme.videos` config); Fruity Puppy defaults unchanged.


## Reel animation (locked)

The spin animation is working. Do not change these values without testing.

**How it works:**
- Each reel builds a strip of 36 lead symbols + 4 final symbols.
- CSS animation `reelLand` translates the strip up by **2592px** (36 tiles × 72px).
- The reel column is clipped to **280px** height with `overflow: hidden`, showing only 4 rows.
- Tiles are **66px** tall with a **6px** gap (72px pitch).

**Key CSS** (`src/style.css`):
```css
.reel-column {
  height: 280px;
  overflow: hidden;
}
.reel-strip .symbol-tile {
  height: 66px;
  flex: 0 0 66px;
}
.reel-strip.landing {
  animation: reelLand 3s linear forwards;
}
@keyframes reelLand {
  from { transform: translateY(0); }
  to { transform: translateY(-2592px); }
}
```

**If the reels break:**
- Cells go blank → animation distance is wrong. Keep it at -2592px.
- Cells don't move → animation is disabled. Re-enable `reelLand`.
- Too many rows show → reel-column height or overflow is missing.
- Cells are wide → tile height must stay 66px with aspect-ratio 1/1.

Do not change the lead count (36), tile height (66px), or translation (-2592px) without recalculating and testing.
