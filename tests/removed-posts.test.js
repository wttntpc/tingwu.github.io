const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const retired = ['first-ai-code', 'vibe-coding-cybersecurity-basics'];

test('the two retired AI articles are absent from every public surface', () => {
  const registry = fs.readFileSync(path.join(root, 'posts.json'), 'utf8');
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  const feed = fs.readFileSync(path.join(root, 'feed.xml'), 'utf8');

  for (const id of retired) {
    for (const text of [registry, app, sitemap, feed]) assert.ok(!text.includes(id), `${id} remains in a public index`);
    assert.equal(fs.existsSync(path.join(root, 'posts', `${id}.md`)), false, `${id} source remains`);
    assert.equal(fs.existsSync(path.join(root, 'p', id, 'index.html')), false, `${id} static page remains`);
    assert.equal(fs.existsSync(path.join(root, 'og', `${id}.png`)), false, `${id} share image remains`);
  }
});
