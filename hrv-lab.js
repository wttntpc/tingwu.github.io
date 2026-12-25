(function exposeHrvLab(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HrvLab = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createHrvLabApi() {
  // Teaching demo: how common HRV numbers come out of one series of beat-to-beat intervals.
  // The series is synthetic (heart period = mean + breathing-linked swing + a slow 0.1 Hz swing + random noise),
  // generated with a seeded random generator, so every visitor sees the same picture. Written from scratch for this site.
  // It follows the usual short-term recipe (5 minutes; Task Force, 1996): time-domain statistics, a spectrum of the
  // evenly resampled series, and the Poincare plot. The artifact correction is one simple rule, not a validated algorithm.
  const FS = 4; // Hz, resampling rate for the spectrum
  const DURATION = 300; // seconds, a standard short-term recording
  const SEED = 20261225;
  const TWO_PI = 2 * Math.PI;
  const BANDS = { lf: [0.04, 0.15], hf: [0.15, 0.4] };
  const LIMITS = { hr: [50, 100, 1], breath: [6, 20, 1], rsa: [0, 80, 5], slow: [0, 40, 5], noise: [0, 30, 1] };
  const DEFAULTS = { hr: 65, breath: 15, rsa: 40, slow: 10, noise: 8, artifact: 'none', correct: false };
  const ARTIFACTS = ['none', 'missed', 'ectopic'];
  const ARTIFACT_BEATS = [12, 45, 150];
  const FREQ_STEP = 0.0025;
  const FREQS = Array.from({ length: Math.round(0.5 / FREQ_STEP) }, (_, i) => (i + 1) * FREQ_STEP);

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const snap = (v, lo, hi, step) => {
    const n = Number.isFinite(Number(v)) ? Number(v) : lo;
    return Number((Math.round((clamp(n, lo, hi) - lo) / step) * step + lo).toFixed(4));
  };

  function normalizeParams(input = {}) {
    return {
      hr: snap(input.hr ?? DEFAULTS.hr, ...LIMITS.hr),
      breath: snap(input.breath ?? DEFAULTS.breath, ...LIMITS.breath),
      rsa: snap(input.rsa ?? DEFAULTS.rsa, ...LIMITS.rsa),
      slow: snap(input.slow ?? DEFAULTS.slow, ...LIMITS.slow),
      noise: snap(input.noise ?? DEFAULTS.noise, ...LIMITS.noise),
      artifact: ARTIFACTS.includes(input.artifact) ? input.artifact : DEFAULTS.artifact,
      correct: Boolean(input.correct)
    };
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // RR interval in milliseconds for each beat of a 5-minute recording.
  function generateRR(p) {
    const rand = mulberry32(SEED);
    const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(TWO_PI * rand());
    const base = 60000 / p.hr; const fr = p.breath / 60;
    const rr = []; let t = 0;
    while (t < DURATION) {
      const hp = base + p.rsa * Math.sin(TWO_PI * fr * t) + p.slow * Math.sin(TWO_PI * 0.1 * t + 1.3) + p.noise * gauss();
      const v = Math.max(300, hp);
      rr.push(v); t += v / 1000;
    }
    return rr;
  }

  // missed: a beat the detector did not find, so two intervals merge into one.
  // ectopic: a premature beat, a short interval followed by a longer one (the pair still adds up to two normal beats).
  function injectArtifacts(rr, kind) {
    if (kind !== 'missed' && kind !== 'ectopic') return { rr: rr.slice(), injected: [] };
    const out = rr.slice(); const injected = []; let removed = 0;
    for (const at of ARTIFACT_BEATS) {
      const i = at - removed;
      if (kind === 'missed') { out[i] += out[i + 1]; out.splice(i + 1, 1); removed += 1; injected.push(i); }
      else { const early = out[i] * 0.6; out[i + 1] += out[i] - early; out[i] = early; injected.push(i, i + 1); }
    }
    return { rr: out, injected };
  }

  const median = list => { const s = list.slice().sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

  // One simple rule: an interval more than 25% away from the median of its 11 neighbours is replaced by a straight line
  // between the nearest intervals that were not flagged. Real tools use more careful, validated rules.
  function correctRR(rr) {
    const n = rr.length; const flagged = new Set();
    for (let i = 0; i < n; i += 1) {
      const ref = median(rr.slice(Math.max(0, i - 5), Math.min(n, i + 6)));
      if (Math.abs(rr[i] - ref) > 0.25 * ref) flagged.add(i);
    }
    const out = rr.slice();
    for (const i of flagged) {
      let a = i - 1; while (a >= 0 && flagged.has(a)) a -= 1;
      let b = i + 1; while (b < n && flagged.has(b)) b += 1;
      if (a < 0 && b >= n) continue;
      if (a < 0) out[i] = rr[b]; else if (b >= n) out[i] = rr[a];
      else out[i] = rr[a] + ((rr[b] - rr[a]) * (i - a)) / (b - a);
    }
    return { rr: out, flagged: Array.from(flagged).sort((x, y) => x - y) };
  }

  const beatTimes = rr => { let t = 0; return rr.map(v => (t += v / 1000)); };
  const mean = list => list.reduce((s, v) => s + v, 0) / list.length;
  const sampleVar = list => { if (list.length < 2) return 0; const m = mean(list); return list.reduce((s, v) => s + (v - m) ** 2, 0) / (list.length - 1); };

  function timeDomain(rr) {
    const diffs = rr.slice(1).map((v, i) => v - rr[i]);
    const meanRR = mean(rr);
    return {
      n: rr.length, meanRR, meanHR: 60000 / meanRR,
      sdnn: Math.sqrt(sampleVar(rr)),
      rmssd: Math.sqrt(mean(diffs.map(d => d * d))),
      pnn50: (100 * diffs.filter(d => Math.abs(d) > 50).length) / diffs.length,
      diffs
    };
  }

  function poincare(rr, td) {
    const sd1 = Math.sqrt(sampleVar(td.diffs) / 2);
    const sd2 = Math.sqrt(Math.max(0, 2 * td.sdnn ** 2 - sd1 ** 2));
    return { x: rr.slice(0, -1), y: rr.slice(1), sd1, sd2, center: td.meanRR };
  }

  // Natural cubic spline through the (beat time, interval) points, evaluated at the times in `at` (Thomas algorithm).
  function splineAt(t, y, at) {
    const m = t.length; const h = []; for (let i = 0; i < m - 1; i += 1) h.push(t[i + 1] - t[i]);
    const c = new Float64Array(m); const a = new Float64Array(m); const b = new Float64Array(m); const d = new Float64Array(m);
    for (let i = 1; i < m - 1; i += 1) { a[i] = h[i - 1]; b[i] = 2 * (h[i - 1] + h[i]); d[i] = 3 * ((y[i + 1] - y[i]) / h[i] - (y[i] - y[i - 1]) / h[i - 1]); }
    const cp = new Float64Array(m); const dp = new Float64Array(m);
    for (let i = 1; i < m - 1; i += 1) { const den = b[i] - a[i] * cp[i - 1]; cp[i] = h[i] / den; dp[i] = (d[i] - a[i] * dp[i - 1]) / den; }
    for (let i = m - 2; i >= 1; i -= 1) c[i] = dp[i] - cp[i] * c[i + 1];
    let k = 0;
    return at.map(u => {
      while (k < m - 2 && t[k + 1] < u) k += 1;
      const dt = u - t[k]; const bk = (y[k + 1] - y[k]) / h[k] - (h[k] * (2 * c[k] + c[k + 1])) / 3; const dk = (c[k + 1] - c[k]) / (3 * h[k]);
      return y[k] + bk * dt + c[k] * dt * dt + dk * dt * dt * dt;
    });
  }

  // Resample at 4 Hz with a cubic spline, remove a straight-line trend, apply a Hann window and take the periodogram.
  function spectrum(rr) {
    const t = beatTimes(rr); const t0 = t[0]; const n = Math.floor((t[t.length - 1] - t0) * FS);
    const x = Float64Array.from(splineAt(t, rr, Array.from({ length: n }, (_, j) => t0 + j / FS)));
    const mx = (n - 1) / 2; const my = mean(Array.from(x));
    let sxy = 0; let sxx = 0;
    for (let j = 0; j < n; j += 1) { sxy += (j - mx) * (x[j] - my); sxx += (j - mx) ** 2; }
    const slope = sxy / sxx; let w2 = 0;
    const xw = new Float64Array(n);
    for (let j = 0; j < n; j += 1) { const w = 0.5 - 0.5 * Math.cos((TWO_PI * j) / (n - 1)); xw[j] = (x[j] - my - slope * (j - mx)) * w; w2 += w * w; }
    const psd = FREQS.map(f => {
      let re = 0; let im = 0; const step = (TWO_PI * f) / FS;
      for (let j = 0; j < n; j += 1) { re += xw[j] * Math.cos(step * j); im -= xw[j] * Math.sin(step * j); }
      return (2 * (re * re + im * im)) / (FS * w2);
    });
    const power = (lo, hi) => psd.reduce((s, v, i) => (FREQS[i] >= lo && FREQS[i] < hi ? s + v * FREQ_STEP : s), 0);
    const lf = power(...BANDS.lf); const hf = power(...BANDS.hf);
    let peakHz = 0; let peak = -1;
    FREQS.forEach((f, i) => { if (f >= BANDS.lf[0] && f <= BANDS.hf[1] && psd[i] > peak) { peak = psd[i]; peakHz = f; } });
    return { freqs: FREQS, psd, lf, hf, lfhf: hf > 0 ? lf / hf : NaN, peakHz, variance: sampleVar(Array.from(x)) };
  }

  function analyze(input = {}) {
    const params = normalizeParams(input);
    const clean = generateRR(params);
    const { rr: raw, injected } = injectArtifacts(clean, params.artifact);
    const fixed = params.correct ? correctRR(raw) : { rr: raw, flagged: [] };
    const td = timeDomain(fixed.rr);
    return {
      params, raw, rr: fixed.rr, injected, flagged: fixed.flagged,
      rawTimes: beatTimes(raw), times: beatTimes(fixed.rr),
      time: td, poincare: poincare(fixed.rr, td), spectrum: spectrum(fixed.rr)
    };
  }

  return { FS, DURATION, BANDS, LIMITS, DEFAULTS, ARTIFACTS, ARTIFACT_BEATS, normalizeParams, generateRR, injectArtifacts, correctRR, timeDomain, poincare, spectrum, analyze, beatTimes };
});
