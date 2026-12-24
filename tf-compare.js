(function exposeTfCompare(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TfCompare = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createTfCompareApi() {
  // Teaching demo: FFT vs short-time Fourier transform (STFT) vs Morlet wavelet, written from scratch for this site.
  // All signals are synthetic and noise comes from a seeded generator, so every visitor sees the same picture.
  // Both time-frequency maps are evaluated on the same time/frequency grid and share one colour scale, so the only
  // difference between them is the window: fixed length (STFT) versus a length that shrinks as frequency rises
  // (Morlet, fixed number of cycles). A Morlet transform is exactly a Gaussian-windowed Fourier transform whose
  // window width is cycles / (2π f); that is the one idea the demo is built to show.
  const FS = 128;
  const DURATION = 4;
  const N = FS * DURATION;
  const HOP = 2;
  const FREQS = Array.from({ length: 79 }, (_, i) => 1 + i * 0.5); // 1 to 40 Hz
  const TIMES = Array.from({ length: N / HOP }, (_, i) => (i * HOP) / FS);
  const SIGNALS = ['steady', 'switch', 'burst', 'chirp'];
  const LIMITS = { noise: [0, 1, 0.05], win: [0.25, 2, 0.05], cycles: [3, 12, 1] };
  const DEFAULTS = { signal: 'switch', noise: 0.1, win: 0.5, cycles: 6 };
  const TWO_PI = 2 * Math.PI;
  const FWHM = 2 * Math.sqrt(2 * Math.log(2)); // 2.355

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const snap = (v, lo, hi, step) => {
    const n = Number.isFinite(Number(v)) ? Number(v) : lo;
    return Number((Math.round((clamp(n, lo, hi) - lo) / step) * step + lo).toFixed(4));
  };

  function normalizeParams(input = {}) {
    return {
      signal: SIGNALS.includes(input.signal) ? input.signal : DEFAULTS.signal,
      noise: snap(input.noise ?? DEFAULTS.noise, ...LIMITS.noise),
      win: snap(input.win ?? DEFAULTS.win, ...LIMITS.win),
      cycles: snap(input.cycles ?? DEFAULTS.cycles, ...LIMITS.cycles)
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

  function makeSignal(kind, noise) {
    const x = new Float64Array(N);
    const rand = mulberry32(20261224);
    for (let i = 0; i < N; i += 1) {
      const t = i / FS;
      let v = 0;
      if (kind === 'steady') v = 0.5 * Math.sin(TWO_PI * 10 * t) + 0.5 * Math.sin(TWO_PI * 25 * t);
      else if (kind === 'switch') v = t < DURATION / 2 ? Math.sin(TWO_PI * 10 * t) : Math.sin(TWO_PI * 25 * t);
      else if (kind === 'burst') {
        const inBurst = t >= 1.6 && t <= 2.4;
        v = 0.6 * Math.sin(TWO_PI * 10 * t) + (inBurst ? Math.sin(Math.PI * (t - 1.6) / 0.8) ** 2 * Math.sin(TWO_PI * 20 * t) : 0);
      } else if (kind === 'chirp') v = Math.sin(TWO_PI * (8 * t + ((30 - 8) / (2 * DURATION)) * t * t));
      const u1 = Math.max(rand(), 1e-12); const u2 = rand();
      x[i] = v + noise * Math.sqrt(-2 * Math.log(u1)) * Math.cos(TWO_PI * u2);
    }
    return x;
  }

  // Radix-2 FFT of a real record; returns the amplitude spectrum (Hann window, amplitude-corrected) up to 40 Hz.
  function fftSpectrum(x) {
    const n = x.length; const re = new Float64Array(n); const im = new Float64Array(n);
    let wsum = 0;
    for (let i = 0; i < n; i += 1) { const w = 0.5 - 0.5 * Math.cos((TWO_PI * i) / n); re[i] = x[i] * w; wsum += w; }
    for (let i = 1, j = 0; i < n; i += 1) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { const t = re[i]; re[i] = re[j]; re[j] = t; }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = -TWO_PI / len;
      for (let i = 0; i < n; i += len) {
        for (let k = 0; k < len / 2; k += 1) {
          const wr = Math.cos(ang * k); const wi = Math.sin(ang * k);
          const a = i + k; const b = a + len / 2;
          const xr = re[b] * wr - im[b] * wi; const xi = re[b] * wi + im[b] * wr;
          re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
        }
      }
    }
    const freqs = []; const amp = [];
    for (let k = 0; k <= n / 2; k += 1) {
      const f = (k * FS) / n;
      if (f > 40) break;
      freqs.push(f); amp.push((2 * Math.hypot(re[k], im[k])) / wsum);
    }
    return { freqs, amp };
  }

  // Windowed Fourier amplitude on the shared grid. `windowAt(f)` returns { half, weights } for frequency f.
  function windowedMap(x, windowAt) {
    const map = FREQS.map(() => new Float32Array(TIMES.length));
    FREQS.forEach((f, fi) => {
      const { half, weights } = windowAt(f);
      let wsum = 0; for (const w of weights) wsum += w;
      const cosT = new Float64Array(2 * half + 1); const sinT = new Float64Array(2 * half + 1);
      for (let n = -half; n <= half; n += 1) { cosT[n + half] = Math.cos((TWO_PI * f * n) / FS); sinT[n + half] = Math.sin((TWO_PI * f * n) / FS); }
      for (let ti = 0; ti < TIMES.length; ti += 1) {
        const c = ti * HOP; let re = 0; let im = 0;
        const lo = Math.max(-half, -c); const hi = Math.min(half, N - 1 - c);
        for (let n = lo; n <= hi; n += 1) {
          const v = x[c + n] * weights[n + half];
          re += v * cosT[n + half]; im -= v * sinT[n + half];
        }
        map[fi][ti] = (2 * Math.hypot(re, im)) / wsum;
      }
    });
    return map;
  }

  function stft(x, winSec) {
    const half = Math.round((winSec * FS) / 2); const L = 2 * half + 1;
    const weights = Float64Array.from({ length: L }, (_, i) => 0.5 - 0.5 * Math.cos((TWO_PI * (i + 0.5)) / L));
    return windowedMap(x, () => ({ half, weights }));
  }

  function morletSigma(f, cycles) { return cycles / (TWO_PI * f); }

  function morlet(x, cycles) {
    return windowedMap(x, f => {
      const sigma = morletSigma(f, cycles);
      const half = Math.min(Math.ceil(3 * sigma * FS), N - 1);
      const weights = Float64Array.from({ length: 2 * half + 1 }, (_, i) => Math.exp(-(((i - half) / FS) ** 2) / (2 * sigma * sigma)));
      return { half, weights };
    });
  }

  // Approximate full width at half maximum (amplitude) of the analysis window, in seconds and Hz.
  function resolution(f, win, cycles) {
    const sigma = morletSigma(f, cycles);
    return {
      stft: { dt: win / 2, df: 2 / win },
      wavelet: { dt: FWHM * sigma, df: (FWHM * f) / cycles }
    };
  }

  // Time (s) from each edge inside which the map is affected by the zero padding at the record ends.
  function edgeWidth(kind, f, params) {
    return kind === 'stft' ? params.win / 2 : 2 * morletSigma(f, params.cycles);
  }

  function analyze(input = {}) {
    const params = normalizeParams(input);
    const x = makeSignal(params.signal, params.noise);
    const spectrum = fftSpectrum(x);
    const stftMap = stft(x, params.win);
    const waveletMap = morlet(x, params.cycles);
    let max = 0.2;
    for (const map of [stftMap, waveletMap]) for (const row of map) for (const v of row) if (v > max) max = v;
    return { params, x, spectrum, stft: stftMap, wavelet: waveletMap, max };
  }

  return { FS, DURATION, N, FREQS, TIMES, SIGNALS, LIMITS, DEFAULTS, normalizeParams, makeSignal, fftSpectrum, stft, morlet, resolution, edgeWidth, morletSigma, analyze };
});
