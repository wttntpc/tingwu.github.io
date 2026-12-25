const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const UI = require('../hrv-lab-ui.js');
const H = require('../hrv-lab.js');

const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('markup renders in both languages with real axes, the three views and four situations', () => {
  for (const lang of ['zh', 'en']) {
    const markup = UI.buildHrvMarkup(lang, {});
    assert.equal((markup.match(/data-hrv-preset=/g) || []).length, 4);
    assert.equal((markup.match(/data-hrv-artifact=/g) || []).length, 3);
    assert.equal((markup.match(/class="hhsa-chart/g) || []).length, 3);
    assert.equal((markup.match(/class="hrv-stat"/g) || []).length, 6);
    for (const label of Object.values(UI.copy[lang].axis)) assert.ok(markup.includes(label), `${lang} axis label ${label}`);
    assert.match(markup, /<ellipse/);
    assert.match(markup, /href="#\/post\/hrv-learning-map"/);
  }
});

test('Chinese and English copy have the same structure', () => {
  assert.deepEqual(Object.keys(UI.copy.zh).sort(), Object.keys(UI.copy.en).sort());
  for (const key of ['presets', 'artifacts', 'stats', 'can', 'cannot', 'readingPosts', 'poincStats', 'freqHead']) assert.equal(UI.copy.zh[key].length, UI.copy.en[key].length, key);
  assert.deepEqual(Object.keys(UI.copy.zh.axis).sort(), Object.keys(UI.copy.en.axis).sort());
});

test('the demo says it is simulated, gives no norms, and keeps data in the browser', () => {
  assert.match(UI.copy.zh.caveat, /模擬/); assert.match(UI.copy.zh.caveat, /不是任何人的真實資料/);
  assert.match(UI.copy.en.caveat, /simulated/); assert.match(UI.copy.en.caveat, /nobody’s real data/);
  assert.match(UI.copy.zh.cannot.join(''), /LF\/HF 不是交感／副交感平衡/); assert.match(UI.copy.en.cannot.join(''), /does not measure sympathovagal balance/);
  assert.match(UI.copy.zh.privacy, /沒有任何資料被上傳/); assert.match(UI.copy.en.privacy, /Nothing is uploaded/);
});

test('every preset is valid, and the four situations tell the story the copy claims', () => {
  const r = Object.fromEntries(Object.keys(UI.PRESETS).map(k => [k, H.analyze(UI.PRESETS[k])]));
  for (const k of Object.keys(UI.PRESETS)) assert.deepEqual(H.normalizeParams(UI.PRESETS[k]), UI.PRESETS[k], k);
  assert.ok(r.natural.spectrum.hf > r.natural.spectrum.lf, 'baseline is HF-dominated');
  assert.ok(r.slow.spectrum.lf > r.slow.spectrum.hf && r.slow.time.rmssd < r.natural.time.rmssd, 'slow breathing: LF-dominated and lower RMSSD');
  assert.ok(r.missed.time.rmssd > 2 * r.natural.time.rmssd, 'missed beats inflate RMSSD');
  assert.ok(Math.abs(r.fixed.time.rmssd - r.natural.time.rmssd) < 0.1 * r.natural.time.rmssd && r.fixed.flagged.length === 3, 'correction restores it');
});

test('references are complete APA entries with DOI links', () => {
  assert.equal(UI.REFS.length, 6);
  for (const ref of UI.REFS) { assert.match(ref, /\(\d{4}\)\./); assert.match(ref, /href="https:\/\/doi\.org\/10\./); }
});

test('axis helper returns round ticks that cover the data', () => {
  const ax = UI.niceAxis(603, 1187, 5);
  assert.ok(ax.lo <= 603 && ax.hi >= 1187 && ax.ticks.length <= 8);
  assert.ok(ax.ticks.every(v => v % 100 === 0 || v % 200 === 0));
});

test('the lab is routed and its scripts are loaded', () => {
  assert.match(app, /path === '\/lab\/hrv'\) window\.HrvLabUI\.renderHrvLab/);
  assert.match(html, /hrv-lab\.js\?v=/); assert.match(html, /hrv-lab-ui\.js\?v=/);
  assert.ok(html.indexOf('hrv-lab.js') < html.indexOf('hrv-lab-ui.js'));
});
