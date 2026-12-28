// The page of one topic (#/topic/<id>) and the grid of topics on the learning page.
// Which article belongs where, and in what order, comes from topics.js.
(function (root) {
  const GROUPS = {
    zh: {
      intro: ['入門', '先建立基本概念，知道這個主題在問什麼。'],
      method: ['量測與方法', '怎麼測量、怎麼分析，以及各有什麼限制。'],
      practice: ['實作', '實際做過的流程、遇到的問題和取捨。'],
      review: ['文獻導讀', '讀懂一篇研究：發現了什麼，又不能推論到哪裡。']
    },
    en: {
      intro: ['Introduction', 'Start with the basic concepts and what this topic is asking.'],
      method: ['Measures and methods', 'How things are measured and analysed, and the limits of each approach.'],
      practice: ['Hands-on', 'Workflows I have actually run, with their problems and trade-offs.'],
      review: ['Paper reading', 'What a study found, and what it cannot tell us.']
    }
  };

  const TEXT = {
    zh: {
      back: '← 所有主題', eyebrow: '主題', count: n => `${n} 篇文章`, start: '從第一篇開始 →',
      order: '左邊的號碼是建議閱讀順序。', tools: '互動工具', toolsLead: '在瀏覽器裡直接操作，資料不會上傳。',
      research: '和我研究的關係', researchLink: '看我的研究 →', others: '其他主題', open: '打開主題'
    },
    en: {
      back: '← All topics', eyebrow: 'Topic', count: n => `${n} articles`, start: 'Start with the first article →',
      order: 'The numbers on the left are the suggested reading order.', tools: 'Interactive tools', toolsLead: 'They run in your browser; no data are uploaded.',
      research: 'How this relates to my research', researchLink: 'See my research →', others: 'Other topics', open: 'Open topic'
    }
  };

  // Shown on the statistics page only: how the weekly course notes are made and where they come from
  const COURSE_NOTES = {
    zh: {
      title: '課程筆記怎麼整理',
      guide: [
        ['課前定位', '記下本週想回答的科學問題、estimand 與不理解的術語。'],
        ['課後重建', '不看講義先重述核心概念，再回到原始教材修正。'],
        ['雙層寫作', '以白話版建立直覺，專業版保留符號、假設與方法限制。'],
        ['研究轉譯', '把方法連回運動、EEG、HRV 或認知神經科學的研究問題。']
      ],
      source: '貝氏統計與因果推論的筆記，依據國立中央大學 NS5141 課程講義、課堂錄音、作業與 Peng Ding 的因果推論教材整理，只發布來源可查核的週次。NotebookLM 用於限定來源檢索；文章內容仍以原始教材查核，課程資料不公開。',
      notebook: '開啟私人 NotebookLM 資料庫 ↗'
    },
    en: {
      title: 'How the course notes are made',
      guide: [
        ['Frame', 'Write down the scientific question, estimand, and unfamiliar terms before class.'],
        ['Reconstruct', 'Explain the core ideas from memory, then correct them against the original sources.'],
        ['Write twice', 'Use a plain-language version for intuition and a professional version for notation and assumptions.'],
        ['Translate', 'Connect each method to exercise, EEG, HRV, or cognitive-neuroscience research.']
      ],
      source: 'The notes on Bayesian statistics and causal inference draw on NCU NS5141 slides, class recordings, assignments, and Peng Ding’s causal-inference text; only weeks with checkable sources are published. NotebookLM supports source-bounded retrieval; original materials remain the authority and are not republished.',
      notebook: 'Open the private NotebookLM collection ↗'
    }
  };
  const NOTEBOOK = 'https://notebook.google.com/notebook/2178d476-8149-4a30-a80b-76b9b1ef7cd6';

  // [{ title, lead, rows: [[article id, type, position]] }] - by type, or by the topic's own sections
  function groupsOf(topic, lang) {
    const rows = topic.articles.map(([id, type], index) => [id, type, index + 1]);
    if (topic.sections) {
      let from = 0;
      return topic.sections.map(section => {
        const part = rows.slice(from, from += section.size);
        return { title: section[lang][0], lead: section[lang][1], rows: part };
      });
    }
    return Object.entries(GROUPS[lang])
      .map(([type, [title, lead]]) => ({ title, lead, rows: rows.filter(row => row[1] === type) }))
      .filter(group => group.rows.length);
  }

  function render(topicId, lang, titleOf, descriptionOf) {
    const { TOPICS, TYPES, LABS, labHref, icon } = root.SiteTopics;
    const topic = TOPICS.find(item => item.id === topicId);
    if (!topic) return '';
    const text = TEXT[lang];
    const labs = [...new Set(topic.articles.flatMap(article => article[2] || []))];
    const sections = groupsOf(topic, lang).map((group, index) => `<section class="topic-section" aria-labelledby="topic-section-${index}">
        <header><h2 id="topic-section-${index}">${group.title}</h2><p>${group.lead}</p></header>
        <ol>${group.rows.map(([id, type, position]) => `<li><a href="#/post/${id}"><b>${String(position).padStart(2, '0')}</b><div><h3>${titleOf(id)}</h3><p>${descriptionOf(id)}</p></div>${topic.sections ? `<small>${TYPES[type][lang]}</small>` : ''}</a></li>`).join('')}</ol>
      </section>`).join('');
    const tools = labs.length ? `<section class="topic-section" aria-labelledby="topic-tools"><header><h2 id="topic-tools">${text.tools}</h2><p>${text.toolsLead}</p></header>
        <div class="topic-tools">${labs.map(lab => `<a href="${labHref(lab)}">${LABS[lab][lang]}<span aria-hidden="true">→</span></a>`).join('')}</div></section>` : '';
    const notes = COURSE_NOTES[lang];
    const course = topicId === 'statistics' ? `<section class="topic-section" aria-labelledby="topic-course"><header><h2 id="topic-course">${notes.title}</h2></header>
        <div><dl class="topic-course">${notes.guide.map(([name, what]) => `<div><dt>${name}</dt><dd>${what}</dd></div>`).join('')}</dl><p class="topic-course-source">${notes.source} <a href="${NOTEBOOK}" target="_blank" rel="noopener noreferrer">${notes.notebook}</a></p></div></section>` : '';
    return `<div class="page-shell topic-page" data-topic="${topicId}">
      <a class="back-link" href="#/learning">${text.back}</a>
      <header class="topic-hero"><span class="topic-disc">${icon(topicId)}</span><div><p>${text.eyebrow} · ${text.count(topic.articles.length)}</p><h1>${topic[lang]}</h1><p class="topic-question">${topic.question[lang]}</p><a href="#/post/${topic.articles[0][0]}">${text.start}</a></div></header>
      <p class="topic-order">${text.order}</p>
      ${sections}${tools}${course}
      <aside class="topic-research"><h2>${text.research}</h2><p>${topic.research[lang]}</p><a href="#/research">${text.researchLink}</a></aside>
      <nav class="topic-others" aria-label="${text.others}"><h2>${text.others}</h2><div>${TOPICS.filter(item => item !== topic).map(item => `<a href="#/topic/${item.id}" data-topic="${item.id}">${icon(item.id)}${item[lang]}</a>`).join('')}</div></nav>
    </div>`;
  }

  function grid(lang) {
    const { TOPICS, icon } = root.SiteTopics;
    const text = TEXT[lang];
    return `<div class="topic-grid">${TOPICS.map(topic => `<a href="#/topic/${topic.id}" data-topic="${topic.id}"><span class="topic-disc">${icon(topic.id)}</span><div><h3>${topic[lang]}</h3><p>${topic.question[lang]}</p><small>${text.count(topic.articles.length)} · ${text.open} →</small></div></a>`).join('')}</div>`;
  }

  const api = { render, grid, groupsOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TopicPage = api;
})(typeof window !== 'undefined' ? window : globalThis);
