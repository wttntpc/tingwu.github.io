const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { marked } = require('../tools/vendor/marked.min.js');

for (const language of ['zh', 'en']) {
  test('learned helplessness visuals and sources render in both reading levels: ' + language, () => {
    const name = language === 'en' ? 'learned-helplessness.en.md' : 'learned-helplessness.md';
    const source = fs.readFileSync(path.join(__dirname, '..', 'posts', name), 'utf8');
    const levels = source.split(/<!-- (?:SIMPLE|PROFESSIONAL) -->/).slice(1);
    assert.equal(levels.length, 2);
    for (const level of levels) {
      const html = marked.parse(level);
      assert.match(html, /<figure class="lh-figure">[\s\S]+<figcaption>[\s\S]+<\/figure>/);
      assert.equal((html.match(/class="lh-row"/g) || []).length, 3);
      assert.match(html, /class="lh-formula"/);
      assert.match(html, /class="lh-example"/);
      assert.match(html, /假設數字|hypothetical|illustrative/i);
      assert.equal(new Set(html.match(/https:\/\/doi\.org\/[^"]+/g)).size, 5);
    }
  });
}
