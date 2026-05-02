# RankSip — Energy Drink Ranker

## Overview

A personal energy drink ranking website built with plain HTML, CSS, and JavaScript. No frameworks, no build step — just open `index.html` in a browser.

Rankings persist in `localStorage` so your list survives page refreshes.

---

## Feature Plan

### Tab 1 — Rank New Drink
- Scrollable grid of every drink (brand logo color as placeholder, real photo when available)
- Search bar filters by brand name or flavor in real time
- Tapping a drink opens a rating sheet:
  1. **Tier pick** — Didn't Like It / It Was Fine / Liked It (maps to score ranges 1–4.9, 5–7.9, 8–10)
  2. **Pairwise comparisons** — binary-search through drinks already in that tier; each question shows two cans side by side and asks "which do you prefer?" (Beli-style UX)
  3. **Result screen** — shows the computed score, tier badge, and global rank
- Already-ranked drinks show their score badge on the card; tapping lets you re-rank

### Tab 2 — View Rankings
- Full ranked list, best to worst
- Filter bar: **All** · **By Brand** · **By Flavor**
  - By Brand groups alphabetically by brand name
  - By Flavor groups into flavor families (Berry/Cherry, Citrus, Tropical/Mango, Watermelon, etc.)
- Tapping any entry re-opens the rating modal

---

## Ranking Algorithm

Uses **binary insertion** within a tier:

1. User selects tier → tier bounds the score range
2. New drink is compared pairwise against the middle of the existing tier list
3. User choice narrows the search window (like binary search)
4. After `ceil(log₂(n+1))` comparisons, insertion point is known
5. Score = linear interpolation across the tier range based on position

Example: 1 drink in "Loved It" → score 9.0. Add a second and rank it higher → scores become 10.0 and 8.0. Add a third in the middle → 10.0, 9.0, 8.0.

---

## File Structure

```
energy drink ranker/
├── index.html       # Markup and tab structure
├── styles.css       # All styling (dark theme, flexbox, media queries)
├── app.js           # Drinks database, ranking logic, DOM rendering
├── assets/          # Drink can photos (jpg/png/webp)
│   └── curuba.jpg   # Red Bull Curuba Elderflower (discontinued)
├── README.md        # This file
└── notes.md         # Development notes and decisions
```

### Adding Images

Drop photos into `assets/` using the filename listed in `app.js` for each drink. Until a photo exists, the card shows a colored gradient with the brand abbreviation as a fallback. Images are displayed in a fixed square with `object-fit: cover` so any aspect ratio fits cleanly.

---

## Design Guide

### Color Palette

| Token           | Value       | Usage                          |
|-----------------|-------------|--------------------------------|
| `--bg`          | `#0d0d0d`   | Page background                |
| `--surface`     | `#1a1a1a`   | Cards, modal                   |
| `--surface2`    | `#242424`   | Inputs, secondary buttons      |
| `--border`      | `#2a2a2a`   | Card and panel borders         |
| `--text`        | `#f0f0f0`   | Primary text                   |
| `--muted`       | `#888888`   | Labels, secondary text         |
| `--accent`      | `#00e676`   | Active states, scores, focus   |
| `--loved`       | `#ff6b35`   | Loved It tier accent           |
| `--liked`       | `#00e676`   | Liked It tier accent (= accent)|
| `--hated`       | `#ff4444`   | Hated It tier accent           |

Each drink also carries its own `color` (dark base) and `accent` (brand highlight) used for the gradient thumbnail background.

### Typography

System font stack: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`

| Role            | Size    | Weight |
|-----------------|---------|--------|
| Logo            | 1.35rem | 900    |
| Tab label       | 0.85rem | 600    |
| Drink name      | 0.76rem | 600    |
| Brand label     | 0.60rem | 400    |
| Score (ranking) | 1.25rem | 900    |

### Layout

- Max content width: **960px**, centered with `margin: auto`
- Drink grid: CSS Grid with `auto-fill, minmax(145px, 1fr)` — collapses to ~2 columns on small phones
- Modal: bottom sheet on mobile (`align-items: flex-end`), centered card on ≥540px
- Breakpoint: `max-width: 400px` tightens grid column min to 120px

### Motion

- Card hover: `translateY(-2px)`, `0.15s`
- Card tap: `scale(0.97)`, `0.15s`
- Modal entrance: `translateY(24px) scale(0.97)` → reset, `0.28s cubic-bezier(0.34,1.56,0.64,1)` (slight spring)
- Backdrop fade: `opacity 0.2s`
- Progress dots: `background 0.2s`

### Component Inventory

- **Drink Card** — thumbnail (square, gradient fallback) + brand + name + optional score badge
- **Tier Button** — colored label + emoji + score range sub-label
- **Comparison Card** — large square thumbnail + brand + name, full tap target
- **Progress Dots** — one dot per max comparison step, fills green as steps complete
- **Result Ring** — circular border in tier color, score inside, tier label + global rank below
- **Rank Row** — medal/number + thumbnail + brand/name/tier pill + score
- **Group Label** — all-caps section divider for brand/flavor groupings

---

## Browser Support

Works in any modern browser that supports CSS custom properties, `aspect-ratio`, and `localStorage`. No polyfills needed.
