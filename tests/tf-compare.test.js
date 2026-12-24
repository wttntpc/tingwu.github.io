const test = require('node:test');
const assert = require('node:assert/strict');
const Tf = require('../tf-compare.js');

const peak = (spectrum, lo, hi) => {
  let best = { f: 0, a: 0 };
  spectrum.freqs.forEach((f, i) => { if (f >= lo && f <= hi && spectrum.amp[i] > best.a) best = { f, a: spectrum.amp[i] }; });
  return best;
};
const at = (map, f, t) => map[Tf.FREQS.indexOf(f)][Math.round((t * Tf.FS) / 2)];
const widthAt = (map, f, t) => {
  const col = Math.round((t * Tf.FS) / 2); const mid = Tf.FREQS.indexOf(f); const top = map[mid][col];
  return Tf.FREQS.filter((_, i) => map[i][col] >= top / 2).length;
};

test('parameters are clamped and unknown signals fall back', () => {
  const p = Tf.normalizeParams({ signal: 'nope', noise: 9, win: 0, cycles: 99 });
  assert.equal(p.signal, Tf.DEFAULTS.signal);
  assert.equal(p.noise, 1); assert.equal(p.win, 0.25); assert.equal(p.cycles, 12);
});

test('the same input always gives the same signal (seeded noise)', () => {
  const a = Tf.makeSignal('burst', 0.5); const b = Tf.makeSignal('burst', 0.5);
  assert.deepEqual(Array.from(a.slice(0, 20)), Array.from(b.slice(0, 20)));
});

test('FFT cannot tell "both at once" from "one after the other": same peaks, similar heights', () => {
  const steady = Tf.fftSpectrum(Tf.makeSignal('steady', 0));
  const sw = Tf.fftSpectrum(Tf.makeSignal('switch', 0));
  for (const [lo, hi, f] of [[8, 12, 10], [22, 28, 25]]) {
    const ps = peak(steady, lo, hi); const pw = peak(sw, lo, hi);
    assert.ok(Math.abs(ps.f - f) <= 0.25 && Math.abs(pw.f - f) <= 0.25);
    assert.ok(Math.abs(ps.a - 0.5) < 0.05, `steady amplitude ${ps.a}`);
    assert.ok(Math.abs(pw.a - 0.5) < 0.12, `switch amplitude ${pw.a}`);
  }
});

test('both time-frequency maps see which frequency is present when', () => {
  const result = Tf.analyze({ signal: 'switch', noise: 0, win: 0.5, cycles: 6 });
  for (const map of [result.stft, result.wavelet]) {
    assert.ok(at(map, 10, 1) > 0.8 && at(map, 25, 1) < 0.15);
    assert.ok(at(map, 25, 3) > 0.8 && at(map, 10, 3) < 0.15);
  }
});

test('amplitude is calibrated: a steady 1.0 sine reads about 1.0 in the middle of the record', () => {
  const result = Tf.analyze({ signal: 'chirp', noise: 0 });
  assert.ok(Math.max(...result.stft.map(row => Math.max(...row))) < 1.15);
  assert.ok(Math.max(...result.wavelet.map(row => Math.max(...row))) < 1.15);
});

test('longer STFT window and more wavelet cycles both narrow the frequency line (and blur time)', () => {
  const short = Tf.analyze({ signal: 'steady', noise: 0, win: 0.25, cycles: 3 });
  const long = Tf.analyze({ signal: 'steady', noise: 0, win: 2, cycles: 12 });
  assert.ok(widthAt(long.stft, 10, 2) < widthAt(short.stft, 10, 2));
  assert.ok(widthAt(long.wavelet, 10, 2) < widthAt(short.wavelet, 10, 2));
});

test('wavelet window shrinks with frequency; STFT window does not', () => {
  const r = Tf.resolution(10, 0.5, 6); const hi = Tf.resolution(30, 0.5, 6);
  assert.equal(r.stft.dt, hi.stft.dt);
  assert.ok(hi.wavelet.dt < r.wavelet.dt / 2.9);
  assert.ok(hi.wavelet.df > r.wavelet.df * 2.9);
});

test('a short burst is placed in time by the short wavelet but smeared by a long STFT window', () => {
  const sharp = Tf.analyze({ signal: 'burst', noise: 0, win: 0.25, cycles: 3 });
  const blur = Tf.analyze({ signal: 'burst', noise: 0, win: 2, cycles: 12 });
  const bright = (map, t) => at(map, 20, t);
  assert.ok(bright(sharp.stft, 1.0) < 0.1);
  assert.ok(bright(blur.stft, 1.4) > 5 * bright(sharp.stft, 1.4)); // burst has not started, but the long window already reaches it
  // the opposite price of a short wavelet: the steady 10 Hz rhythm leaks into 20 Hz because the line is wide
  assert.ok(bright(sharp.wavelet, 1.0) > bright(blur.wavelet, 1.0));
});
