// The map on the home page: exercise -> body and brain -> emotion and cognition, with methods underneath.
// Topics, icons, article order and wording of the topics come from topics.js; this file only draws and switches them.
(function (root) {
  const NODES = ['exercise-physiology', 'hrv', 'eeg', 'exercise-emotion', 'exercise-cognition'];
  const BASE = ['statistics', 'ai-workflow', 'other'];
  const START = 'exercise-emotion';

  // [from, to, path on a wide screen (1000 x 420), path on a narrow screen (340 x 550)]
  const EDGES = [
    ['exercise-physiology', 'hrv', 'M130 190 C260 190 300 75 460 75', 'M170 60 C70 60 85 150 85 243'],
    ['exercise-physiology', 'eeg', 'M130 190 C260 190 300 285 460 285', 'M170 60 C270 60 255 150 255 243'],
    ['hrv', 'eeg', 'M460 75 L460 285', 'M85 243 L255 243'],
    ['hrv', 'exercise-emotion', 'M460 75 L850 75', 'M85 243 L85 426'],
    ['hrv', 'exercise-cognition', 'M460 75 C640 75 670 285 850 285', 'M85 243 C205 243 135 426 255 426'],
    ['eeg', 'exercise-emotion', 'M460 285 C640 285 670 75 850 75', 'M255 243 C135 243 205 426 85 426'],
    ['eeg', 'exercise-cognition', 'M460 285 L850 285', 'M255 243 L255 426'],
    ['exercise-emotion', 'exercise-cognition', 'M850 75 L850 285', 'M85 426 L255 426']
  ];

  const TEXT = {
    zh: {
      eyebrow: '一張圖看懂', title: '運動，怎麼影響情緒與認知？',
      lead: '運動先改變身體與大腦的狀態，再可能影響我們的感受、注意與判斷。點一個圖示，看那個主題的文章。',
      note: '線條是我在研究中想問的關係，不是已經證實的因果。',
      base: '支撐這些問題的方法與其他文章', group: '選擇主題', count: n => `${n} 篇`, list: '建議閱讀順序', page: '看主題頁 →'
    },
    en: {
      eyebrow: 'The big picture', title: 'How does exercise influence emotion and cognition?',
      lead: 'Exercise first changes the state of the body and the brain, which may then shape how we feel, attend and decide. Choose an icon to see the articles on that topic.',
      note: 'The lines are relationships I ask about in my research, not established causes.',
      base: 'Methods behind these questions, and other articles', group: 'Choose a topic', count: n => `${n} articles`, list: 'Suggested reading order', page: 'Open the topic page →'
    }
  };

  const topicOf = id => root.SiteTopics.TOPICS.find(topic => topic.id === id);

  function button(id, lang, isNode) {
    const topic = topicOf(id);
    const count = TEXT[lang].count(topic.articles.length);
    const name = isNode
      ? `<strong>${topic.short[lang]}</strong><small>${topic[lang]}<br>${count}</small>`
      : `<strong>${topic[lang]}</strong><small>${count}</small>`;
    return `<button type="button" class="${isNode ? `topic-node topic-node-${id}` : 'topic-base'}" data-topic="${id}" aria-pressed="${id === START}" aria-controls="topic-map-panel"><span class="topic-disc">${root.SiteTopics.icon(id)}</span><span class="topic-name">${name}</span></button>`;
  }

  function panel(id, lang, titleOf) {
    const topic = topicOf(id);
    const { TYPES } = root.SiteTopics;
    return `<header><h3>${topic[lang]}</h3><p>${topic.question[lang]} <a href="#/topic/${id}">${TEXT[lang].page}</a></p></header>
      <ol aria-label="${TEXT[lang].list}">${topic.articles.map(([post, type]) => `<li><a href="#/post/${post}"><span>${titleOf(post)}</span><small>${TYPES[type][lang]}</small></a></li>`).join('')}</ol>`;
  }

  const edges = (index, viewBox, name) => `<svg class="topic-edges topic-edges-${name}" viewBox="${viewBox}" preserveAspectRatio="none" aria-hidden="true" focusable="false">${EDGES.map(edge => `<path d="${edge[index]}" data-from="${edge[0]}" data-to="${edge[1]}"/>`).join('')}</svg>`;

  function render(lang, titleOf) {
    const text = TEXT[lang];
    return `<section class="topic-map" aria-labelledby="topic-map-title">
      <header class="topic-map-intro"><p>${text.eyebrow}</p><h2 id="topic-map-title">${text.title}</h2><span>${text.lead}</span></header>
      <div class="topic-map-card">
        <div role="group" aria-label="${text.group}">
          <div class="topic-map-stage">${edges(2, '0 0 1000 420', 'wide')}${edges(3, '0 0 340 550', 'narrow')}${NODES.map(id => button(id, lang, true)).join('')}</div>
          <p class="topic-map-note">${text.note}</p>
          <div class="topic-map-base"><p>${text.base}</p><div>${BASE.map(id => button(id, lang, false)).join('')}</div></div>
        </div>
        <div class="topic-map-panel" id="topic-map-panel" data-topic="${START}" aria-live="polite">${panel(START, lang, titleOf)}</div>
      </div>
    </section>`;
  }

  function mount(section, lang, titleOf) {
    if (!section) return;
    const buttons = [...section.querySelectorAll('button[data-topic]')];
    const paths = [...section.querySelectorAll('.topic-edges path')];
    const target = section.querySelector('.topic-map-panel');
    const mark = id => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.topic === id)));
      paths.forEach(path => path.classList.toggle('is-linked', path.dataset.from === id || path.dataset.to === id));
    };
    mark(START);
    buttons.forEach(item => item.addEventListener('click', () => {
      const id = item.dataset.topic;
      mark(id);
      target.dataset.topic = id;
      target.innerHTML = panel(id, lang, titleOf);
    }));
  }

  const api = { NODES, BASE, EDGES, render, mount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TopicMap = api;
})(typeof window !== 'undefined' ? window : globalThis);
