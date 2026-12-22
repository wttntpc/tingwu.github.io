const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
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
      assert.match(html, /<div data-lh-explorer><\/div>/);
      assert.match(html, /假設數字|hypothetical|illustrative/i);
      assert.equal(new Set(html.match(/https:\/\/doi\.org\/[^"]+/g)).size, 5);
    }
  });
}

test('controllability explorer updates the probability difference and both sets of cells', () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  const widget = source.slice(source.indexOf('function mountControllabilityExplorer('), source.indexOf('async function renderPost(id)'));
  const mount = vm.runInNewContext(widget + '\nmountControllabilityExplorer');
  function mockScenario(valueAsNumber) {
    const slider = {
      valueAsNumber,
      setAttribute(key, value) { this[key] = value; },
      addEventListener(name, callback) { this[name] = callback; }
    };
    const count = {};
    const cells = Array.from({ length: 10 }, () => ({ classList: { toggle(_, filled) { this.filled = filled; } } }));
    return {
      slider, cells,
      querySelector: selector => selector === 'input' ? slider : count,
      querySelectorAll: () => cells
    };
  }
  for (const language of ['zh', 'en']) {
    const scenarios = [mockScenario(8), mockScenario(2)];
    const delta = {};
    const interpretation = {};
    const root = {
      querySelectorAll: () => scenarios,
      querySelector: selector => selector.endsWith('strong') ? delta : interpretation
    };
    mount(root, language);
    assert.match(root.innerHTML, /role="status"/);
    assert.equal((root.innerHTML.match(/<input type="range"/g) || []).length, 2);
    const cases = [[8, 2, '+60'], [5, 5, '0'], [1, 9, '−80'], [10, 0, '+100']];
    const interpretations = new Set();
    for (const [pressed, notPressed, expectedDelta] of cases) {
      [pressed, notPressed].forEach((value, index) => { scenarios[index].slider.valueAsNumber = value; });
      scenarios[0].slider.input();
      assert.equal(delta.textContent.split('：').pop().match(/[+−]?\d+/)[0], expectedDelta);
      assert.equal(scenarios[0].cells.filter(cell => cell.classList.filled).length, pressed);
      assert.equal(scenarios[1].cells.filter(cell => cell.classList.filled).length, notPressed);
      assert.match(scenarios[0].slider['aria-valuetext'], new RegExp('^' + pressed));
      interpretations.add(interpretation.textContent);
    }
    assert.equal(interpretations.size, 3);
  }
});
