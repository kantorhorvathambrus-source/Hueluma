/*
 * Hueluma – face scan configuration.
 * ALL thresholds of the face/eye measurement live here (arc-kutatas.md:
 * "A küszöbértékek legyenek EGY konfigurációs fájlban").
 *
 * The values are a FIRST calibration on a handful of test images (2026-11-29);
 * they are starting points, not validated cut-offs. Refine them as real-world
 * measurements come in. Units: ratios are unitless,
 * angles are degrees, brightness is 0–255.
 */
window.HUELUMA_FACE_CONFIG = {
  // ---- Capture ----------------------------------------------------------
  frames: { target: 24, min: 15, max: 30 },  // camera: average over 15–30 good frames
  gate: {
    maxYaw: 9,            // head turned left/right
    maxPitch: 15,         // head nodding up/down
    maxRoll: 7,           // head tilted sideways
    faceWidthMin: 0.22,   // camera only: face width as a share of the frame width (too far below this)
    faceWidthMax: 0.75,   // camera only: too close above this
    minFacePixels: 110,   // photo: cheekbone width in pixels, below this the photo is too small
    maxJawOpen: 0.18,     // blendshape scores 0–1: neutral face
    maxSmile: 0.42,
    maxBlink: 0.45,       // eyes must be open to measure them
    minBrightness: 60,    // average brightness of the face area
    maxBrightness: 225,
    maxUnevenLight: 0.30  // |left − right| / mean brightness of the two face halves
  },
  photo: {
    // A single photo is one frame (arc-kutatas.md asks for 15–30), so its
    // result is labeled "less reliable" and close calls become borderline sooner.
    marginFactor: 1.6,
    maxJawOpen: 0.35      // photos: a smile only adds a note; an open mouth is refused
  },

  // ---- Landmarks (MediaPipe Face Landmarker, 478 points) ------------------
  lm: {
    top: 10, chin: 152,                 // face length (the top point is NOT the hairline)
    foreheadL: 54, foreheadR: 284,      // forehead width (approximate)
    cheekL: 234, cheekR: 454,           // cheekbone width – the widest point
    jawL: 172, jawR: 397,               // jaw width near the jaw angle
    chinL: 150, chinR: 379,             // points either side of the chin (chin angle)
    rEye: { outer: 33, inner: 133, upper: 159, lower: 145, iris: 468, ring: [469, 470, 471, 472] },
    lEye: { outer: 263, inner: 362, upper: 386, lower: 374, iris: 473, ring: [474, 475, 476, 477] }
  },

  // ---- Scan performance ----------------------------------------------------
  scan: {
    // The landmark model works on a ~256 px crop, so a bigger camera picture only costs time.
    camera: { width: 640, height: 480 },
    minFrameGapMs: 66         // detection runs at most ~15 times per second, not on every display frame
  },

  // ---- Face shape ---------------------------------------------------------
  // Each shape is a prototype of the measured features (definitions from
  // arc-kutatas.md). The closest prototype wins; the second closest is always
  // computed. `scale` = how much a feature may vary before it counts as one
  // "unit" of difference; `weight` = importance.
  face: {
    // Typical measured values on the test images: length ~1.2, forehead ~0.86,
    // jaw ~0.81, jaw angle ~134°, chin angle ~133°. The prototypes sit around
    // that centre, shifted the way each definition describes.
    features: {
      length:   { scale: 0.06,  weight: 1.3 },  // face length : cheekbone width (top point is not the hairline)
      forehead: { scale: 0.035, weight: 1.0 },  // forehead width : cheekbone width
      jaw:      { scale: 0.035, weight: 1.1 },  // jaw width : cheekbone width
      jawAngle: { scale: 5,     weight: 0.8 },  // angle at the jaw corner (smaller = sharper)
      chinAngle:{ scale: 8,     weight: 0.6 }   // angle at the chin (smaller = more pointed)
    },
    shapes: {
      // longer than wide; cheekbones widest; forehead a bit wider than the jaw; rounded jaw
      oval:    { length: 1.28, forehead: 0.85, jaw: 0.80, jawAngle: 137, chinAngle: 130 },
      // length ≈ width; forehead ≈ jaw; rounded jaw and chin
      round:   { length: 1.10, forehead: 0.84, jaw: 0.83, jawAngle: 140, chinAngle: 140 },
      // forehead ≈ cheekbones ≈ jaw; sharp jaw angle; straighter sides
      square:  { length: 1.15, forehead: 0.88, jaw: 0.86, jawAngle: 126, chinAngle: 142 },
      // wide forehead and cheekbones; narrow jaw; more pointed chin
      heart:   { length: 1.22, forehead: 0.90, jaw: 0.75, jawAngle: 138, chinAngle: 120 },
      // cheekbones widest; forehead and jaw narrower; more pointed chin
      diamond: { length: 1.24, forehead: 0.80, jaw: 0.75, jawAngle: 138, chinAngle: 120 },
      // length is the largest measure; forehead ≈ cheekbones ≈ jaw
      long:    { length: 1.40, forehead: 0.87, jaw: 0.85, jawAngle: 133, chinAngle: 134 }
    },
    secondMargin: 0.9,     // 2nd shape this close (distance difference) → "with Y features"
    borderlineMargin: 0.35 // this close → shown as "between X and Y"
  },

  // ---- Eyes ---------------------------------------------------------------
  eye: {
    // almond vs round: eye height/width and visible white above AND below the iris
    // sclera > 0 means white is visible; round needs it above AND below.
    aspectMid: 0.36, aspectSpan: 0.05,          // height : width (typical 0.30–0.35)
    scleraMid: -0.05, scleraSpan: 0.12,         // min(white above, white below) / iris radius
    aspectWeight: 0.6, scleraWeight: 0.4,
    shapeMargin: 0.35,                          // |score| below this → borderline
    // outer-corner tilt relative to the line through both eyes (head roll removed)
    tiltUp: 6.5, tiltDown: 0.0, tiltBorder: 1.5,
    // spacing: inner-corner distance in eye widths. With these landmarks a
    // typical value is ~1.2 (landmark corners sit slightly inside the visible ones).
    spacingClose: 1.08, spacingWide: 1.32, spacingBorder: 0.03
  }
};
