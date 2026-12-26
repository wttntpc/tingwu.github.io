const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// topic-page.js reads the topics from the page's global scope
globalThis.SiteTopics = require('../topics.js');
const { render, grid } = require('../topic-page.js');
const { TOPICS } = globalThis.SiteTopics;
const app = fs.readFileSync(path.join(path.resolve(__dirname, '..'), 'app.js'), 'utf8');

test('every topic page lists each of its articles once and states how it relates to the research', () => {
  for (const lang of ['zh', 'en']) {
    for (const topic of TOPICS) {
      const html = render(topic.id, lang, id => id, () => '');
      const listed = [...html.matchAll(/<li><a href="#\/post\/([^"]+)"/g)].map(match => match[1]);
      assert.deepEqual([...listed].sort(), topic.articles.map(article => article[0]).sort(), `${topic.id} (${lang})`);
      assert.ok(html.includes(topic.research[lang]), topic.id);
      for (const other of TOPICS) assert.equal(html.includes(`href="#/topic/${other.id}"`), other !== topic);
      if (lang === 'en') assert.doesNotMatch(html, /[㐀-鿿]/, topic.id);
    }
  }
});

test('an unknown topic renders nothing, so the app can show its not-found message', () => {
  assert.equal(render('no-such-topic', 'zh', String, String), '');
});

test('the learning page links to every topic page', () => {
  for (const topic of TOPICS) assert.ok(grid('zh').includes(`href="#/topic/${topic.id}"`));
  assert.match(app, /path\.startsWith\('\/topic\/'\)/);
});

test('topic pages keep unpublished study-design details out', () => {
  assert.doesNotMatch(JSON.stringify(TOPICS.map(topic => [topic.question, topic.research])), /RQ[0-9]|crossover|SSRT|VO₂peak|受試者人數|假設一/i);
});

test('diagrams are drawn only in the visible reading level, and again when the level changes', () => {
  assert.match(app, /filter\(node => !node\.closest\('\[hidden\]'\)\)/);
  assert.match(app, /content\.hidden = [^\n]*\n\s*renderMermaidNodes\('\.markdown-body \.mermaid'\);/);
  assert.match(app, /code\.language-mermaid/);
});
