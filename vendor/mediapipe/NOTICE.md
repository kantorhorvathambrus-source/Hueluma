# Third-party notice: MediaPipe

Hueluma's optional face scan uses Google's MediaPipe Face Landmarker. All files
are served from this site; nothing is loaded from a CDN at runtime.

| File | Origin | License |
|---|---|---|
| `vision_bundle.mjs` | npm `@mediapipe/tasks-vision` 1.2.3 | Apache License 2.0 |
| `wasm/vision_wasm_internal.js`, `wasm/vision_wasm_internal.wasm` | npm `@mediapipe/tasks-vision` 1.2.3 | Apache License 2.0 |
| `wasm/vision_wasm_internal.wasm.gz` | the `.wasm` above, compressed with `gzip -9` (unchanged content, 4.1 MB instead of 14.7 MB). The browser unpacks it before use; the plain `.wasm` is only a fallback for browsers without `DecompressionStream`. | Apache License 2.0 |
| `face_landmarker.task` | `storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/` | Apache License 2.0 (per Google's "MediaPipe Face Mesh V2" model card) |

Copyright Google LLC. Full license text: [`LICENSE.txt`](LICENSE.txt).

## Modifications

`vision_bundle.mjs` was modified (Apache-2.0 §4b): the built-in usage logger
that posted usage statistics to `odml.pa.googleapis.com` every 60 seconds no
longer sends anything (its `flush()` is a no-op and its timer is removed). The
source-map comment was also removed because the map file is not shipped. No
other code was changed.
