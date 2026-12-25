const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../hrv-lab.js');

const approx = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} ${a} vs ${b} (±${tol})`);

test('time-domain statistics follow their definitions on a small hand-checked series', () => {
  const td = H.timeDomain([800, 850, 790, 900, 810]);
  approx(td.meanRR, 830, 1e-9, 'mean');
  approx(td.meanHR, 60000 / 830, 1e-9, 'HR');
  approx(td.sdnn, Math.sqrt((900 + 400 + 1600 + 4900 + 400) / 4), 1e-9, 'SDNN uses n-1');
  approx(td.rmssd, Math.sqrt((2500 + 3600 + 12100 + 8100) / 4), 1e-9, 'RMSSD');
  approx(td.pnn50, 75, 1e-9, 'three of four differences exceed 50 ms (60, 110 and 90)');
});

test('Poincare SD1 equals RMSSD / sqrt(2) up to the mean difference, and SD2 completes the SDNN identity', () => {
  const r = H.analyze({ noise: 12 });
  approx(r.poincare.sd1, r.time.rmssd / Math.SQRT2, 0.02 * r.time.rmssd, 'SD1');
  approx(r.poincare.sd1 ** 2 + r.poincare.sd2 ** 2, 2 * r.time.sdnn ** 2, 1e-6, 'SD1^2 + SD2^2 = 2 SDNN^2');
  assert.equal(r.poincare.x.length, r.rr.length - 1);
});

test('the spectrum conserves variance and puts the breathing peak where breathing is', () => {
  const r = H.analyze({ hr: 65, breath: 15, rsa: 40, slow: 0, noise: 0 });
  approx(r.spectrum.peakHz, 0.25, 0.015, 'peak at 15 breaths/min = 0.25 Hz');
  approx(r.spectrum.hf, 40 ** 2 / 2, 0.2 * (40 ** 2 / 2), 'sine of amplitude A carries A^2/2 ms^2');
  const total = r.spectrum.psd.reduce((s, v) => s + v * 0.0025, 0);
  approx(total, r.spectrum.variance, 0.15 * r.spectrum.variance, 'integrated spectrum is about the variance');
  assert.ok(r.spectrum.hf > 10 * r.spectrum.lf, 'almost all power is in HF');
});

test('slow breathing moves the peak into the LF band, so LF/HF jumps although nothing "became sympathetic"', () => {
  const fast = H.analyze({ breath: 15, rsa: 40, slow: 0, noise: 0 });
  const slow = H.analyze({ breath: 6, rsa: 40, slow: 0, noise: 0 });
  approx(slow.spectrum.peakHz, 0.1, 0.02, 'peak at 6 breaths/min = 0.1 Hz');
  assert.ok(fast.spectrum.lfhf < 0.2 && slow.spectrum.lfhf > 5, `LF/HF ${fast.spectrum.lfhf} -> ${slow.spectrum.lfhf}`);
  assert.ok(slow.time.rmssd < 0.8 * fast.time.rmssd, 'the same swing amplitude gives a lower RMSSD at slower breathing (fewer large steps per minute)');
});

test('missed beats inflate every beat-to-beat number and the simple correction brings them back', () => {
  const clean = H.analyze({});
  const bad = H.analyze({ artifact: 'missed' });
  const fixed = H.analyze({ artifact: 'missed', correct: true });
  assert.equal(bad.injected.length, 3);
  assert.ok(bad.time.rmssd > 1.5 * clean.time.rmssd && bad.time.sdnn > 1.5 * clean.time.sdnn, 'inflated');
  approx(fixed.time.rmssd, clean.time.rmssd, 0.15 * clean.time.rmssd, 'corrected RMSSD');
  approx(fixed.time.sdnn, clean.time.sdnn, 0.15 * clean.time.sdnn, 'corrected SDNN');
  assert.ok(fixed.flagged.length >= 3 && fixed.flagged.length <= 6);
  const ectopic = H.analyze({ artifact: 'ectopic' });
  assert.equal(ectopic.injected.length, 6);
  assert.ok(ectopic.time.rmssd > 1.5 * clean.time.rmssd);
  assert.ok(H.analyze({ artifact: 'ectopic', correct: true }).time.rmssd < 1.2 * clean.time.rmssd);
});

test('the correction does nothing to a clean recording at the default settings', () => {
  const r = H.analyze({ correct: true });
  assert.equal(r.flagged.length, 0);
  assert.deepEqual(r.rr, r.raw);
});

test('results are deterministic and parameters are clamped to their limits', () => {
  assert.deepEqual(H.analyze({}).time, H.analyze({}).time);
  const p = H.normalizeParams({ hr: 500, breath: -3, rsa: 'x', artifact: 'bogus', correct: 1 });
  assert.deepEqual([p.hr, p.breath, p.rsa, p.artifact, p.correct], [100, 6, 0, 'none', true]);
  const r = H.analyze({});
  approx(r.times[r.times.length - 1], H.DURATION, 2, 'about five minutes of beats');
});
