# Dev Notes

## Drinks Database

- 58 drinks across 13 brands as of initial build
- Red Bull Curuba Elderflower (id 17) is a discontinued flavor — image is `assets/curuba.jpg`
- Each drink entry has: `id`, `brand`, `name`, `color` (dark background base), `accent` (brand highlight), `img` (path relative to index.html)
- To add a new drink: append an entry to the `DRINKS` array in `app.js` with a unique `id`

## Ranking Storage

- Key: `ranksip_v1` in `localStorage`
- Format: `[{ drinkId: number, tier: string, positionInTier: number }]`
- `positionInTier: 0` = best within that tier
- Scores are not stored — they are computed on the fly from position + tier count
- This means scores shift automatically when new drinks are inserted (by design)

## Known Quirks

- Re-ranking a drink strips it and restarts the flow; positions of other drinks in the same tier are compacted before the new insertion
- Score range boundaries: Liked It = 8.0–10.0, It Was Fine = 5.0–7.9, Didn't Like It = 1.0–4.9. Single drink in a tier gets the midpoint.
- Binary search worst case: ceil(log₂(n+1)) comparisons. With 10 drinks in a tier that's 4 questions max.

## Image Notes

- All images go in `assets/`
- Displayed with `object-fit: cover` inside a square container — portrait cans and landscape shots both fill cleanly
- Fallback: 2-letter brand abbreviation centered on the gradient background
- `onerror` on each `<img>` hides it so the fallback shows through

## To Do / Ideas

- [ ] Export rankings as shareable image or JSON
- [ ] "Undo last ranking" button
- [ ] Swipe gesture support for comparisons on mobile
- [ ] Add user-defined custom drinks
- [ ] Dark/light theme toggle
