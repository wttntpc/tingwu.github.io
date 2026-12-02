const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');

test('the profile photo has a lightweight static fallback and draggable enhancement', () => {
  const match = app.match(/const PROFILE_PHOTO = '([^']+)';/);
  assert.ok(match, 'PROFILE_PHOTO is set');
  const file = path.join(root, match[1]);
  assert.ok(fs.existsSync(file), 'profile photo exists');
  const head = fs.readFileSync(file).subarray(0, 32);
  assert.equal(head.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(head.subarray(8, 12).toString('ascii'), 'WEBP');
  assert.ok(fs.statSync(file).size < 200 * 1024, 'profile photo stays small');
  assert.match(app, /<img src="\$\{PROFILE_PHOTO\}" width="800" height="854"/);
  assert.match(app, /window\.FaceSquishUI\.mount/);
  assert.match(app, /拖曳看看/);
  assert.match(app, /direction keys|方向鍵/);
});

test('the selected photo interaction is loaded without restoring other decorative scripts', () => {
  for (const file of ['face-squish.js', 'face-squish-ui.js']) {
    assert.equal(fs.existsSync(path.join(root, file)), true, `${file} should exist`);
    assert.match(html, new RegExp(file.replace('.', '\\.')));
  }
  for (const file of ['chip-physics.js', 'home-delight.js']) {
    assert.equal(fs.existsSync(path.join(root, file)), false, `${file} should be removed`);
    assert.doesNotMatch(html, new RegExp(file.replace('.', '\\.')));
  }
});

test('mobile navigation supports focus return, Escape and localized labels', () => {
  assert.match(html, /aria-controls="nav-panel"/);
  assert.match(app, /event\.key === 'Escape'/);
  assert.match(app, /menuToggle\?\.focus\(\)/);
  assert.match(app, /主要導覽/);
  assert.match(css, /max-height: calc\(100dvh - 64px\)/);
  assert.match(css, /overscroll-behavior: contain/);
});

test('article dates are localized and articles keep Writing navigation active', () => {
  assert.match(app, /new Intl\.DateTimeFormat/);
  assert.match(app, /rawPath\.startsWith\('\/post\/'\) \? '\/blog'/);
  assert.match(app, /<time datetime="\$\{post\.date\}">/);
});

test('important mobile actions meet the 44px target size', () => {
  assert.match(css, /\.share-link \{ min-height: 44px;/);
  assert.match(css, /\.home-project-actions a \{ min-height: 44px;/);
});
