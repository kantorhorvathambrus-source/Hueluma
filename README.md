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
| `data/traits.js` | **All content claims**, in Hungarian and English, each with its source URLs. |
| `js/i18n.js` | Interface text (buttons, headings), English and Hungarian. |
| `js/art.js` | Draws the iris and hair-strand artwork on `<canvas>`. |
| `js/card.js` | Draws the 1080×1920 share card. |
| `js/app.js` | Routing, language switch, rendering, download and Web Share. |
| `fonts/` | Self-hosted Instrument Serif and Manrope (SIL OFL, licenses included). |
| `tartalom-kutatas.md` | The research file. It is the **only** content source. |
| `_headers` | Netlify response headers (security, font caching). |

## Editing content

- Every claim in `data/traits.js` must come from `tartalom-kutatas.md`. Follow the rules at the top of that file and its "Kerülendő" (Avoid) list.
- Each item has a `type` (`research`, `info`, `fun`, `report`, `rarity`, `tip`), a `text` with `hu` and `en`, and `sources` (URLs).
- Facts without a source are **never shown**. Only `tip` items may stand without a source.
- `enabled: false` hides an item. The brown-eye "dark, deep gaze" item is hidden this way until it has a source.
- Rarity is only rendered for traits with `rare: true`.
- The contrast/harmony type for each eye × hair pair is in `comboTypeMap`. `basis: 'mapped'` marks the pairs that weren't named in the research file and were agreed separately.

## URLs

The state lives in the URL, so results are shareable and the back button works:

```
/?eye=green&hair=red&lang=hu
```

`eye`: brown, blue, green, hazel, gray, amber · `hair`: black, brown, blonde, red · `lang`: en, hu

## Privacy

There are no cookies, no localStorage, no analytics and no third-party requests (the fonts are self-hosted). The share card is generated in the browser and never uploaded.
