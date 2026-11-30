# Beauty type map

What `data/types.js` and `js/beauty.js` actually do, written down. Generated from the code at commit `7330d52`; nothing here changes the app.

## How a type wins

`match()` in `js/beauty.js` gives **every** one of the 20 types a score and picks the highest. There are no if/then rules: a type can win even when some of its features don't match, as long as its total is the highest.

| Part | Weight | How the similarity (0…1) is computed |
|---|---|---|
| Face shape | 5 | For each of the type's `faces`: exp(−((d − d_min) / 0.9)²), where d is the face classifier's distance to that shape and d_min the distance to the closest shape. The best of the listed faces counts. |
| Eye shape | 3 | round = sigmoid(shapeScore / 0.4), almond = 1 − round. shapeScore comes from `classifyEyes` (≥ 0 means round). |
| Tilt | 1.2 | up = sigmoid((tilt − 6.5°) / 1.5), down = sigmoid((0° − tilt) / 1.5), straight = 1 − up − down (clamped to 0…1). |
| Spacing | 1.0 | wide = sigmoid((spacing − 1.32) / 0.04), close = sigmoid((1.08 − spacing) / 0.04), average = 1 − wide − close (clamped). Spacing is the inner-corner gap in eye widths. |
| Colors | 1.2 | Weighted average over the color keys the type lists (weights: eyeTone 0.35, hairTone 0.3, warmth 0.2, contrast 0.15). eyeTone: same 1, one step apart (dark–medium, medium–light) 0.45, two steps 0. hairTone: same 1, different but neither is dark 0.35, otherwise 0. warmth / contrast: same 1, different 0, person has none 0.5. |

The highest possible score is 11.4. The thresholds 6.5°, 0°, 1.32 and 1.08 come from `js/face-config.js`. Gender is not part of the score: it only picks which of the three names is shown.

## Color attributes

From `colorAttrs` in `data/types.js` and `comboTypeMap` in `data/colors.js`. Warmth = eye warmth + hair warmth: above 0 is warm, below 0 is cool, exactly 0 is none.

| Eye color | eyeTone | Eye warmth |
|---|---|---|
| Brown | dark | 1 |
| Dark brown (“black”) | dark | 1 |
| Blue | light | -1 |
| Green | light | 0 |
| Hazel | medium | 1 |
| Gray | light | -1 |
| Amber | medium | 1 |

| Hair color | hairTone | Hair warmth |
|---|---|---|
| Black | dark | -1 |
| Brown | dark | 1 |
| Blonde | light | 1 |
| Red | red | 1 |

| Eye \ hair | Black | Brown | Blonde | Red |
|---|---|---|---|---|
| Brown | no warmth, harmony | warm, harmony | warm, contrast | warm, harmony |
| Dark brown (“black”) | no warmth, harmony | warm, harmony | warm, contrast | warm, harmony |
| Blue | cool, contrast | no warmth, contrast | no warmth, harmony | no warmth, no contrast type |
| Green | cool, contrast | warm, contrast | warm, harmony | warm, no contrast type |
| Hazel | no warmth, contrast | warm, harmony | warm, harmony | warm, harmony |
| Gray | cool, contrast | no warmth, contrast | no warmth, harmony | no warmth, no contrast type |
| Amber | no warmth, contrast | warm, harmony | warm, harmony | warm, harmony |

## The 20 types

"Target profile" is the `match` entry in `data/types.js`. "Wins at its target?" comes from running the real matcher with the type's own face shape, eye shape, tilt and spacing (representative values, see "How the check was run" below) against all 28 eye–hair color pairs.

| # | id | Woman / Man / Neutral | Face shapes | Eye shape | Tilt | Spacing | Colors it prefers | Wins at its target? |
|---|---|---|---|---|---|---|---|---|
| 1 | deer | Doe / Stag / Deer | heart, diamond | round | down | wide | eyeTone dark, hairTone dark, contrast harmony | heart: yes, all 28 pairs; diamond: yes, all 28 pairs |
| 2 | lion | Lioness / Lion / Leo | square | almond | straight | average | eyeTone medium, hairTone light, warmth warm | square: yes, all 28 pairs |
| 3 | tiger | Tigress / Tiger / Bengal | square | almond | up | average | eyeTone medium, hairTone red, warmth warm | square: yes, all 28 pairs |
| 4 | panther | Panther / Jaguar / Puma | square, long | almond | down | close | eyeTone dark, hairTone dark, contrast harmony | square: yes, all 28 pairs; long: yes, all 28 pairs |
| 5 | snowleopard | Snow Leopard / Leopard / Clouded Leopard | diamond | almond | up | average | eyeTone light, warmth cool | diamond: yes, all 28 pairs |
| 6 | lynx | Lynx / Bobcat / Wildcat | heart | almond | up | wide | eyeTone light, warmth warm | heart: yes, all 28 pairs |
| 7 | ocelot | Ocelot / Caracal / Serval | diamond | almond | straight | wide | eyeTone medium, hairTone red, warmth warm | diamond: yes, all 28 pairs |
| 8 | gazelle | Gazelle / Antelope / Impala | oval | almond | straight | wide | eyeTone dark, hairTone dark, warmth warm | oval: yes, all 28 pairs |
| 9 | swan | Swan Princess / Swan Prince / Swan | oval | almond | up | average | eyeTone light, warmth cool | oval: yes, all 28 pairs |
| 10 | heron | Egret / Crane / Heron | long | almond | straight | close | eyeTone light, warmth cool | long: 20/28, otherwise Puma with Brown + Black, Brown + Brown, Dark brown (“black”) + Black, Dark brown (“black”) + Brown; Sea Eagle with Brown + Blonde, Dark brown (“black”) + Blonde, Hazel + Blonde, Amber + Blonde |
| 11 | falcon | Falcon / Peregrine / Kestrel | diamond | almond | up | close | hairTone dark, contrast contrast | diamond: 23/28, otherwise Clouded Leopard with Blue + Blonde, Blue + Red, Green + Blonde, Gray + Blonde, Gray + Red |
| 12 | eagle | Golden Eagle / Eagle / Sea Eagle | long | almond | straight | average | eyeTone medium, hairTone light, warmth warm | long: 25/28, otherwise Heron with Blue + Black, Green + Black, Gray + Black |
| 13 | owl | Snowy Owl / Eagle Owl / Owl | round, square | round | straight | wide | eyeTone medium | round: yes, all 28 pairs; square: yes, all 28 pairs |
| 14 | songbird | Nightingale / Lark / Songbird | heart | round | straight | average | hairTone light, contrast harmony | heart: yes, all 28 pairs |
| 15 | hummingbird | Hummingbird / Kingfisher / Sunbird | round | round | up | close | eyeTone light, contrast contrast | round: yes, all 28 pairs |
| 16 | butterfly | Butterfly / Dragonfly / Firefly | round | almond | up | average | eyeTone light, hairTone light | round: yes, all 28 pairs |
| 17 | dolphin | Dolphin / Orca / Narwhal | oval | round | straight | wide | eyeTone light, hairTone dark, contrast contrast | oval: yes, all 28 pairs |
| 18 | reddeer | Hind / Hart / Red Deer | long | almond | down | average | eyeTone dark, hairTone dark, warmth warm | long: yes, all 28 pairs |
| 19 | flamingo | Flamingo / Scarlet Ibis / Ibis | long | round | up | average | hairTone red, warmth warm | long: yes, all 28 pairs |
| 20 | finch | Goldfinch / Oriole / Finch | round | almond | down | close | eyeTone medium, hairTone light, warmth warm | round: yes, all 28 pairs |

## Every face / eye combination

The winner for each of the 6 × 2 × 3 × 3 = 108 categorical combinations, over all 28 color pairs. When the colors change the winner, the most frequent winner is listed first with "otherwise", and the other winners name their color pairs. "Runner-up line" counts the color pairs (out of 28) where the page would show "Close runner-up: …".

| Face | Eye shape | Tilt | Spacing | Winner (neutral name) | Runner-up line |
|---|---|---|---|---|---|
| oval | almond | up | close | Swan otherwise; Impala with Brown + Brown, Dark brown (“black”) + Brown | 8/28 |
| oval | almond | up | average | Swan | 0/28 |
| oval | almond | up | wide | Swan otherwise; Impala with Brown + Black, Brown + Brown, Brown + Blonde, Brown + Red, Dark brown (“black”) + Black, Dark brown (“black”) + Brown, Dark brown (“black”) + Blonde, Dark brown (“black”) + Red, Hazel + Brown, Amber + Brown | 9/28 |
| oval | almond | straight | close | Impala otherwise; Swan with Blue + Black, Blue + Blonde, Blue + Red, Green + Black, Gray + Black, Gray + Blonde, Gray + Red | 11/28 |
| oval | almond | straight | average | Impala otherwise; Swan with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Green + Red, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 7/28 |
| oval | almond | straight | wide | Impala | 0/28 |
| oval | almond | down | close | Impala otherwise; Swan with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Green + Red, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 7/28 |
| oval | almond | down | average | Swan otherwise; Impala with Brown + Black, Brown + Brown, Brown + Blonde, Brown + Red, Dark brown (“black”) + Black, Dark brown (“black”) + Brown, Dark brown (“black”) + Blonde, Dark brown (“black”) + Red | 8/28 |
| oval | almond | down | wide | Impala | 9/28 |
| oval | round | up | close | Narwhal | 0/28 |
| oval | round | up | average | Narwhal | 4/28 |
| oval | round | up | wide | Narwhal | 0/28 |
| oval | round | straight | close | Narwhal | 0/28 |
| oval | round | straight | average | Narwhal | 0/28 |
| oval | round | straight | wide | Narwhal | 0/28 |
| oval | round | down | close | Narwhal | 0/28 |
| oval | round | down | average | Narwhal | 0/28 |
| oval | round | down | wide | Narwhal | 0/28 |
| round | almond | up | close | Finch otherwise; Firefly with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Green + Red, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 16/28 |
| round | almond | up | average | Firefly | 0/28 |
| round | almond | up | wide | Firefly | 0/28 |
| round | almond | straight | close | Finch | 5/28 |
| round | almond | straight | average | Firefly | 6/28 |
| round | almond | straight | wide | Finch otherwise; Firefly with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Green + Red, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 19/28 |
| round | almond | down | close | Finch | 0/28 |
| round | almond | down | average | Finch otherwise; Firefly with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Blonde, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 12/28 |
| round | almond | down | wide | Finch | 0/28 |
| round | round | up | close | Sunbird | 0/28 |
| round | round | up | average | Sunbird | 6/28 |
| round | round | up | wide | Owl otherwise; Sunbird with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Green + Red, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 4/28 |
| round | round | straight | close | Owl otherwise; Sunbird with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Green + Red, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 5/28 |
| round | round | straight | average | Owl | 9/28 |
| round | round | straight | wide | Owl | 0/28 |
| round | round | down | close | Sunbird otherwise; Owl with Hazel + Brown, Hazel + Blonde, Hazel + Red, Amber + Brown, Amber + Blonde, Amber + Red | 14/28 |
| round | round | down | average | Owl otherwise; Sunbird with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Green + Red, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 8/28 |
| round | round | down | wide | Owl | 6/28 |
| square | almond | up | close | Bengal otherwise; Puma with Brown + Black, Brown + Brown, Dark brown (“black”) + Black, Dark brown (“black”) + Brown | 12/28 |
| square | almond | up | average | Bengal | 0/28 |
| square | almond | up | wide | Bengal | 2/28 |
| square | almond | straight | close | Leo otherwise; Puma with Brown + Black, Brown + Brown, Brown + Red, Dark brown (“black”) + Black, Dark brown (“black”) + Brown, Dark brown (“black”) + Red, Blue + Black, Blue + Brown, Green + Black, Hazel + Brown, Gray + Black, Gray + Brown, Amber + Brown | 12/28 |
| square | almond | straight | average | Leo | 0/28 |
| square | almond | straight | wide | Leo | 4/28 |
| square | almond | down | close | Puma | 0/28 |
| square | almond | down | average | Puma otherwise; Leo with Brown + Blonde, Dark brown (“black”) + Blonde, Blue + Blonde, Green + Blonde, Hazel + Blonde, Gray + Blonde, Amber + Blonde; Bengal with Blue + Red, Green + Red, Hazel + Red, Gray + Red, Amber + Red | 24/28 |
| square | almond | down | wide | Puma | 10/28 |
| square | round | up | close | Owl | 0/28 |
| square | round | up | average | Owl | 3/28 |
| square | round | up | wide | Owl | 0/28 |
| square | round | straight | close | Owl | 0/28 |
| square | round | straight | average | Owl | 0/28 |
| square | round | straight | wide | Owl | 0/28 |
| square | round | down | close | Owl | 4/28 |
| square | round | down | average | Owl | 0/28 |
| square | round | down | wide | Owl | 0/28 |
| heart | almond | up | close | Wildcat | 0/28 |
| heart | almond | up | average | Wildcat | 0/28 |
| heart | almond | up | wide | Wildcat | 0/28 |
| heart | almond | straight | close | Wildcat | 0/28 |
| heart | almond | straight | average | Wildcat | 0/28 |
| heart | almond | straight | wide | Wildcat | 0/28 |
| heart | almond | down | close | Wildcat | 0/28 |
| heart | almond | down | average | Wildcat | 0/28 |
| heart | almond | down | wide | Wildcat | 0/28 |
| heart | round | up | close | Deer otherwise; Songbird with Brown + Blonde, Brown + Red, Dark brown (“black”) + Blonde, Dark brown (“black”) + Red, Blue + Blonde, Blue + Red, Green + Blonde, Green + Red, Hazel + Blonde, Hazel + Red, Gray + Blonde, Gray + Red, Amber + Blonde, Amber + Red | 10/28 |
| heart | round | up | average | Songbird | 6/28 |
| heart | round | up | wide | Deer otherwise; Songbird with Blue + Blonde, Green + Blonde, Hazel + Blonde, Gray + Blonde, Amber + Blonde | 10/28 |
| heart | round | straight | close | Songbird | 6/28 |
| heart | round | straight | average | Songbird | 0/28 |
| heart | round | straight | wide | Deer otherwise; Songbird with Brown + Blonde, Dark brown (“black”) + Blonde, Blue + Blonde, Blue + Red, Green + Blonde, Green + Red, Hazel + Blonde, Hazel + Red, Gray + Blonde, Gray + Red, Amber + Blonde, Amber + Red | 12/28 |
| heart | round | down | close | Deer otherwise; Songbird with Blue + Blonde, Green + Blonde, Gray + Blonde | 5/28 |
| heart | round | down | average | Deer otherwise; Songbird with Brown + Blonde, Dark brown (“black”) + Blonde, Blue + Blonde, Blue + Red, Green + Blonde, Green + Red, Hazel + Blonde, Hazel + Red, Gray + Blonde, Gray + Red, Amber + Blonde, Amber + Red | 9/28 |
| heart | round | down | wide | Deer | 0/28 |
| diamond | almond | up | close | Kestrel otherwise; Clouded Leopard with Blue + Blonde, Blue + Red, Green + Blonde, Gray + Blonde, Gray + Red | 6/28 |
| diamond | almond | up | average | Clouded Leopard | 6/28 |
| diamond | almond | up | wide | Kestrel otherwise; Clouded Leopard with Blue + Black, Blue + Blonde, Blue + Red, Green + Black, Green + Blonde, Green + Red, Gray + Black, Gray + Blonde, Gray + Red; Serval with Brown + Blonde, Brown + Red, Dark brown (“black”) + Blonde, Dark brown (“black”) + Red, Hazel + Blonde, Hazel + Red, Amber + Blonde, Amber + Red | 14/28 |
| diamond | almond | straight | close | Kestrel otherwise; Serval with Brown + Blonde, Brown + Red, Dark brown (“black”) + Blonde, Dark brown (“black”) + Red, Blue + Blonde, Blue + Red, Green + Blonde, Green + Red, Hazel + Blonde, Hazel + Red, Gray + Blonde, Gray + Red, Amber + Blonde, Amber + Red | 8/28 |
| diamond | almond | straight | average | Serval otherwise; Clouded Leopard with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 9/28 |
| diamond | almond | straight | wide | Serval | 0/28 |
| diamond | almond | down | close | Kestrel otherwise; Serval with Brown + Red, Dark brown (“black”) + Red, Hazel + Blonde, Hazel + Red, Amber + Blonde, Amber + Red; Clouded Leopard with Blue + Blonde, Blue + Red, Green + Blonde, Gray + Blonde, Gray + Red | 10/28 |
| diamond | almond | down | average | Clouded Leopard otherwise; Serval with Brown + Red, Dark brown (“black”) + Red, Hazel + Red, Amber + Red | 16/28 |
| diamond | almond | down | wide | Serval otherwise; Clouded Leopard with Blue + Black, Green + Black, Gray + Black | 8/28 |
| diamond | round | up | close | Deer otherwise; Kestrel with Blue + Black, Blue + Brown, Green + Black, Green + Brown, Gray + Black, Gray + Brown | 8/28 |
| diamond | round | up | average | Deer otherwise; Clouded Leopard with Blue + Black, Blue + Blonde, Blue + Red, Green + Black, Green + Red, Gray + Black, Gray + Blonde, Gray + Red | 12/28 |
| diamond | round | up | wide | Deer | 0/28 |
| diamond | round | straight | close | Deer | 0/28 |
| diamond | round | straight | average | Deer | 0/28 |
| diamond | round | straight | wide | Deer | 0/28 |
| diamond | round | down | close | Deer | 0/28 |
| diamond | round | down | average | Deer | 0/28 |
| diamond | round | down | wide | Deer | 0/28 |
| long | almond | up | close | Puma otherwise; Heron with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Green + Blonde, Green + Red, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red; Sea Eagle with Hazel + Blonde, Amber + Blonde | 8/28 |
| long | almond | up | average | Red Deer otherwise; Sea Eagle with Brown + Blonde, Dark brown (“black”) + Blonde, Blue + Blonde, Blue + Red, Green + Blonde, Green + Red, Hazel + Blonde, Hazel + Red, Gray + Blonde, Gray + Red, Amber + Blonde, Amber + Red; Heron with Blue + Black, Green + Black, Gray + Black | 16/28 |
| long | almond | up | wide | Heron otherwise; Red Deer with Brown + Brown, Brown + Red, Dark brown (“black”) + Brown, Dark brown (“black”) + Red, Hazel + Black, Hazel + Brown, Amber + Black, Amber + Brown; Sea Eagle with Brown + Blonde, Dark brown (“black”) + Blonde, Green + Blonde, Green + Red, Hazel + Blonde, Hazel + Red, Amber + Blonde, Amber + Red; Puma with Brown + Black, Dark brown (“black”) + Black | 19/28 |
| long | almond | straight | close | Heron otherwise; Puma with Brown + Black, Brown + Brown, Dark brown (“black”) + Black, Dark brown (“black”) + Brown; Sea Eagle with Brown + Blonde, Dark brown (“black”) + Blonde, Hazel + Blonde, Amber + Blonde | 14/28 |
| long | almond | straight | average | Sea Eagle otherwise; Heron with Blue + Black, Green + Black, Gray + Black | 11/28 |
| long | almond | straight | wide | Sea Eagle otherwise; Heron with Blue + Black, Blue + Brown, Blue + Blonde, Blue + Red, Green + Black, Green + Brown, Gray + Black, Gray + Brown, Gray + Blonde, Gray + Red | 13/28 |
| long | almond | down | close | Puma | 8/28 |
| long | almond | down | average | Red Deer | 5/28 |
| long | almond | down | wide | Red Deer otherwise; Puma with Brown + Black, Dark brown (“black”) + Black | 28/28 |
| long | round | up | close | Ibis | 0/28 |
| long | round | up | average | Ibis | 0/28 |
| long | round | up | wide | Ibis | 0/28 |
| long | round | straight | close | Ibis otherwise; Heron with Blue + Black, Green + Black, Gray + Black | 5/28 |
| long | round | straight | average | Ibis | 0/28 |
| long | round | straight | wide | Ibis | 0/28 |
| long | round | down | close | Ibis otherwise; Puma with Brown + Black, Brown + Brown, Dark brown (“black”) + Black, Dark brown (“black”) + Brown | 11/28 |
| long | round | down | average | Ibis | 0/28 |
| long | round | down | wide | Ibis | 0/28 |

### Which combinations each type wins

| Type (neutral) | Wins at least once at (face / eye shape / tilt / spacing) |
|---|---|
| Deer | heart / round / up / close; heart / round / up / wide; heart / round / straight / wide; heart / round / down / close; heart / round / down / average; heart / round / down / wide; diamond / round / up / close; diamond / round / up / average; diamond / round / up / wide; diamond / round / straight / close; diamond / round / straight / average; diamond / round / straight / wide; diamond / round / down / close; diamond / round / down / average; diamond / round / down / wide |
| Leo | square / almond / straight / close; square / almond / straight / average; square / almond / straight / wide; square / almond / down / average |
| Bengal | square / almond / up / close; square / almond / up / average; square / almond / up / wide; square / almond / down / average |
| Puma | square / almond / up / close; square / almond / straight / close; square / almond / down / close; square / almond / down / average; square / almond / down / wide; long / almond / up / close; long / almond / up / wide; long / almond / straight / close; long / almond / down / close; long / almond / down / wide; long / round / down / close |
| Clouded Leopard | diamond / almond / up / close; diamond / almond / up / average; diamond / almond / up / wide; diamond / almond / straight / average; diamond / almond / down / close; diamond / almond / down / average; diamond / almond / down / wide; diamond / round / up / average |
| Wildcat | heart / almond / up / close; heart / almond / up / average; heart / almond / up / wide; heart / almond / straight / close; heart / almond / straight / average; heart / almond / straight / wide; heart / almond / down / close; heart / almond / down / average; heart / almond / down / wide |
| Serval | diamond / almond / up / wide; diamond / almond / straight / close; diamond / almond / straight / average; diamond / almond / straight / wide; diamond / almond / down / close; diamond / almond / down / average; diamond / almond / down / wide |
| Impala | oval / almond / up / close; oval / almond / up / wide; oval / almond / straight / close; oval / almond / straight / average; oval / almond / straight / wide; oval / almond / down / close; oval / almond / down / average; oval / almond / down / wide |
| Swan | oval / almond / up / close; oval / almond / up / average; oval / almond / up / wide; oval / almond / straight / close; oval / almond / straight / average; oval / almond / down / close; oval / almond / down / average |
| Heron | long / almond / up / close; long / almond / up / average; long / almond / up / wide; long / almond / straight / close; long / almond / straight / average; long / almond / straight / wide; long / round / straight / close |
| Kestrel | diamond / almond / up / close; diamond / almond / up / wide; diamond / almond / straight / close; diamond / almond / down / close; diamond / round / up / close |
| Sea Eagle | long / almond / up / close; long / almond / up / average; long / almond / up / wide; long / almond / straight / close; long / almond / straight / average; long / almond / straight / wide |
| Owl | round / round / up / wide; round / round / straight / close; round / round / straight / average; round / round / straight / wide; round / round / down / close; round / round / down / average; round / round / down / wide; square / round / up / close; square / round / up / average; square / round / up / wide; square / round / straight / close; square / round / straight / average; square / round / straight / wide; square / round / down / close; square / round / down / average; square / round / down / wide |
| Songbird | heart / round / up / close; heart / round / up / average; heart / round / up / wide; heart / round / straight / close; heart / round / straight / average; heart / round / straight / wide; heart / round / down / close; heart / round / down / average |
| Sunbird | round / round / up / close; round / round / up / average; round / round / up / wide; round / round / straight / close; round / round / down / close; round / round / down / average |
| Firefly | round / almond / up / close; round / almond / up / average; round / almond / up / wide; round / almond / straight / average; round / almond / straight / wide; round / almond / down / average |
| Narwhal | oval / round / up / close; oval / round / up / average; oval / round / up / wide; oval / round / straight / close; oval / round / straight / average; oval / round / straight / wide; oval / round / down / close; oval / round / down / average; oval / round / down / wide |
| Red Deer | long / almond / up / average; long / almond / up / wide; long / almond / down / average; long / almond / down / wide |
| Ibis | long / round / up / close; long / round / up / average; long / round / up / wide; long / round / straight / close; long / round / straight / average; long / round / straight / wide; long / round / down / close; long / round / down / average; long / round / down / wide |
| Finch | round / almond / up / close; round / almond / straight / close; round / almond / straight / wide; round / almond / down / close; round / almond / down / average; round / almond / down / wide |

### How the check was run

- Face: `classifyFace` on each face shape's exact prototype values from `js/face-config.js`. The distance to the next shape is 2.42–3.05 there, so no prototype is borderline.
- Eye shape: shapeScore −1 (almond) or +1 (round).
- Tilt: +10° (up), +3.25° (straight, halfway between 0° and 6.5°), −3.5° (down).
- Spacing: 1.00 (close), 1.20 (average), 1.40 (wide).
- All 28 eye–hair color pairs; 108 × 28 = 3,024 runs.

These are clear-cut example values. Real scans fall between them, and then the result can differ from this table. For example, a face halfway between two shapes gives both of them a high face similarity.

## Ties and fallbacks

- **Exact ties:** none occurred in the 3,024 runs above. The code has no tie-break rule of its own. It sorts the scores with `Array.prototype.sort`, which is stable in current browsers, so an exact tie would go to the type listed **earlier** in `data/types.js`.
- **No default type:** the code never falls back to a fixed type. `currentType()` in `js/app.js` calls `match()` only when a scan result exists. Without a scan, no type is shown, only the color profile and the "Unlock your beauty type" card.
- **With a scan, there is always a winner:** `match()` always returns the highest of the 20 scores, however poorly it fits.
- **Borderline eye results** (`shapeBorderline`, `tiltBorderline`, `spacingBorderline`) do not change the matching: the matcher only uses the continuous values (shapeScore, tilt in degrees, spacing). The borderline flags only decide which feature-based advantage lines are shown.
- **Invalid measurements:** `match()` has no check for missing or non-numeric values. It relies on `js/facescan.js` delivering numbers; this case was not tested.

## The runner-up line and runnerUpMargin

- `match()` always computes the runner-up: the type with the second-highest score.
- The page shows "Close runner-up: {name}." (the name for the chosen gender) when either of these is true:
  1. top score − second score < `runnerUpMargin`, now **0.4** (out of a possible 11.4);
  2. the face shape is borderline (`faceClass.borderline`: the two closest face shapes are less than 0.35 apart in distance, or less than 0.56 for an uploaded photo, because of `photo.marginFactor` 1.6).
- A larger `runnerUpMargin` shows the line more often; 0 turns off the score-gap rule, but the line still appears for borderline face shapes.
- In the 3,024 runs above, the line appeared in 537 (17.8%), all from the score-gap rule, since no prototype face is borderline.
- Note: the comment at the top of `data/types.js` says a borderline **face or eye** result triggers the line. The code (`showRunnerUp` in `js/beauty.js`) only checks the face; eye borderlines don't trigger it.
