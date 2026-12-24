const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const UI = require('../hhsa-steps-ui.js');

const root = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'hhsa-demo-data.json'), 'utf8'));
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('precomputed data holds the signal, both carriers and a map whose strongest cell is the set pair', () => {
  assert.equal(data.t.length, data.signal.length);
  const hz = UI.carriers(data).map(i => Math.round(i.fc));
  assert.deepEqual(hz, [25, 10]);
  const { fc, fam, grid } = data.holo; let best = { v: -1, r: 0, c: 0 };
  grid.forEach((row, r) => row.forEach((v, c) => { if (v > best.v) best = { v, r, c }; }));
  assert.ok(Math.abs(fc[best.c] - 10) <= 0.5 && Math.abs(fam[best.r] - 1) <= 0.3, 'strongest cell is near (10 Hz, 1 Hz)');
  const near = (f, a) => { let m = 0; grid.forEach((row, r) => row.forEach((v, c) => { if (Math.abs(fc[c] - f) <= 0.5 && Math.abs(fam[r] - a) <= 0.3) m = Math.max(m, v); })); return m; };
  assert.ok(near(25, 3) > 0.1 * best.v, 'the 25 Hz / 3 Hz pair is clearly present');
});

test('only plausible AM components are kept: slow enough relative to the carrier and with several cycles', () => {
  for (const a of data.amComponents) {
    const imf = data.imfs.find(i => i.index === a.imf);
    assert.ok(a.fam >= 4 / data.meta.duration && a.fam < 0.5 * imf.fc);
  }
});

test('every step renders in both languages; step 5 has FFT and the map with the answer markers', () => {
  for (const lang of ['zh', 'en']) {
    for (let step = 1; step <= 5; step += 1) {
      const markup = UI.buildStepsMarkup(lang, data, { step });
      assert.match(markup, /data-hs-step="5"/);
      assert.match(markup, /<svg/);
    }
    const last = UI.buildStepsMarkup(lang, data, { step: 5 });
    assert.match(last, /data-hs-map/);
    assert.equal((last.match(/class="hs-truth"/g) || []).length, 2);
    assert.match(last, /class="tf-line tf-line-fft"/);
  }
});

test('copy is parallel in both languages and states that this is a simplified synthetic illustration', () => {
  assert.deepEqual(Object.keys(UI.copy.zh).sort(), Object.keys(UI.copy.en).sort());
  assert.equal(UI.copy.zh.steps.length, 5);
  assert.equal(UI.copy.en.steps.length, 5);
  assert.match(UI.copy.zh.caveat, /HHSA/); assert.match(UI.copy.en.caveat, /not the HHSA toolbox/);
});

test('the lab is routed and its script and data are shipped', () => {
  assert.match(app, /path === '\/lab\/hhsa-steps'\) await window\.HhsaStepsUI\.renderHhsaSteps/);
  assert.match(html, /hhsa-steps-ui\.js\?v=/);
  assert.ok(fs.existsSync(path.join(root, 'tools', 'make-hhsa-demo-data.py')));
});
