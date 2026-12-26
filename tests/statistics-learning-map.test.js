const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const posts = JSON.parse(fs.readFileSync(path.join(root, 'posts.json'), 'utf8'));

const { TOPICS } = require('../topics.js');
const statistics = TOPICS.find(topic => topic.id === 'statistics');

test('the former statistics map and article categories still open the closest page', () => {
  assert.match(app, /path === '\/learning\/statistics'\) return location\.replace\('#\/topic\/statistics'\)/);
  assert.match(app, /OLD_CATEGORIES = \{ 'data-analysis': 'statistics', 'ai-tools': 'ai-workflow' \}/);
});

test('the statistics topic is split into parts that cover every article once', () => {
  assert.equal(statistics.sections.reduce((sum, section) => sum + section.size, 0), statistics.articles.length);
  for (const section of statistics.sections) assert.ok(section.zh.length === 2 && section.en.length === 2);
});

test('the weekly course notes close the statistics topic in chronological order', () => {
  const last = statistics.sections.at(-1);
  assert.match(last.zh[0], /貝氏統計與因果推論/);
  const ids = statistics.articles.slice(-last.size).map(article => article[0]);
  assert.deepEqual(ids, [1, 2, 3, 4, 5, 6].map(week => `bayesian-causal-inference-week-0${week}`));
  const dates = ids.map(id => posts.find(post => post.id === id).date);
  assert.deepEqual(dates, [...dates].sort());
});

test('each source-supported class week has a discoverable article', () => {
  const expected = [
    'bayesian-causal-inference-week-01',
    'bayesian-causal-inference-week-02',
    'bayesian-causal-inference-week-03',
    'bayesian-causal-inference-week-04',
    'bayesian-causal-inference-week-05',
    'bayesian-causal-inference-week-06'
  ];

  for (const id of expected) {
    assert.ok(posts.some(post => post.id === id), `missing metadata for ${id}`);
    const source = fs.readFileSync(path.join(root, 'posts', `${id}.md`), 'utf8');
    assert.match(source, /<!-- SIMPLE -->/);
    assert.match(source, /<!-- PROFESSIONAL -->/);
    assert.match(source, /課程來源|Sources/);
  }
});
