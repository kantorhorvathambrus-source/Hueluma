# Hueluma

A static prototype: visitors pick their eye color and hair color, and the site shows what is beautiful and special about each one and about the combination. Every fact links to its source. The result can be saved or shared as a 9:16 story card.

Plain HTML, CSS and vanilla JS. No framework, no build step, no backend, no tracking.

## Run it locally

Start a tiny local web server in this folder, then open http://localhost:8000:

```bash
python3 -m http.server 8000
```

(Double-clicking `index.html` also works, but browsers block the custom fonts on `file://` pages, so text falls back to system fonts there.)

## Files

| Path | What it is |
|---|---|
| `index.html` | The single page (picker + result views). |
| `css/styles.css` | All styles. The design direction and tokens are described at the top. |
| `js/config.js` | **Site name** (`siteName`) and the public URL (`siteUrl`), each set in one place. |
| `data/traits.js` | **All content claims** per trait, in Hungarian and English, each with its source URLs. |
| `data/combos/*.js` | The long text for each of the 28 eye × hair combinations (one file per eye color), plus the 3 share-card highlights. |
| `js/i18n.js` | Interface text (buttons, headings), English and Hungarian. |
| `js/art.js` | Draws the iris and hair-strand artwork on `<canvas>`. |
| `js/card.js` | Draws the 1080×1920 share card (combination name, type line, 3 highlights). |
| `js/app.js` | Routing, language switch, rendering, download and Web Share. |
| `fonts/` | Self-hosted Instrument Serif and Manrope (SIL OFL, licenses included). |
| `tartalom-kutatas.md` | The research file. It is the **only** content source. |
| `_headers` | Netlify response headers (security, font caching). |

## Editing content

- Every claim in `data/traits.js` must come from `tartalom-kutatas.md`. Follow the rules at the top of that file and its "Kerülendő" (Avoid) list.
- Each item has a `type` (`research`, `info`, `fun`, `report`, `rarity`, `tip`), a `text` with `hu` and `en`, and `sources` (URLs).
- Facts without a source are **never shown**. Only `tip` items may stand without a source.
- `enabled: false` hides an item. Hidden this way: the brown-eye "dark, deep gaze" item (switched on only for dark brown, where it has a source) and the red-hair "fading instead of salt-and-pepper" item (its source no longer loads).
- Rarity is only rendered for traits with `rare: true`.
- The contrast/harmony type for each eye × hair pair is in `comboTypeMap`. `basis: 'mapped'` marks the pairs that weren't named in the research file and were agreed separately. Dark brown follows the brown rules.

### Combination texts (`data/combos/`)

Each combination has four sections per language: `overall` (2–3 paragraphs), `special` (rarity first, only for rare traits), `howto` (style tips) and `fun` (1–2 fun facts), plus `card` (3 short highlight lines, max ~8 words each).

- Every factual sentence is written as `[[sentence|sourceKey]]` (keys are in `data/traits.js` → `S`). It renders with an inline Source link.
- Everything outside `[[…]]` must be description or a style tip – no numbers, studies, genetics, rarity or health statements.
- Card lines about rarity end with `*`, which adds the footnote "worldwide, by estimates". Gray shows no percentage on the card.

## URLs

The state lives in the URL, so results are shareable and the back button works:

```
/?eye=green&hair=red&lang=hu
```

`eye`: brown, darkbrown, blue, green, hazel, gray, amber · `hair`: black, brown, blonde, red · `lang`: en, hu

## Privacy

There are no cookies, no localStorage, no analytics and no third-party requests (the fonts are self-hosted). The share card is generated in the browser and never uploaded.
