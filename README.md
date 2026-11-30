# Hueluma

A static prototype that finds your **beauty type**: a playful style archetype named after an animal (20 types, each with a woman / man / neutral name).

1. **You & your colors.** The visitor chooses Woman / Man / Prefer not to say, plus their eye and hair color.
2. **Face & eyes (optional).** A face scan in the browser estimates the face shape and the eye profile (almond/round, corner tilt, spacing).
3. **Result.** The beauty type (emblem, name, tagline, summary), 20+ advantages, 30+ style tips with watch-outs, the measured face & eye profile, the color story, and a 9:16 share card.

Without a scan, the result shows the color profile, color-based tips and an invitation to scan to unlock the type.

Every fact links to its source. Plain HTML, CSS and vanilla JS. No framework, no build step, no backend, no tracking. English only, but translation-ready (see "Adding a language").

## Run it locally

Start a tiny local web server in this folder, then open http://localhost:8000:

```bash
python3 -m http.server 8000
```

The camera works on `localhost` and on HTTPS (Netlify), not on `file://` pages.

## Files

| Path | What it is |
|---|---|
| `index.html` | The single page: picker → scan step → result. Contains no visible text (except the `<noscript>` line). |
| `css/styles.css` | All styles. The design direction and tokens are described at the top. |
| `js/config.js` | **Site name** (`siteName`), public URL (`siteUrl`) and the text language (`language`). |
| **Language-neutral data** | |
| `data/types.js` | **The 20 beauty types and the matching rules** (weights, color attributes, each type's face/eye/color profile). |
| `data/colors.js` | Picker order and which eye–hair pairs are a contrast or harmony type. |
| `data/sources.js` | Every source URL, by key. |
| **English texts (one set per language)** | |
| `data/i18n/en.js` | All interface strings (buttons, headings, labels, messages). |
| `data/content/en/types.js` | Type names (f / m / n), taglines, summaries, advantages and the feature advantage pools. |
| `data/content/en/tips.js` | The tip library and watch-outs, each with conditions. |
| `data/content/en/colors.js` | Color facts per eye and hair color, with source URLs. |
| `data/content/en/stories/*.js` | Long texts for the 28 eye × hair combinations, plus the 3 card highlights. |
| `data/content/en/face.js` | Face shape and eye profile texts, each fact with its source. |
| **Logic** | |
| `js/beauty.js` | Type matching, advantage and tip selection. Pure functions, no DOM. |
| `js/emblems.js` | The 20 original line-art emblems (SVG paths, used in the page and on the card). |
| `js/face-config.js` | **All face/eye measurement thresholds** in one place. |
| `js/face-measure.js` | The measurement maths (ratios, head pose, classification). No DOM, no network. |
| `js/facescan.js` | Camera and photo handling around MediaPipe; loads the library only when a scan starts. |
| `js/art.js` | Draws the iris and hair-strand artwork on `<canvas>`. |
| `js/card.js` | Draws the 1080×1920 share card. |
| `js/app.js` | Routing, gender choice, result rendering, "Read more" / "Show all" toggles, download and Web Share. |
| `vendor/mediapipe/` | Self-hosted MediaPipe Face Landmarker (JS, wasm, model). See `NOTICE.md` there. |
| `fonts/` | Self-hosted Instrument Serif and Manrope (SIL OFL, licenses included). |
| `tartalom-kutatas.md` | Research file (Hungarian): the **only** source for color facts. |
| `arc-kutatas.md` | Research file (Hungarian): the **only** source for face/eye facts and the measurement rules. |
| `_headers` | Netlify response headers: Content-Security-Policy, camera permission, caching. |

## Beauty types

- **Matching** (`data/types.js`, `js/beauty.js`): every type gets a score = face shape × 5 + eye shape × 3 + tilt × 1.2 + spacing × 1 + colors × 1.2. Face similarity comes from the face classifier's distances to all six shapes; the eye parts are smooth versions of the thresholds in `js/face-config.js`. The highest score wins, so every scan gets exactly one type. If the runner-up is close (`runnerUpMargin`) or the face shape is borderline, the page names the runner-up in one line.
- **Names:** `names: { f, m, n }`. "Prefer not to say" gets the neutral name. `{name}` in a text is replaced with the name for the chosen gender.
- **Advantages:** each line has a group (`look`, `style`, `glasses`, `hair`, `photos`, `colors`) and a kind that is never mixed:
  - `fact` – only from the two research files, always with `src` → Source pill.
  - `style` – stylist / optician / makeup knowledge → "Style tip" marker.
  - `play` – playful archetype line, never phrased as a measured fact, never "people see you as…".
  A line that describes a feature (e.g. "lifted eyes") carries a `when` condition, so it only shows when the scan measured that feature.
- **Tips:** `data/content/en/tips.js`. Each tip has `when` conditions (face, eyeShape, tilt, spacing, eyeColor, hairColor, eyeTone, contrast, gender). The most specific matching tips are shown first. Watch-outs are honest style trade-offs with a better alternative, never about a flaw.
- **Gender:** kept in memory only (never in the URL or storage). Makeup tips only for Woman / Prefer not to say (always marked optional); grooming & beard only for Man / Prefer not to say. It can be changed on the result page.

## Editing content

- Color facts come only from `tartalom-kutatas.md`; face and eye facts only from `arc-kutatas.md`. Follow each file's rules and its "Kerülendő" (Avoid) list. The long combination texts now live in `data/content/en/stories/` (the research file still names the old `data/combos/` folder).
- In long texts, every factual sentence is written as `[[sentence|sourceKey]]` and renders with an inline Source pill.
- Facts without a source are **never shown**. Only style tips and playful lines may stand without one.
- `enabled: false` hides an item. Rarity is only rendered for traits with `rare: true`.
- Never: beauty, attractiveness or symmetry scores, ranking or comparison with other people or celebrities, "fixing" language, frequency of face shapes, personality, ethnicity or health claims, invented facts.

## Adding a language

All visible text lives in data files, never in the HTML or the JS logic. To add a language (e.g. `de`):

1. Copy `data/i18n/en.js` to `data/i18n/de.js` and translate the values (keep keys and `{placeholders}`).
2. Copy `data/content/en/` to `data/content/de/` and translate the strings (keep ids, keys, `src` keys and `[[…|key]]` markers).
3. Load those files and set `language` in `js/config.js`, or add a switcher that loads the chosen set. The `<noscript>` line in `index.html` mirrors the `noscript` string.

Language-neutral data (`data/types.js`, `data/colors.js`, `data/sources.js`) is shared by every language.

## Restoring Hungarian

The site used to be bilingual (Hungarian + English). The last full HU/EN version is commit `7cc875a`, marked with the git tag **`hungarian-version`**. In that version the Hungarian texts sit next to the English ones (`hu:` keys) in `data/traits.js`, `data/face.js`, `data/combos/*.js` and `js/i18n.js`.

To look at or bring back old files:

```bash
git fetch origin --tags                                         # get the tag
git show hungarian-version:js/i18n.js                           # view an old file
git checkout hungarian-version -- data/traits.js js/i18n.js     # restore files into the working tree
```

To turn them into a Hungarian language set, move the `hu` values into `data/i18n/hu.js` and `data/content/hu/` (see "Adding a language"). The whole old site can be opened with `git checkout hungarian-version` (then `git checkout main` to return).

## Face scan

- **Library:** MediaPipe Face Landmarker (478 landmarks incl. iris), running fully in the browser from `/vendor`. The vendored bundle is patched so its built-in usage logger sends nothing (see `vendor/mediapipe/NOTICE.md`).
- **Camera:** starts only after the button press. A frame is used only when the head is straight, the face is neutral, the eyes are open and the light is even. The result is the median of 24 good frames (config: 15–30).
- **Photo upload:** processed locally. A single photo is one frame, so its result is labeled "less reliable" and close calls become borderline sooner.
- **Results:** the closest and second-closest face shape are always computed, and borderline cases are shown as borderline. Hooded and monolid lids are only described, because a camera image can't tell them reliably.
- **Thresholds:** in `js/face-config.js`. They are a first calibration on a few test images and should be refined with real-world use.

## URLs

The colors live in the URL, so results are shareable and the back button works:

```
/?eye=green&hair=red              result (color profile; the type appears after a scan)
/?eye=green&hair=red&step=scan    optional scan step
```

`eye`: brown, darkbrown, blue, green, hazel, gray, amber · `hair`: black, brown, blonde, red

The gender choice and the face scan result are **never** put in the URL: they stay in memory and disappear when the page is closed or reloaded. A shared link therefore opens the color profile with neutral names.

## Privacy

No cookies, no localStorage, no analytics, no third-party requests: fonts and the face-scan files are self-hosted, and the Content-Security-Policy in `_headers` only allows connections to this site. Camera images and photos are processed on the device and never uploaded; the share card is generated in the browser.
