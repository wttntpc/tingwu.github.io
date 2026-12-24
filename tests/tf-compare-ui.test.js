const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const UI = require('../tf-compare-ui.js');

const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('markup renders in both languages with real axes, two maps and a resolution table', () => {
  for (const lang of ['zh', 'en']) {
    const markup = UI.buildTfMarkup(lang, {});
    assert.equal((markup.match(/data-tf-map=/g) || []).length, 2);
    assert.match(markup, /class="tf-table"/);
    assert.equal((markup.match(/data-tf-signal=/g) || []).length, 4);
    for (const label of Object.values(UI.copy[lang].axis)) assert.ok(markup.includes(label), `${lang} axis label ${label}`);
    assert.match(markup, /href="#\/post\/fft-wavelet-eeg-time-frequency"/);
  }
});

test('Chinese and English copy have the same structure', () => {
  assert.deepEqual(Object.keys(UI.copy.zh).sort(), Object.keys(UI.copy.en).sort());
  assert.equal(UI.copy.zh.signals.length, UI.copy.en.signals.length);
  assert.equal(UI.copy.zh.can.length, UI.copy.en.can.length);
  assert.equal(UI.copy.zh.cannot.length, UI.copy.en.cannot.length);
});

test('the demo states what it is not and keeps data in the browser', () => {
  for (const lang of ['zh', 'en']) {
    assert.match(UI.copy[lang].caveat, /EEG/);
    assert.ok(UI.copy[lang].privacy.length > 10);
  }
});

test('the lab is routed and its scripts are loaded', () => {
  assert.match(app, /path === '\/lab\/fft-wavelet'\) window\.TfCompareUI\.renderTfCompare/);
  assert.match(html, /tf-compare\.js\?v=/);
  assert.match(html, /tf-compare-ui\.js\?v=/);
});
