// Smooth 4x4 Bayer-dithered atmospheric horizon canvas
// Subtle retro-videogame texture inspired by Earendil's calm twilight field
(function () {
  var canvas = document.getElementById('dither-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  var BAYER4 = [
     0 / 16,  8 / 16,  2 / 16, 10 / 16,
    12 / 16,  4 / 16, 14 / 16,  6 / 16,
     3 / 16, 11 / 16,  1 / 16,  9 / 16,
    15 / 16,  7 / 16, 13 / 16,  5 / 16
  ];

  // Calm, low-contrast palettes so prose stays effortlessly legible
  var LIGHT_PALETTE = [
    [250, 249, 246], // #faf9f6 warm paper
    [244, 242, 238], // #f4f2ee parchment
    [237, 234, 244], // #edeaf4 faint lilac mist
    [233, 227, 242], // #e9e3f2 soft twilight lavender
    [244, 233, 236]  // #f4e9ec whisper rose
  ];

  var DARK_PALETTE = [
    [17, 17, 20],    // #111114 obsidian
    [21, 20, 26],    // #15141a slate night
    [26, 23, 35],    // #1a1723 twilight indigo
    [33, 27, 44],    // #211b2c soft violet shadow
    [37, 27, 37]     // #251b25 muted dusk plum
  ];

  var w = 0;
  var h = 0;
  var lastVw = 0;
  var lastVh = 0;
  var imgData = null;
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isDark = darkQuery.matches;

  function resize() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    // Ignore minor height jitter from mobile browser address bars showing/hiding
    if (vw === lastVw && Math.abs(vh - lastVh) < 120) return;
    lastVw = vw;
    lastVh = vh;

    var scale = vw <= 640 ? 5 : 4;
    w = Math.max(64, Math.ceil(vw / scale));
    h = Math.max(64, Math.ceil(vh / scale));
    canvas.width = w;
    canvas.height = h;
    imgData = ctx.createImageData(w, h);
    render(performance.now());
  }

  function render(t) {
    if (!imgData) return;
    var data = imgData.data;
    var pal = isDark ? DARK_PALETTE : LIGHT_PALETTE;
    var maxIdx = pal.length - 1;
    var time = t * 0.00018;

    for (var y = 0; y < h; y++) {
      var ny = y / h;
      // Concentrate subtle atmosphere near top & soft bottom horizon, leaving middle calm
      var horizonBand = Math.exp(-Math.pow((ny - 0.16) * 2.4, 2)) * 0.85
                      + Math.exp(-Math.pow((ny - 0.88) * 3.0, 2)) * 0.45;
      var by = (y & 3) << 2;

      for (var x = 0; x < w; x++) {
        var nx = x / w;
        // Smooth organic wave field (like drifting clouds / gentle retro horizon)
        var wave =
          Math.sin(nx * 3.2 + time * 1.1 + Math.cos(ny * 2.4 - time * 0.7)) * 0.35 +
          Math.sin(nx * 6.4 - time * 0.8 + ny * 3.8) * 0.22 +
          Math.cos((nx - 0.5) * 4.5 + ny * 2.2 + time * 0.6) * 0.20;

        var v = Math.max(0, Math.min(1, horizonBand * (0.58 + wave * 0.55)));
        var scaled = v * maxIdx;
        var baseIdx = Math.floor(scaled);
        var frac = scaled - baseIdx;
        var threshold = BAYER4[by + (x & 3)];
        var idx = baseIdx + (frac > threshold ? 1 : 0);
        if (idx > maxIdx) idx = maxIdx;

        var c = pal[idx];
        var p = (y * w + x) << 2;
        data[p] = c[0];
        data[p + 1] = c[1];
        data[p + 2] = c[2];
        data[p + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
    canvas.classList.add('is-ready');
  }

  var lastFrame = 0;
  function loop(now) {
    // Calm ~12fps cadence for soft meditative drift and near-zero CPU
    if (now - lastFrame >= 84) {
      lastFrame = now;
      render(now);
    }
    requestAnimationFrame(loop);
  }

  if (darkQuery.addEventListener) {
    darkQuery.addEventListener('change', function (e) {
      isDark = e.matches;
      render(performance.now());
    });
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  if (!reducedMotion) {
    requestAnimationFrame(loop);
  }
})();
