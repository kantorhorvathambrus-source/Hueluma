# Hueluma

A static prototype that finds your **beauty type**: a playful style archetype with an animal emblem (24 types). Women and men see a name from Greek, Roman, Norse, Celtic or Egyptian myth, plus one English legend (Herne) (e.g. **Artemis** / **Cernunnos** for the Deer type); "Prefer not to say" sees the neutral animal name.

1. **You & your colors.** The visitor chooses Woman / Man / Prefer not to say, an eye color and a hair color (black, brown, blonde, red or silver / gray), and optionally a hair texture (Straight / Wavy / Curly / Coily / Skip).
2. **Face & eyes (optional).** A face scan in the browser estimates the face shape and the eye profile (almond/round, corner tilt, spacing).
3. **Result.** The beauty type (emblem, name, tagline, summary), 25+ advantages, 150+ style tips in collapsible groups with counts, watch-outs, the measured face & eye profile, the color story, and a 9:16 share card.

Without a scan, the result shows the color profile, 60+ color / texture / everyday tips and an invitation to scan to unlock the type. Hair texture only changes the style tips; it never changes the type. Gender only changes names and tips.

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
| `data/types.js` | **The 24 beauty types and the matching rules** (weights, color attributes, each type's face/eye/color profile). |
| `data/colors.js` | Picker order and which eye–hair pairs are a contrast or harmony type. |
| `data/sources.js` | Every source URL, by key. |
| **English texts (one set per language)** | |
| `data/i18n/en.js` | All interface strings (buttons, headings, labels, messages). |
| `data/content/en/color-names.js` | Color names and phrases: the only color text the first screen needs. |
| `data/content/en/types-meta.js` | Type intro, group names, the name index (woman / man mythological names, neutral animal name, `animal`, tagline, sourced `myth` lines) and the feature advantage pools. |
| `data/content/en/types/<id>.js` | One file per type: summary, 25+ advantages, 15+ type tips. Loaded only for the matched type. |
| `data/content/en/face/<shape>.js` | One file per face shape: texts, 20+ hairstyle lines, glasses lines, beard lines. Loaded only for the measured shape. |
| `data/content/en/face/eyes.js` | Eye shape / tilt / spacing texts and eye style lines (makeup lines never show for Man). |
| `data/content/en/texture/<texture>.js` | 15+ care / styling / cut lines per hair texture. Loaded only for the chosen texture. |
| `data/content/en/color-tips.js` | Color and clothing tips by eye color, hair color, contrast and warmth. |
| `data/content/en/tips.js` | Everyday tips and watch-outs, each with conditions. |
| `data/content/en/colors.js` | Color facts per eye and hair color (silver / gray included), with source URLs. |
| `data/content/en/stories/<eye>.js` | Long texts for the 35 eye × hair combinations, plus the 3 card highlights (and "biggest specialties" for the 7 silver pairs). Loaded only for the chosen eye color. |
| **Logic** | |
| `js/beauty.js` | Type matching, advantage and tip selection, section building with near-duplicate removal. Pure functions, no DOM. |
| `js/loader.js` | Tiny lazy loader: loads content and logic files on demand, always with `?v=<assetVersion>`. |
| `js/emblems.js` | The 24 original line-art emblems (SVG paths, used in the page and on the card). |
| `js/face-config.js` | **All face/eye measurement thresholds** in one place. |
| `js/face-measure.js` | The measurement maths (ratios, head pose, classification). No DOM, no network. |
| `js/facescan.js` | Camera and photo handling around MediaPipe; downloads the library (with progress) only when a scan starts. |
| `js/art.js` | Draws the iris and hair-strand artwork on `<canvas>`. |
| `js/card.js` | Draws the 1080×1920 share card. |
| `js/app.js` | Routing, gender / texture choice, lazy loading, result rendering (collapsible groups with counts, "Read more" / "Show all"), download and Web Share. |
| `vendor/mediapipe/` | Self-hosted MediaPipe Face Landmarker (JS, wasm, model). See `NOTICE.md` there. |
| `fonts/` | Self-hosted Instrument Serif and Manrope (SIL OFL, licenses included). |
| `tartalom-kutatas.md` | Research file (Hungarian): the **only** source for color facts (incl. silver / gray hair). |
| `arc-kutatas.md` | Research file (Hungarian): the **only** source for face/eye facts and the measurement rules. |
| `mitologia-kutatas.md` | Research file (Hungarian): the 48 mythological names – who each figure is, the link to the animal or mood, sources with reliability tags, and the replacements with reasons. |
| `stilus-kutatas.md` | Research file (Hungarian): sources and rules for style content: glasses by face shape, hair texture care, beard care, eye makeup; hairstyle, beard-by-shape and color-analysis lines are marked `[stílus-tipp]` (advice, no source link). |
| `tools/` | Developer scripts, **not loaded by the site** (see "Checking the content"). |
| `docs/type-map.md` | Plain table of what the 24 types and the matcher really do (generated by `tools/gen-type-map.js`). |
| `_headers` | Netlify response headers: Content-Security-Policy, camera permission, caching. |

## Beauty types

- **Matching** (`data/types.js`, `js/beauty.js`): every type gets a score = face shape × 5 + eye shape × 3 + tilt × 1.2 + spacing × 1 + colors × 0.7 (colors are a small factor, so every type wins at its own face and eye target). Face similarity comes from the face classifier's distances to all six shapes; the eye parts are smooth versions of the thresholds in `js/face-config.js`. The highest score wins, so every valid scan gets exactly one type. A scan with missing or invalid numbers gets no type: the page says "We couldn’t measure clearly. Try again with more light and a straight head." If the runner-up is close (`runnerUpMargin`) or the face shape is borderline, the page names the runner-up in one line.
- **Names:** `names: { f, m, n }` in `types-meta.js`. Woman / Man: a mythological figure (research in `mitologia-kutatas.md`); Prefer not to say: the neutral animal name. The result shows the name large, "The Deer type" under it (woman / man), and one sourced myth line behind "About the name". The page only says the type is **named after** the figure – never that the visitor looks like, is like or shares traits with them. The scoring does not use names at all.
- **`{name}` in type texts** becomes the type's animal ("Deer") for woman / man and the neutral name for Prefer not to say, so texts describe the type, not the god.
- **Advantages:** each line has a group (`look`, `style`, `glasses`, `hair`, `photos`, `colors`) and a kind that is never mixed:
  - `fact` – only from the two research files, always with `src` → Source pill.
  - `style` – stylist / optician / makeup knowledge → "Style tip" marker.
  - `play` – playful archetype line, never phrased as a measured fact, never "people see you as…".
  A line that describes a feature (e.g. "lifted eyes") carries a `when` condition, so it only shows when the scan measured that feature.
- **Tips:** every source file is a reusable block of lines `[category, text, when?, src?]`. `build()` in `js/beauty.js` picks the lines whose `when` conditions fit the person (face, eyeShape, tilt, spacing, eyeColor, hairColor, eyeTone, hairTone, contrast, warmth, gender), sorts them into groups (type tips, hairstyles, glasses, eyes & brows, colors & clothing, hair texture, beard, makeup, everyday), and drops near-duplicates inside one profile. Style lines are worded as advice ("often recommended", "tends to suit"), never as promises. Watch-outs are honest style trade-offs with a better alternative, never about a flaw.
- **Result layout:** a short summary first, every long list behind a collapsible group with a heading and an item count. Nothing is scored, ranked or compared with other people.
- **Gender and hair texture:** kept in memory only (never in the URL or storage). Makeup tips only for Woman / Prefer not to say (always marked optional); beard & grooming only for Man, and as a collapsed optional group for Prefer not to say. Both can be changed on the result page ("Change gender or hair texture"). Glasses tips by face shape are shown to everyone.

## Gendered wording

Any text in the content files can be a plain string (the same for everyone) or an object with three variants:

```js
{ f: 'Woman wording', m: 'Man wording', n: 'Prefer not to say wording' }
```

A missing key hides that item for that gender. `resolveG()` in `js/beauty.js` picks the right variant before a page is drawn. Rules: Woman – makeup tips allowed, no beard text; Man – beard tips, never makeup; Prefer not to say – neutral "you" wording, with makeup and beard only in their own collapsed optional groups. `node tools/check-profiles.js` fails if a profile breaks these rules (section 7, "gender check").

## Checking the content

Developer scripts in `tools/` (plain Node, nothing to install, never loaded by the website):

```bash
node tools/check-profiles.js           # every type + profile combination: item counts (min / avg / max), minimums, hard-rule scans, near-duplicates, gender check
node tools/check-profiles.js --quick   # same, without the slow near-duplicate scan
node tools/simulate-types.js           # win statistics of the 24 types over every face / eye / color combination
node tools/gen-type-map.js             # rewrites docs/type-map.md from the real code
node tools/check-version.js            # index.html ?v= tags match assetVersion in js/config.js
```

## Editing content

- Color facts come only from `tartalom-kutatas.md`; face and eye facts only from `arc-kutatas.md`. Follow each file's rules and its "Kerülendő" (Avoid) list. The long combination texts live in `data/content/en/stories/` (the research file still names the old `data/combos/` folder). Style content follows `stilus-kutatas.md`: sourced lines carry `src`, everything else is `[stílus-tipp]` advice wording.
- In long texts, every factual sentence is written as `[[sentence|sourceKey]]` and renders with an inline Source pill.
- Facts without a source are **never shown**. Only style tips and playful lines may stand without one.
- `enabled: false` hides an item. Rarity is only rendered for traits with `rare: true`.
- Research findings about perceived attractiveness or looking younger (limbal ring, visible iris, facial contrast) are stated neutrally on the page: what the feature is and how it reads in light and color.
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

- **Library:** MediaPipe Face Landmarker (478 landmarks incl. iris), running fully in the browser from `/vendor`. It is downloaded only when the visitor presses "Start camera" / "Upload a photo" (about 8 MB, shown with a progress bar; the wasm ships as `.wasm.gz` and is unpacked in the browser). The vendored bundle is patched so its built-in usage logger sends nothing (see `vendor/mediapipe/NOTICE.md`).
- **Camera:** starts only after the button press (640×480, detection throttled to about 15 per second, GPU first, CPU as fallback). A frame is used only when the head is straight, the face is neutral, the eyes are open and the light is even. The result is the median of 24 good frames (config: 15–30).
- **Photo upload:** processed locally. A single photo is one frame, so its result is labeled "less reliable" and close calls become borderline sooner.
- **Results:** the closest and second-closest face shape are always computed, and borderline cases are shown as borderline. Hooded and monolid lids are only described, because a camera image can't tell them reliably.
- **Thresholds:** in `js/face-config.js`. They are a first calibration on a few test images and should be refined with real-world use.

## Speed

- **First screen** loads only: `index.html`, `css/styles.css`, `js/config.js`, `js/loader.js`, `data/colors.js`, `data/i18n/en.js`, `data/content/en/color-names.js`, `js/art.js`, `js/app.js` and the fonts. Everything else is requested when needed, through `js/loader.js`:
  - result page: sources, rules, matcher, emblems, color content, the tip library, the chosen eye color's stories, the chosen texture; after a scan only the matched type's file and the measured face shape's file;
  - face scan: the measurement scripts on the first press, then MediaPipe (with progress);
  - share card: `js/card.js` after the profile is on screen.
- **Caching:** `_headers` gives `/js`, `/css`, `/data`, `/vendor` and `/fonts` a one-year `immutable` cache. This is safe because every request carries `?v=<assetVersion>`: change `assetVersion` in `js/config.js` **and** the `?v=` values in `index.html` (check with `node tools/check-version.js`) whenever a file in those folders changes.
- **Layout:** the picker reserves its height, fonts use `font-display: swap`, the three fonts of the first view are preloaded, swatch artwork is drawn after the first paint.

## URLs

The colors live in the URL, so results are shareable and the back button works:

```
/?eye=green&hair=red              result (color profile; the type appears after a scan)
/?eye=green&hair=red&step=scan    optional scan step
```

`eye`: brown, darkbrown, blue, green, hazel, gray, amber · `hair`: black, brown, blonde, red, silver

The gender choice, the hair texture and the face scan result are **never** put in the URL: they stay in memory and disappear when the page is closed or reloaded. A shared link therefore opens the color profile with neutral names.

## Privacy

No cookies, no localStorage, no analytics, no third-party requests: fonts and the face-scan files are self-hosted, and the Content-Security-Policy in `_headers` only allows connections to this site. Camera images and photos are processed on the device and never uploaded; the share card is generated in the browser.
