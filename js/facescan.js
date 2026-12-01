/*
 * Hueluma – face scan glue (MediaPipe Face Landmarker, fully in the browser).
 * - Loads the self-hosted library, wasm and model from /vendor only when the
 *   visitor starts a scan (lazy), with progress. The wasm ships gzip-compressed and is
 *   unpacked in the browser. No CDN, no uploads, nothing stored.
 * - Camera: measures only when the head is straight, the face neutral and the
 *   light even; averages 15–30 good frames (see js/face-config.js).
 * - Photo: one frame, processed locally, labeled as less reliable.
 */
(function () {
  'use strict';

  var CFG = window.HUELUMA_FACE_CONFIG;
  var M = window.HuelumaFaceMeasure;

  var lib = null, videoLm = null, imageLm = null;
  var cam = { stream: null, raf: 0, running: false };
  var lightCanvas = null;
  var listeners = [];            // download progress listeners (fraction 0…1)
  var progress = { loaded: 0, total: 0 };

  function baseUrl() { return new URL('./', document.baseURI).href; }
  function ver() { return '?v=' + encodeURIComponent((window.HUELUMA_CONFIG || {}).assetVersion || '1'); }
  function report() {
    var f = progress.total ? Math.min(1, progress.loaded / progress.total) : 0;
    listeners.forEach(function (fn) { try { fn(f); } catch (e) { /* ignore */ } });
  }

  /* Download with progress. Counts bytes as they arrive; returns a Uint8Array. */
  function fetchBytes(url, expected) {
    progress.total += expected;
    return fetch(url, { credentials: 'same-origin' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      if (!res.body || !res.body.getReader) {
        return res.arrayBuffer().then(function (buf) { progress.loaded += expected; report(); return new Uint8Array(buf); });
      }
      var reader = res.body.getReader(), chunks = [], got = 0;
      function pump() {
        return reader.read().then(function (r) {
          if (r.done) return;
          chunks.push(r.value); got += r.value.length; progress.loaded += r.value.length; report();
          return pump();
        });
      }
      return pump().then(function () {
        var out = new Uint8Array(got), at = 0;
        chunks.forEach(function (c) { out.set(c, at); at += c.length; });
        return out;
      });
    });
  }

  /* The wasm ships gzip-compressed (4 MB instead of 14 MB). If a server already
     decompressed it, the first bytes are the wasm magic number and we use it as is. */
  function inflate(bytes, rawUrl) {
    var gz = bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;
    if (!gz) return Promise.resolve(bytes);
    if (typeof DecompressionStream === 'function') {
      return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')))
        .arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
    }
    return fetchBytes(rawUrl, 0);   // old browsers: the uncompressed copy
  }

  function loadLib(onProgress) {
    if (onProgress) listeners.push(onProgress);
    if (lib) { report(); return lib; }
    var base = baseUrl(), v = ver(), dir = base + 'vendor/mediapipe/';
    var wasmGz = fetchBytes(dir + 'wasm/vision_wasm_internal.wasm.gz' + v, 4147426);
    var model = fetchBytes(dir + 'face_landmarker.task' + v, 3758596);
    var mod = import(dir + 'vision_bundle.mjs' + v);
    lib = Promise.all([mod, wasmGz, model]).then(function (r) {
      return inflate(r[1], dir + 'wasm/vision_wasm_internal.wasm' + v).then(function (wasm) {
        return r[0].FilesetResolver.forVisionTasks(dir + 'wasm').then(function (fileset) {
          fileset.wasmBinaryPath = URL.createObjectURL(new Blob([wasm], { type: 'application/wasm' }));
          fileset.wasmLoaderPath = String(fileset.wasmLoaderPath) + v;
          progress.loaded = progress.total; report();
          return { mod: r[0], fileset: fileset, model: r[2] };
        });
      });
    });
    lib.catch(function () { lib = null; progress.loaded = 0; progress.total = 0; });
    return lib;
  }

  function create(mode) {
    return loadLib().then(function (L) {
      function opts(delegate) {
        return {
          baseOptions: { modelAssetBuffer: L.model, delegate: delegate },
          runningMode: mode,
          numFaces: 1,
          outputFaceBlendshapes: true,
          outputFacialTransformationMatrixes: true
        };
      }
      return L.mod.FaceLandmarker.createFromOptions(L.fileset, opts('GPU')).catch(function () {
        return L.mod.FaceLandmarker.createFromOptions(L.fileset, opts('CPU'));
      });
    });
  }

  /* Average brightness of the face box and of its two halves (camera only). */
  function measureLight(video, lms) {
    if (!lightCanvas) lightCanvas = document.createElement('canvas');
    var W = 64, H = 48;
    lightCanvas.width = W; lightCanvas.height = H;
    var ctx = lightCanvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(video, 0, 0, W, H);
    var minX = 1, maxX = 0, minY = 1, maxY = 0;
    for (var i = 0; i < lms.length; i += 6) {
      if (lms[i].x < minX) minX = lms[i].x; if (lms[i].x > maxX) maxX = lms[i].x;
      if (lms[i].y < minY) minY = lms[i].y; if (lms[i].y > maxY) maxY = lms[i].y;
    }
    var x0 = Math.max(0, Math.floor(minX * W)), x1 = Math.min(W, Math.ceil(maxX * W));
    var y0 = Math.max(0, Math.floor(minY * H)), y1 = Math.min(H, Math.ceil(maxY * H));
    if (x1 - x0 < 4 || y1 - y0 < 4) return null;
    var data = ctx.getImageData(x0, y0, x1 - x0, y1 - y0).data, w = x1 - x0;
    var sumL = 0, nL = 0, sumR = 0, nR = 0;
    for (var p = 0; p < data.length; p += 4) {
      var lum = 0.2126 * data[p] + 0.7152 * data[p + 1] + 0.0722 * data[p + 2];
      if (((p / 4) % w) < w / 2) { sumL += lum; nL++; } else { sumR += lum; nR++; }
    }
    var l = sumL / nL, r = sumR / nR, mean = (l + r) / 2;
    return { mean: mean, uneven: Math.abs(l - r) / Math.max(1, mean) };
  }

  function frameInfo(result, w, h) {
    if (!result || !result.faceLandmarks || !result.faceLandmarks.length) return { landmarks: null };
    var lms = result.faceLandmarks[0];
    var m = M.metrics(lms, w, h, CFG);
    return {
      landmarks: lms,
      metrics: m,
      faceWidthShare: m.faceWidthShare,
      facePixels: m.faceWidthShare * w,
      rollDeg: m.rollDeg,
      pose: M.pose(result.facialTransformationMatrixes && result.facialTransformationMatrixes[0]),
      blend: M.blendSummary(result.faceBlendshapes && result.faceBlendshapes[0] && result.faceBlendshapes[0].categories)
    };
  }

  function finish(list, source, notes) {
    var agg = M.aggregate(list);
    var photo = source === 'photo';
    return {
      source: source,
      frames: list.length,
      face: agg.face,
      eye: agg.eye,
      faceClass: M.classifyFace(agg.face, CFG, { photo: photo }),
      eyeClass: M.classifyEyes(agg.eye, CFG, { photo: photo }),
      notes: notes || []
    };
  }

  /* ---------- Camera ---------- */
  function stopCamera() {
    cam.running = false;
    cancelAnimationFrame(cam.raf);
    if (cam.stream) cam.stream.getTracks().forEach(function (t) { t.stop(); });
    cam.stream = null;
  }

  function startCamera(video, cb) {
    if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cb.onError('insecure');
      return;
    }
    stopCamera();
    cb.onStatus('loading', 0);
    // The download starts right after the button press, in parallel with the permission prompt.
    var libReady = videoLm ? Promise.resolve() : loadLib(cb.onProgress);
    navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: 'user', width: { ideal: CFG.scan.camera.width }, height: { ideal: CFG.scan.camera.height } }
    }).then(function (stream) {
      cam.stream = stream;
      video.srcObject = stream;
      return video.play();
    }).then(function () {
      return libReady;
    }).then(function () {
      if (cb.onReady) cb.onReady();
      return videoLm || create('VIDEO').then(function (lm) { videoLm = lm; return lm; });
    }).then(function (lm) {
      if (!cam.stream) return;
      cam.running = true;
      var good = [], lastTime = -1, lastRun = 0, frameNo = 0, light = null, started = performance.now();
      function tick() {
        if (!cam.running) return;
        cam.raf = requestAnimationFrame(tick);
        if (video.readyState < 2 || video.currentTime === lastTime) return;
        var nowMs = performance.now();
        if (nowMs - lastRun < CFG.scan.minFrameGapMs) return;   // throttle: no need to run on every display frame
        lastRun = nowMs;
        lastTime = video.currentTime;
        var w = video.videoWidth, h = video.videoHeight;
        var res;
        try { res = lm.detectForVideo(video, performance.now()); } catch (e) { return; }
        var info = frameInfo(res, w, h);
        frameNo++;
        if (info.landmarks && (frameNo % 4 === 1 || !light)) light = measureLight(video, info.landmarks);
        info.light = light;
        var problem = M.gate(info, CFG);
        if (problem) {
          cb.onStatus(problem, good.length / CFG.frames.target);
        } else {
          good.push(info.metrics);
          cb.onStatus('hold', good.length / CFG.frames.target);
        }
        var slow = performance.now() - started > 25000 && good.length >= CFG.frames.min;
        if (good.length >= CFG.frames.target || good.length >= CFG.frames.max || slow) {
          stopCamera();
          cb.onDone(finish(good, 'camera'));
        }
      }
      tick();
    }).catch(function (err) {
      stopCamera();
      var name = err && err.name;
      cb.onError(name === 'NotAllowedError' || name === 'SecurityError' ? 'denied'
        : name === 'NotFoundError' || name === 'OverconstrainedError' ? 'noCamera'
        : name === 'NotReadableError' ? 'busy' : 'load');
    });
  }

  /* ---------- Photo (one frame, processed locally) ---------- */
  function analyzePhoto(file, onProgress) {
    if (!file || !/^image\//.test(file.type)) return Promise.resolve({ error: 'notImage' });
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.src = url;
    return img.decode().then(function () {
      if (!imageLm) loadLib(onProgress);
      return imageLm || create('IMAGE').then(function (lm) { imageLm = lm; return lm; });
    }).then(function (lm) {
      var info = frameInfo(lm.detect(img), img.naturalWidth, img.naturalHeight);
      URL.revokeObjectURL(url);
      var G = CFG.gate;
      if (!info.landmarks) return { error: 'noFace' };
      if (info.facePixels < G.minFacePixels) return { error: 'small' };
      if (info.pose && Math.abs(info.pose.yaw) > G.maxYaw) return { error: 'turn' };
      if (info.pose && Math.abs(info.pose.pitch) > G.maxPitch) return { error: 'nod' };
      if (Math.abs(info.rollDeg) > G.maxRoll) return { error: 'tilt' };
      if (info.blend && info.blend.blink > G.maxBlink) return { error: 'eyesOpen' };
      if (info.blend && info.blend.jawOpen > CFG.photo.maxJawOpen) return { error: 'neutral' };
      var notes = [];
      if (info.blend && (info.blend.smile > G.maxSmile || info.blend.jawOpen > G.maxJawOpen)) notes.push('expression');
      return finish([info.metrics], 'photo', notes);
    }).catch(function () {
      URL.revokeObjectURL(url);
      return { error: 'load' };
    });
  }

  window.HuelumaScan = {
    startCamera: startCamera,
    stopCamera: stopCamera,
    analyzePhoto: analyzePhoto,
    preload: loadLib
  };
})();
