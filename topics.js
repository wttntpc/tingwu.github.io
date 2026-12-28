// The one place that says which topic and type every article belongs to, and in what order to read them.
//
// - `articles` is the reading order inside a topic. The previous / next links under an article follow this order,
//   so to move an article, move its line. Dates do not matter here.
// - Each line is [article id, type, related interactive tools (optional)].
// - Every article in posts.json must appear exactly once (tests/topics.test.js checks this).
//
// Used by app.js in the browser and by tools/build-static.js in Node.
(function (root) {
  const TYPES = {
    intro: { zh: '入門', en: 'Introduction' },
    method: { zh: '方法', en: 'Methods' },
    review: { zh: '文獻導讀', en: 'Paper reading' },
    practice: { zh: '實作', en: 'Hands-on' }
  };

  const LABS = {
    'emotion-gonogo': { zh: '情緒臉孔 Go/No-Go', en: 'Emotional-face Go/No-Go' },
    'face-judgment': { zh: '表情判斷曲線', en: 'Facial-expression judgment curve' },
    posner: { zh: 'Posner 空間提示作業', en: 'Posner spatial cueing task' },
    'fft-wavelet': { zh: 'FFT、短時傅立葉與小波', en: 'FFT, short-time Fourier and wavelets' },
    hhsa: { zh: '振幅調變與包絡', en: 'Amplitude modulation and the envelope' },
    'hhsa-steps': { zh: 'HHSA 一步一步來', en: 'HHSA step by step' },
    hrv: { zh: 'HRV 指標怎麼來', en: 'Where HRV numbers come from' },
    // short tasks that run inside an article instead of on a page of their own
    reaction: { zh: '瞬間移動作業', en: 'Teleportation reaction-time task', post: 'teleportation-reaction-time-task' },
    conflict: { zh: '方向感作業', en: 'Conflict task', post: 'conflict-inhibitory-control-task' },
    cardsort: { zh: '圖卡分類作業', en: 'Card sort task', post: 'cardsort-cognitive-flexibility-task' },
    seqclick: { zh: '順向點擊作業', en: 'Sequence clicking task', post: 'seqclick-working-memory-span-task' }
  };
  const labHref = lab => LABS[lab].post ? `#/post/${LABS[lab].post}/task` : `#/lab/${lab}`;

  const TOPICS = [
    {
      id: 'exercise-emotion', zh: '運動與情緒', en: 'Exercise and emotion',
      short: { zh: '情緒', en: 'Emotion' },
      question: { zh: '情緒從哪裡來？運動之後，我們感受情緒和看懂表情的方式會改變嗎？', en: 'Where do emotions come from? After exercise, do we feel emotions and read faces differently?' },
      research: { zh: '「運動如何改變我們處理與調節情緒的方式？」是我最想回答的問題之一。這裡先分清楚情緒、心情與情感，再看現有研究能說到哪裡。', en: '“How does exercise change the way we process and regulate emotion?” is one of the questions I most want to answer. These articles first separate emotion, mood and affect, and then look at how far the current evidence goes.' },
      articles: [
        ['exercise-emotion-learning-map', 'intro', ['face-judgment']],
        ['emotion-popular-science-primer', 'intro', ['face-judgment']],
        ['emotion-theories-exercise', 'intro'],
        ['ambiguous-faces-interpretation-bias', 'method', ['face-judgment']],
        ['emotion-regulation-conflict-dynamics', 'method'],
        ['learned-helplessness', 'intro'],
        ['exercise-positivity-bias-meg', 'review'],
        ['exercise-intensity-emotional-faces-fmri', 'review', ['face-judgment']],
        ['acute-exercise-implicit-emotion-flanker-erp', 'review'],
        ['outdoor-hiking-health-mind-review', 'review']
      ]
    },
    {
      id: 'exercise-cognition', zh: '運動、體適能與認知', en: 'Exercise, fitness and cognition',
      short: { zh: '認知', en: 'Cognition' },
      question: { zh: '注意、抑制與記憶怎麼測量？它們和運動、體適能有什麼關係？', en: 'How are attention, inhibition and memory measured, and how do they relate to exercise and fitness?' },
      research: { zh: '我發表過的研究，包括阻力運動、身體活動與高齡者的執行功能。這裡的作業介紹，說明「執行功能」實際上是怎麼測量的。', en: 'My published work includes resistance exercise, physical activity and executive function in older adults. The task articles here show how executive function is actually measured.' },
      articles: [
        ['cognitive-neuroscience-learning-map', 'intro', ['posner']],
        ['research-update-1', 'intro'],
        ['teleportation-reaction-time-task', 'method', ['reaction']],
        ['conflict-inhibitory-control-task', 'method', ['conflict']],
        ['emotional-selective-stop-signal-task', 'method', ['emotion-gonogo']],
        ['cardsort-cognitive-flexibility-task', 'method', ['cardsort']],
        ['seqclick-working-memory-span-task', 'method', ['seqclick']],
        ['pathend-spatial-working-memory-task', 'method'],
        ['self-control-life-course-dunedin', 'review']
      ]
    },
    {
      id: 'eeg', zh: 'EEG 與訊號分析', en: 'EEG and signal analysis',
      short: { zh: '大腦', en: 'Brain' },
      question: { zh: '頭皮上微小的電位差，怎麼變成可以解讀的大腦訊號？', en: 'How do tiny voltage differences on the scalp become brain signals we can interpret?' },
      research: { zh: '我用 EEG 了解大腦如何回應運動並從中恢復。先懂得訊號的來源與限制，才不會過度解讀。', en: 'I use EEG to understand how the brain responds to exercise and recovers from it. Knowing where the signal comes from, and its limits, keeps the interpretation in check.' },
      articles: [
        ['eeg-learning-map', 'intro'],
        ['what-does-scalp-eeg-measure', 'intro'],
        ['eeg-preprocessing-principles', 'method'],
        ['erp-components-not-brain-buttons', 'method'],
        ['fft-wavelet-eeg-time-frequency', 'method', ['fft-wavelet']],
        ['hhsa-nonlinear-eeg', 'method', ['hhsa', 'hhsa-steps']]
      ]
    },
    {
      id: 'hrv', zh: 'HRV 與穿戴裝置', en: 'HRV and wearables',
      short: { zh: '身體', en: 'Body' },
      question: { zh: '心跳之間的微小變化，能告訴我們什麼，又不能告訴我們什麼？', en: 'What can the small changes between heartbeats tell us, and what can they not?' },
      research: { zh: '我用 HRV 了解自律神經如何回應運動並從中恢復，也檢視穿戴式裝置在研究中的測量品質。', en: 'I use HRV to understand how autonomic regulation responds to exercise and recovers from it, and I examine how well wearable devices measure it.' },
      articles: [
        ['hrv-learning-map', 'intro', ['hrv']],
        ['garmin-raw-data-hrv', 'intro', ['hrv']],
        ['hrv-bbi-rri-ibi-nni', 'intro', ['hrv']],
        ['garmin-ecg-validation-study-design', 'method'],
        ['hrv-three-device-analysis-practice', 'practice'],
        ['hrv-device-gold-standard-comparison', 'method'],
        ['hrv-dvc-preprocessing-imputation', 'method', ['hrv']],
        ['marathon-hiit-autonomic-remodeling', 'review'],
        ['fitness-hrv-cognitive-performance', 'review']
      ]
    },
    {
      id: 'statistics', zh: '統計與因果推論', en: 'Statistics and causal inference',
      short: { zh: '統計', en: 'Statistics' },
      question: { zh: '數據怎麼變成站得住腳的結論？', en: 'How do data become a conclusion that holds up?' },
      research: { zh: '這些筆記是我分析資料時的依據：先想清楚要回答的問題，再選方法，並報告效果量與不確定性。', en: 'These notes guide my own analyses: settle the question first, then choose the method, and report effect sizes and uncertainty.' },
      articles: [
        ['data-analysis-workflow', 'intro'],
        ['data-types-tidy-research-data', 'intro'],
        ['research-data-visualization', 'method'],
        ['p-value-hypothesis-testing', 'intro'],
        ['effect-size-confidence-interval-sample-size', 'intro'],
        ['post-hoc-power-confidence-interval', 'method'],
        ['python-statistics-pipeline', 'method'],
        ['audit-ai-statistical-analysis-results', 'method'],
        ['bayesian-causal-inference-week-01', 'intro'],
        ['bayesian-causal-inference-week-02', 'method'],
        ['bayesian-causal-inference-week-03', 'method'],
        ['bayesian-causal-inference-week-04', 'method'],
        ['bayesian-causal-inference-week-05', 'method'],
        ['bayesian-causal-inference-week-06', 'method']
      ],
      // the topic page shows these parts instead of grouping by type; `size` counts articles in the order above
      sections: [
        { size: 2, zh: ['資料與流程', '先理解研究問題、資料結構與可重現分析。'], en: ['Data and workflow', 'Begin with research questions, data structure, and reproducible analysis.'] },
        { size: 1, zh: ['探索與視覺化', '先看見分布、個體差異與研究設計，再選擇摘要方式。'], en: ['Exploration and visualization', 'Inspect distributions, individual differences, and study design before summarizing.'] },
        { size: 3, zh: ['統計推論', '正確解讀 p 值、效果量、信賴區間與樣本數。'], en: ['Statistical inference', 'Interpret p values, effect sizes, confidence intervals, and sample size correctly.'] },
        { size: 2, zh: ['工具與查核', '把原則落實到 Python 流程，並查核 AI 產生的分析結果。'], en: ['Tools and verification', 'Apply the principles in a Python pipeline, and check analyses produced by AI.'] },
        { size: 6, zh: ['貝氏統計與因果推論', '每週課程筆記：從因果問題、識別假設，走到估計與隨機化推論。'], en: ['Bayesian statistics and causal inference', 'Weekly course notes, from causal questions and identification assumptions to estimation and randomization inference.'] }
      ]
    },
    {
      id: 'exercise-physiology', zh: '運動生理與防護', en: 'Exercise physiology and athletic training',
      short: { zh: '運動', en: 'Exercise' },
      question: { zh: '身體怎麼回應一次運動，又怎麼在長期訓練後適應？', en: 'How does the body respond to one bout of exercise, and adapt to months of training?' },
      research: { zh: '我是具證照的運動防護員。解剖、運動生理與傷害防護，是我設計與解讀運動研究的基礎，也關係到怎麼把結果用在個人化的運動處方。', en: 'I am a certified athletic trainer. Anatomy, exercise physiology and injury prevention are the basis on which I design and read exercise studies, and they matter for turning findings into individualized exercise prescription.' },
      articles: [
        ['human-anatomy-learning-map', 'intro'],
        ['exercise-physiology-learning-map', 'intro'],
        ['athletic-training-learning-map', 'intro']
      ]
    },
    {
      id: 'ai-workflow', zh: 'AI 研究工作流', en: 'AI research workflows',
      short: { zh: 'AI', en: 'AI' },
      question: { zh: 'AI 能幫研究做什麼？哪些判斷不能交給它？', en: 'What can AI do for research, and which judgements should stay with the researcher?' },
      research: { zh: '我用 AI 協助整理文獻、寫程式和檢查流程；選題、資料查核與結論由我負責。', en: 'I use AI to help organize literature, write code and check workflows. Choosing the questions, verifying the material and drawing conclusions remain my responsibility.' },
      articles: [
        ['ai-assisted-reproducible-research-workflow', 'method'],
        ['research-knowledge-stack-zotero-hackmd-notebooklm-github', 'intro'],
        ['multi-ai-research-team-workflow', 'practice'],
        ['open-source-research-statistics-skills', 'intro'],
        ['ai-tools-skills-research-workflow', 'practice'],
        ['ai-academic-skills-paper-screening-grants', 'practice'],
        ['hermes-telegram-academic-brief', 'practice'],
        ['notion-antigravity-notebooklm-vocabulary-workflow', 'practice'],
        ['ten-design-skills-academic-website', 'intro'],
        ['at-emt-1-course-radar', 'practice']
      ]
    },
    {
      id: 'other', zh: '其他科普', en: 'Other popular science',
      short: { zh: '其他', en: 'Other' },
      question: { zh: '傳統醫學與數學模型的科普文章。', en: 'Popular-science articles on traditional medicine and a mathematical model.' },
      research: { zh: '這些文章來自個人興趣，和主要研究分開，但用同樣的標準查核來源。', en: 'These articles come from personal interests and are separate from my main research, but their sources are checked to the same standard.' },
      articles: [
        ['traditional-medicine-modern-body-science-series', 'intro'],
        ['kampo-extracts-renal-function-propensity-study', 'review'],
        ['fibonacci-rabbits-model', 'intro']
      ]
    }
  ];

  // Line drawings on a 48 x 48 grid; the colour comes from the topic (style.css, [data-topic]).
  // emotion = a face that could be read either way; cognition = arrows with one pointing the other way.
  const HALF_BRAIN = '<path d="M23 10C20 5 12 7 12 13 7 14 5 20 9 24 5 28 7 35 13 35 14 41 21 42 23 38Z"/><path d="M12 13c1 3 3 4 6 4M9 24c3-1 6 0 7 3M13 35c0-3 2-4 5-4"/>';
  const ICONS = {
    'exercise-physiology': '<circle cx="31" cy="8.5" r="4"/><path d="M27 16 22 28 30 33 28 43M22 28 17 36 8 36M27 17 34 23 40 20M26 17 17 18 13 25"/>',
    hrv: '<path d="M24 41C11 31 5 25 5 17A9.5 9.5 0 0 1 24 13 9.5 9.5 0 0 1 43 17C43 25 37 31 24 41Z"/><path d="M12 23h6l3-6 5 12 3-6h7"/>',
    eeg: `${HALF_BRAIN}<g transform="matrix(-1 0 0 1 48 0)">${HALF_BRAIN}</g>`,
    'exercise-emotion': '<circle cx="24" cy="24" r="18"/><path d="M17.5 18v2.5M30.5 18v2.5M14.5 30c3 4 7 3.5 9.5 1s6.5-3 9.5 1"/>',
    'exercise-cognition': '<rect x="4" y="11" width="40" height="26" rx="4"/><path d="m10 18 5 6-5 6M26.5 18l-5 6 5 6M33 18l5 6-5 6"/>',
    statistics: '<path d="M5 33C15 33 16 9 24 9S33 33 43 33M5 40h38"/><circle cx="24" cy="40" r="2.5"/>',
    'ai-workflow': '<circle cx="10" cy="12" r="5"/><circle cx="10" cy="36" r="5"/><circle cx="38" cy="24" r="5"/><path d="M15 13c10 1 8 11 18 11M15 35c10-1 8-11 18-11"/>',
    other: '<path d="M24 14C19 10 11 10 6 12V38C11 36 19 36 24 40 29 36 37 36 42 38V12C37 10 29 10 24 14ZM24 14V40"/>'
  };

  const TEXT = {
    zh: { topic: '主題', position: (n, total) => `第 ${n} 篇，共 ${total} 篇`, prev: '← 上一篇', next: '下一篇 →', nav: '同主題的上一篇與下一篇', tools: '相關互動工具：', separator: '、' },
    en: { topic: 'Topic', position: (n, total) => `Article ${n} of ${total}`, prev: '← Previous', next: 'Next →', nav: 'Previous and next article in this topic', tools: 'Try it yourself: ', separator: ', ' }
  };

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function find(id) {
    for (const topic of TOPICS) {
      const index = topic.articles.findIndex(article => article[0] === id);
      if (index < 0) continue;
      const [, type, labs = []] = topic.articles[index];
      return {
        topic, type, labs, index, total: topic.articles.length,
        prev: topic.articles[index - 1]?.[0] || null,
        next: topic.articles[index + 1]?.[0] || null
      };
    }
    return null;
  }

  // "EEG 與訊號分析 · 方法", or '' for an article that is not listed
  function label(id, lang) {
    const entry = find(id);
    return entry ? `${entry.topic[lang]} · ${TYPES[entry.type][lang]}` : '';
  }

  const icon = topicId => `<svg class="topic-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${ICONS[topicId]}</svg>`;

  // The label with its small drawing. Above an article it links to the topic page; inside a card, which is
  // already a link, it is plain text.
  function badge(id, lang, linked = false) {
    const entry = find(id);
    if (!entry) return '';
    const inner = `data-topic="${entry.topic.id}">${icon(entry.topic.id)}${label(id, lang)}`;
    return linked ? `<a class="topic-badge" href="#/topic/${entry.topic.id}" ${inner}</a>` : `<span class="topic-badge" ${inner}</span>`;
  }

  // The block under an article: topic, position, previous / next article and related interactive tools.
  // `titleOf(id)` returns the title to show and `hrefOf(id)` the link address.
  function footer(id, lang, titleOf, hrefOf) {
    const entry = find(id);
    if (!entry) return '';
    const text = TEXT[lang];
    const link = (target, rel) => target
      ? `<a class="post-nav-${rel}" rel="${rel}" href="${hrefOf(target)}"><small>${text[rel]}</small><span>${esc(titleOf(target))}</span></a>`
      : '';
    const tools = entry.labs.filter(lab => LABS[lab].post !== id).map(lab => `<a href="${labHref(lab)}">${LABS[lab][lang]}</a>`).join(text.separator);
    return `<footer class="post-topic" data-topic="${entry.topic.id}"><p class="post-topic-label">${icon(entry.topic.id)}<span>${text.topic}</span><a href="#/topic/${entry.topic.id}">${entry.topic[lang]}</a><span>${text.position(entry.index + 1, entry.total)}</span></p>`
      + `<nav class="post-nav" aria-label="${text.nav}">${link(entry.prev, 'prev')}${link(entry.next, 'next')}</nav>`
      + `${tools ? `<p class="post-tools">${text.tools}${tools}</p>` : ''}</footer>`;
  }

  const api = { TOPICS, TYPES, LABS, ICONS, labHref, find, label, icon, badge, footer };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SiteTopics = api;
})(typeof window !== 'undefined' ? window : globalThis);
