# Hueluma

A static prototype that builds a personal "beauty profile":

1. **Colors** – the visitor picks their eye and hair color and sees what is beautiful and special about each one and about the combination.
2. **Face & eyes (optional)** – a face scan in the browser estimates the face shape and the eye profile (almond/round, corner tilt, spacing).

Every fact links to its source. The profile can be saved or shared as a 9:16 story card.

Plain HTML, CSS and vanilla JS. No framework, no build step, no backend, no tracking.

## Run it locally

Start a tiny local web server in this folder, then open http://localhost:8000:

```bash
python3 -m http.server 8000
```

The camera works on `localhost` and on HTTPS (Netlify), not on `file://` pages. Double-clicking `index.html` works for the color part, but the custom fonts and the face scan need a server.

## Files

| Path | What it is |
|---|---|
| `index.html` | The single page: picker → scan step → profile. |
| `css/styles.css` | All styles. The design direction and tokens are described at the top. |
| `js/config.js` | **Site name** (`siteName`) and the public URL (`siteUrl`), each set in one place. |
| `data/traits.js` | Color claims per trait (HU + EN), each with its source URLs. |
| `data/combos/*.js` | Long texts for the 28 eye × hair combinations, plus the 3 card highlights and their sources. |
| `data/face.js` | Face shape and eye profile texts (HU + EN), each fact with its source. |
| `js/face-config.js` | **All face/eye measurement thresholds** in one place. |
| `js/face-measure.js` | The measurement maths (ratios, head pose, classification). No DOM, no network. |
| `js/facescan.js` | Camera and photo handling around MediaPipe; loads the library only when a scan starts. |
| `js/i18n.js` | Interface text (buttons, headings), English and Hungarian. |
| `js/art.js` | Draws the iris and hair-strand artwork on `<canvas>`. |
| `js/card.js` | Draws the 1080×1920 share card. |
| `js/app.js` | Routing, language switch, profile rendering, "Read more" toggles, download and Web Share. |
| `vendor/mediapipe/` | Self-hosted MediaPipe Face Landmarker (JS, wasm, model). See `NOTICE.md` there. |
| `fonts/` | Self-hosted Instrument Serif and Manrope (SIL OFL, licenses included). |
| `tartalom-kutatas.md` | Research file: the **only** source for color content. |
| `arc-kutatas.md` | Research file: the **only** source for face/eye content and the measurement rules. |
| `_headers` | Netlify response headers: Content-Security-Policy, camera permission, caching. |

## Editing content

- Color claims come only from `tartalom-kutatas.md`; face and eye claims only from `arc-kutatas.md`. Follow each file's rules and its "Kerülendő" (Avoid) list.
- In long texts, every factual sentence is written as `[[sentence|sourceKey]]` and renders with an inline Source pill. Everything outside `[[…]]` is description or a style tip.
- Facts without a source are **never shown**. Only style tips may stand without one.
- `enabled: false` hides an item. Hidden this way: the brown-eye "dark, deep gaze" item (switched on only for dark brown, where it has a source) and the red-hair "fading instead of salt-and-pepper" item (its source no longer loads).
- Rarity is only rendered for traits with `rare: true`. Card lines about rarity end with `*` ("worldwide, by estimates"). Gray shows no percentage on the card.
- Face/eye texts: no beauty, attractiveness or symmetry score, no ranking or comparison with others, no "fixing" language, no frequency of face shapes, no personality, ethnicity or health claims. Makeup tips are always optional.

## Face scan

- **Library:** MediaPipe Face Landmarker (478 landmarks incl. iris), running fully in the browser from `/vendor`. The vendored bundle is patched so its built-in usage logger sends nothing (see `vendor/mediapipe/NOTICE.md`).
- **Camera:** starts only after the button press. A frame is used only when the head is straight, the face is neutral, the eyes are open and the light is even. The result is the median of 24 good frames (config: 15–30).
- **Photo upload:** processed locally. A single photo is one frame, so its result is labeled "less reliable" and close calls become borderline sooner.
- **Results:** the closest and second-closest face shape are always computed, and borderline cases are shown as borderline. Eyes: almond vs round, outer-corner tilt (corrected for head roll), spacing. Hooded and monolid lids are only described, because a camera image can't tell them reliably.
- **Thresholds:** in `js/face-config.js`. They are a first calibration on a few test images and should be refined with real-world use.

## URLs

The colors live in the URL, so results are shareable and the back button works:

```
/?eye=green&hair=red&lang=hu          profile
/?eye=green&hair=red&step=scan        optional scan step
```

`eye`: brown, darkbrown, blue, green, hazel, gray, amber · `hair`: black, brown, blonde, red · `lang`: en, hu

The face scan result is **never** put in the URL: it stays in memory and disappears when the page is closed or reloaded.

## Privacy

No cookies, no localStorage, no analytics, no third-party requests: fonts and the face-scan files are self-hosted, and the Content-Security-Policy in `_headers` only allows connections to this site. Camera images and photos are processed on the device and never uploaded; the share card is generated in the browser.
