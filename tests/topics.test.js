const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const topics = require('../topics.js');
const { buildAll } = require('../tools/build-static.js');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const posts = JSON.parse(read('posts.json'));
const listed = topics.TOPICS.flatMap(topic => topic.articles.map(article => article[0]));

test('every article has exactly one topic, and topics.js lists no unknown article (edit: topics.js)', () => {
  assert.deepEqual([...listed].sort(), posts.map(post => post.id).sort());
});

test('every article uses a known type and only links interactive tools that exist', () => {
  const app = read('app.js');
  for (const topic of topics.TOPICS) {
    assert.ok(topic.zh && topic.en, topic.id);
    for (const [id, type, labs = []] of topic.articles) {
      assert.ok(topics.TYPES[type], `${id}: unknown type ${type}`);
      for (const lab of labs) {
        assert.ok(topics.LABS[lab], `${id}: unknown tool ${lab}`);
        const { post } = topics.LABS[lab];
        if (post) assert.match(read(`posts/${post}.md`), /-demo"/, `${post} has no task in it`);
        else assert.ok(app.includes(`path === '/lab/${lab}'`), `${lab} has no route in app.js`);
      }
    }
  }
});

test('previous and next stay inside the topic and point back at each other', () => {
  for (const topic of topics.TOPICS) {
    const ids = topic.articles.map(article => article[0]);
    assert.equal(topics.find(ids[0]).prev, null);
    assert.equal(topics.find(ids.at(-1)).next, null);
    for (let i = 1; i < ids.length; i++) {
      assert.equal(topics.find(ids[i]).prev, ids[i - 1]);
      assert.equal(topics.find(ids[i - 1]).next, ids[i]);
    }
  }
});

test('the block under an article escapes titles, and an unlisted article gets nothing', () => {
  const html = topics.footer('what-does-scalp-eeg-measure', 'en', () => 'A <b> & "c"', id => `#/post/${id}`);
  assert.match(html, /EEG and signal analysis/);
  assert.match(html, /Article 2 of 6/);
  assert.match(html, /rel="prev" href="#\/post\/eeg-learning-map"/);
  assert.match(html, /A &lt;b&gt; &amp; &quot;c&quot;/);
  assert.equal(topics.footer('publications', 'zh', String, String), '');
  assert.equal(topics.label('publications', 'zh'), '');
});

test('pre-rendered pages show the topic and type and link to the neighbouring article pages', () => {
  const files = buildAll();
  for (const post of posts) {
    const html = files.get(`p/${post.id}/index.html`);
    const { prev, next } = topics.find(post.id);
    assert.ok(html.includes(`<div class="post-meta">${topics.badge(post.id, 'zh', true)} · ${post.date}</div>`), `${post.id}: label`);
    for (const id of [prev, next].filter(Boolean)) assert.ok(html.includes(`href="p/${id}/"`), `${post.id}: link to ${id}`);
  }
});

test('index.html and 404.html load topics.js and topic-map.js before app.js', () => {
  for (const file of ['index.html', '404.html']) {
    const html = read(file);
    const at = html.indexOf('src="topics.js?v=');
    const map = html.indexOf('src="topic-map.js?v=');
    assert.ok(at > 0 && at < map && map < html.indexOf('src="app.js?v='), file);
  }
});

test('the home map reaches every topic once, and every topic has a drawing and bilingual wording', () => {
  const map = require('../topic-map.js');
  assert.deepEqual([...map.NODES, ...map.BASE].sort(), topics.TOPICS.map(topic => topic.id).sort());
  for (const [from, to] of map.EDGES) assert.ok(map.NODES.includes(from) && map.NODES.includes(to), `${from} -> ${to}`);
  for (const topic of topics.TOPICS) {
    assert.ok(topics.ICONS[topic.id], `${topic.id}: drawing`);
    for (const field of ['short', 'question']) {
      assert.ok(topic[field].zh && topic[field].en, `${topic.id}: ${field}`);
      assert.doesNotMatch(topic[field].en, /[㐀-鿿]/);
    }
  }
});
