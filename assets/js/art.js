/* ==========================================================================
   "Accretion" — a seeded contour field that grows with progress.
   Algorithmic idea: a fixed noise landscape (seed 2028) is always there;
   each percent of progress releases more tracer lines that follow its
   gradient. At 0% you see a sparse sketch; at 100% the field is fully drawn
   and warms from teal to amber. Same seed + same progress = same image.
   ========================================================================== */
(function () {
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // 2D value noise with smooth interpolation, seeded
  function makeNoise(seed) {
    const rnd = mulberry32(seed), N = 256, perm = new Uint16Array(N * 2), val = new Float32Array(N);
    for (let i = 0; i < N; i++) { perm[i] = i; val[i] = rnd(); }
    for (let i = N - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [perm[i], perm[j]] = [perm[j], perm[i]]; }
    for (let i = 0; i < N; i++) perm[N + i] = perm[i];
    const s = t => t * t * (3 - 2 * t);
    const v = (x, y) => val[perm[(perm[x & 255] + y) & 511]];
    function n(x, y) {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const a = v(xi, yi), b = v(xi + 1, yi), c = v(xi, yi + 1), d = v(xi + 1, yi + 1);
      const u = s(xf), w = s(yf);
      return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
    }
    return (x, y) => 0.55 * n(x, y) + 0.3 * n(x * 2.03, y * 2.03) + 0.15 * n(x * 4.1, y * 4.1);
  }
  const mix = (a, b, t) => a + (b - a) * t;
  function lerpColor(c1, c2, t) { return [0, 1, 2].map(i => Math.round(mix(c1[i], c2[i], t))); }

  const SEED = 2028;
  const TEAL = [65, 209, 191], AMBER = [242, 165, 65], PAPER = [233, 228, 216];

  window.RoadmapArt = {
    draw(canvas, progress) {
      const ctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height;
      const noise = makeNoise(SEED);
      const rnd = mulberry32(SEED * 7 + 1);
      ctx.fillStyle = "#070c14"; ctx.fillRect(0, 0, W, H);

      // blueprint hairline grid
      ctx.strokeStyle = "rgba(120,160,210,0.06)"; ctx.lineWidth = 1;
      for (let g = 0; g <= W; g += 40) { ctx.beginPath(); ctx.moveTo(g + .5, 0); ctx.lineTo(g + .5, H); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, g + .5); ctx.lineTo(W, g + .5); ctx.stroke(); }

      // registration marks
      ctx.strokeStyle = "rgba(233,228,216,0.25)";
      [[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]].forEach(([x, y]) => {
        ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y); ctx.moveTo(x, y - 10); ctx.lineTo(x, y + 10); ctx.stroke();
      });

      const p = Math.max(0, Math.min(1, progress));
      const MAX = 1700, base = 260;
      const count = Math.round(base + (MAX - base) * Math.pow(p, 0.85));
      const scale = 0.0032;
      const warm = lerpColor(TEAL, AMBER, Math.min(1, p * 1.15));

      // always generate the full ordered list so lines are stable as progress grows
      for (let i = 0; i < MAX; i++) {
        let x = rnd() * W, y = rnd() * H;
        const len = 40 + rnd() * 140, hueT = rnd(), alphaJ = rnd();
        if (i >= count) continue;
        const c = hueT < 0.12 ? PAPER : lerpColor(TEAL, warm, hueT);
        const a = 0.16 + 0.38 * alphaJ * (0.55 + 0.45 * p);
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;
        ctx.lineWidth = hueT < 0.12 ? 0.8 : 1.1;
        ctx.beginPath(); ctx.moveTo(x, y);
        for (let s = 0; s < len; s++) {
          // follow the contour: perpendicular to the noise gradient
          const e = 1.5, nx = noise(x * scale, y * scale);
          const dx = noise((x + e) * scale, y * scale) - nx, dy = noise(x * scale, (y + e) * scale) - nx;
          let ang = Math.atan2(dy, dx) + Math.PI / 2;
          x += Math.cos(ang) * 2.2; y += Math.sin(ang) * 2.2;
          if (x < 40 || y < 40 || x > W - 40 || y > H - 40) break;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // milestone nodes: one per 10% reached
      const nodes = Math.floor(p * 10);
      const r2 = mulberry32(SEED + 99);
      for (let k = 0; k < 10; k++) {
        const x = 120 + r2() * (W - 240), y = 120 + r2() * (H - 240);
        ctx.beginPath(); ctx.arc(x, y, k < nodes ? 6 : 3, 0, Math.PI * 2);
        if (k < nodes) { ctx.fillStyle = "rgba(242,165,65,0.95)"; ctx.fill(); ctx.strokeStyle = "rgba(242,165,65,0.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.stroke(); }
        else { ctx.strokeStyle = "rgba(233,228,216,0.28)"; ctx.lineWidth = 1; ctx.stroke(); }
      }
    }
  };
})();
