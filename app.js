const app = document.querySelector('#app');
const navLinks = document.querySelector('#nav-links');
const langToggle = document.querySelector('#lang-toggle');
const menuToggle = document.querySelector('#menu-toggle');
const navPanel = document.querySelector('#nav-panel');
const themeToggle = document.querySelector('#theme-toggle');
const topLink = document.querySelector('#top-link');
const SITE_VERSION = '20261226-04';

let lang = 'en';
try { lang = localStorage.getItem('tingting-language') || 'en'; } catch (e) { lang = 'en'; }
if (lang !== 'zh' && lang !== 'en') lang = 'en';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[char]);
}

function safeMarkdownParse(mdText) {
  if (!mdText) return '';
  if (typeof window.marked !== 'undefined' && typeof window.marked.parse === 'function') {
    try {
      return window.marked.parse(mdText);
    } catch (e) {
      console.warn('marked.parse error:', e);
    }
  }
  const message = lang === 'zh'
    ? '文章格式載入較慢，先顯示可閱讀的純文字版本。'
    : 'Formatting is loading slowly. A readable plain-text version is shown below.';
  return `<div class="markdown-fallback"><p>${message}</p><pre>${escapeHtml(mdText)}</pre></div>`;
}

function renderMermaidNodes(selector = '.mermaid') {
  let attempts = 0;
  const maxAttempts = 30; // 3 seconds timeout
  const run = () => {
    if (window.__mermaid) {
      const nodes = Array.from(document.querySelectorAll(selector));
      if (nodes.length > 0) {
        window.__mermaid.run({ nodes }).catch(err => console.error('Mermaid render error:', err));
      }
    } else if (attempts < maxAttempts) {
      attempts++;
      setTimeout(run, 100);
    }
  };
  run();
}

const copy = {
  zh: {
    nav: [['首頁', '/'], ['關於', '/about'], ['研究', '/research'], ['學術發表', '/publications'], ['文章', '/blog'], ['學習地圖', '/learning'], ['互動實驗', '/lab']],
    footer: '探索身體活動如何改變大腦與心智。',
    disclaimerLink: '網站聲明',
    disclaimerNote: '本站為個人學術與知識分享網站，部分內容由 AI 協作整理，可能仍有疏漏；不構成醫療、法律或其他專業建議，重要決策請核對原始與官方來源。',
    disclaimerTitle: '網站聲明與使用說明',
    disclaimerLead: '關於本站性質、AI 協作、資訊查核、專業建議、著作權、隱私與責任限制。',
    disclaimerUpdated: '最後更新：2026 年 8 月 25 日',
    heroLead: '我是吳亭葶，認知神經科學博士生，也是具證照的運動防護員。我研究運動如何影響情緒與認知，並結合腦波（EEG）、心率變異度（HRV）、行為作業與可重現的資料分析。',
    profileRole: '認知神經科學博士生 · 國立中央大學',
    heroTagline: '探索運動如何透過大腦與身體，影響情緒與認知。',
    contact: '聯絡我',
    profilePillars: '運動處方 × 認知神經科學 × 生理訊號與資料分析',
    fullProfile: '完整學經歷 →',
    selectedAreas: '研究主軸',
    focuses: [
      ['運動、情緒與健康老化', '發展具神經科學基礎的運動處方，評估其對情緒、執行功能與健康老化的影響。'],
      ['腦波與 HRV 分析', '運用 EEG、HRV 與行為測量，理解認知功能及腦—身體調節。'],
      ['AI 與可重現資料分析', '使用 Python、Matlab 與統計工具，建立透明、有效率且可重現的研究流程。']
    ],
    featuredTitle: '精選論文',
    allPublications: '查看完整學術發表 →',
    featuredPublications: [
      ['2026', 'Effects of volume-matched acute resistance exercise at different intensities on high-order and core executive functions in older adults', 'Acta Psychologica'],
      ['2025', '比較傳統式與血流限制阻力健身運動對計畫相關執行功能之影響', '運動表現期刊'],
      ['2024', 'The combined impact of physical activity and sedentary behavior on executive functions in older adults', 'Psychology Research and Behavior Management']
    ],
    latestTitle: '最近的文章',
    allPosts: '查看所有文章 →',
    introTitle: '關於我',
    education: [
      ['2025–至今', '國立中央大學・認知神經科學研究所 博士班', '研究方向：運動、情緒、認知與神經機制'],
      ['2023–2025', '國立清華大學・運動科學系 碩士', '運動心理學、認知與健康老化研究'],
      ['2019–2023', '中國醫藥大學・運動醫學系 學士', '運動醫學與運動傷害防護']
    ],
    experience: [
      ['2024–2026', '《運動表現期刊》編輯助理', '學術出版與編輯工作'],
      ['2022–2025', '研究助理與課程助教', '參與多項國科會研究計畫及教學工作']
    ],
    skillGroups: [
      ['研究領域', ['認知神經科學', '運動與健康老化', '執行功能', '心理健康']],
      ['研究測量', ['EEG／腦電圖', 'HRV／心率變異度', 'VO₂max／體適能測量', '行為作業']],
      ['資料分析工具', ['EEGLAB', 'SPM12', 'HHSA toolbox', 'Python', 'Matlab', 'SPSS', 'JASP']],
      ['專業證照', ['運動防護員', 'EMT-1', '銀髮族體適能 C 級指導員']]
    ],
    scholarships: [
      ['2026', '教育部博士生獎學金'],
      ['2025', '教育部博士生獎學金'],
      ['2025', '國立中央大學 博士班入學獎學金'],
      ['2025', '平安菁英教育基金會 113-2 菁英獎學金']
    ],
    honorsList: [
      ['2025', '國立清華大學 中華民國斐陶斐榮譽會員'],
      ['2023', '中國醫藥大學 智育獎-優秀畢業生獎項'],
      ['2021–2022', '中國醫藥大學運動醫學系 學業績優獎']
    ],
    blogEyebrow: 'Writing',
    blogTitle: '研究筆記與想法',
    blogDesc: '關於運動科學、認知神經科學、資料分析與 AI 工作流的觀察。',
    blogVersionIntro: '每篇文章都提供「簡單白話版」與「專業版」，可依閱讀需求自由切換。',
    categories: [
      ['all', '全部文章'],
      ['popular-science', '學術科普'],
      ['research-methods', '研究方法'],
      ['data-analysis', '數據分析'],
      ['ai-tools', 'AI 工具與工作流']
    ],
    categoryFilterLabel: '依主題篩選文章',
    noPosts: '這個分類的文章正在準備中。',
    searchLabel: '搜尋文章',
    searchPlaceholder: '搜尋標題、摘要或標籤…',
    clearSearch: '清除',
    searchResults: count => `找到 ${count} 篇文章`,
    noSearchResults: '找不到符合條件的文章，請嘗試其他關鍵字。',
    dataGuideEyebrow: 'Learning path',
    dataGuideTitle: '數據分析學習地圖',
    dataGuideDesc: '第一次閱讀建議依照 01—05 前進；已有基礎者可直接選擇需要的主題。',
    dataGuideCount: count => `目前收錄 ${count} 篇數據分析文章`,
    dataGuideStart: '從完整分析流程開始 →',
    dataGuideTracks: [
      ['資料與流程', '先理解研究問題、資料結構與可重現分析。'],
      ['探索與視覺化', '先看見分布、個體差異與研究設計，再選擇摘要方式。'],
      ['統計推論', '正確解讀 p 值、效果量、信賴區間與樣本數。'],
      ['工具與生理訊號', '把原則落實到 Python pipeline、PPG 與 HRV 分析。'],
      ['貝氏統計與因果推論', '以每週課程筆記累積因果問題、識別假設與貝氏估計的學習脈絡。']
    ],
    dataAllArticles: '全部數據分析文章',
    dataAllArticlesDesc: '可使用搜尋欄查找統計名詞、方法或研究應用。',
    simpleVersion: '簡單白話版',
    shareLink: '複製分享連結', shareCopied: '已複製連結', shareFailed: '請手動複製下方網址',
    professionalVersion: '專業版',
    versionHint: '先掌握重點，或切換到專業版閱讀術語、方法與研究細節。',
    back: '← 返回文章列表',
    notFound: '找不到這個頁面。'
  },
  en: {
    nav: [['Home', '/'], ['About', '/about'], ['Research', '/research'], ['Publications', '/publications'], ['Writing', '/blog'], ['Learning map', '/learning'], ['Interactive lab', '/lab']],
    footer: 'Exploring how physical activity influences the mind.',
    disclaimerLink: 'Website statement',
    disclaimerNote: 'This personal academic website includes AI-assisted material that may contain errors. It is not medical, legal, or other professional advice; verify important decisions against original and official sources.',
    disclaimerTitle: 'Website Statement & Terms of Use',
    disclaimerLead: 'How this site handles AI-assisted work, verification, professional advice, copyright, privacy, and limitations of responsibility.',
    disclaimerUpdated: 'Last updated: August 25, 2026',
    heroLead: 'I am a Ph.D. student in Cognitive Neuroscience and a certified athletic trainer. I study how exercise influences emotion and cognition, combining EEG, heart rate variability (HRV), behavioral tasks, and reproducible data analysis.',
    profileRole: 'Ph.D. Student in Cognitive Neuroscience · National Central University',
    heroTagline: 'How exercise influences emotion and cognition through the brain and the body.',
    contact: 'Contact me',
    profilePillars: 'Exercise Prescription × Cognitive Neuroscience × Biosignal & Data Analysis',
    fullProfile: 'Full profile →',
    selectedAreas: 'Research pillars',
    focuses: [
      ['Exercise, emotion & healthy aging', 'Developing neuroscience-informed exercise prescriptions and evaluating their effects on emotion, executive function, and healthy aging.'],
      ['EEG & HRV analysis', 'Using EEG, HRV, and behavioral measures to understand cognition and brain–body regulation.'],
      ['AI & reproducible data analysis', 'Using Python, Matlab, and statistical tools to build transparent, efficient, and reproducible research workflows.']
    ],
    featuredTitle: 'Selected publications',
    allPublications: 'View all publications →',
    featuredPublications: [
      ['2026', 'Effects of volume-matched acute resistance exercise at different intensities on high-order and core executive functions in older adults', 'Acta Psychologica'],
      ['2025', 'Comparing traditional and blood flow restriction resistance exercise on planning-related executive function', 'Journal of Sports Performance'],
      ['2024', 'The combined impact of physical activity and sedentary behavior on executive functions in older adults', 'Psychology Research and Behavior Management']
    ],
    latestTitle: 'Latest writing',
    allPosts: 'See all writing →',
    introTitle: 'Profile',
    education: [
      ['2025–present', 'Ph.D., Institute of Cognitive Neuroscience, NCU', 'Exercise, emotion, cognition, and neural mechanisms'],
      ['2023–2025', 'M.S., Department of Kinesiology, NTHU', 'Exercise psychology, cognition, and healthy aging'],
      ['2019–2023', 'B.S., Department of Sports Medicine, China Medical University', 'Sports medicine and athletic training']
    ],
    experience: [
      ['2024–2026', 'Editorial Assistant, Journal of Sports Performance', 'Academic publishing and editorial support'],
      ['2022–2025', 'Research & Teaching Assistant', 'Research projects and university teaching']
    ],
    skillGroups: [
      ['Research areas', ['Cognitive neuroscience', 'Exercise & healthy aging', 'Executive function', 'Mental health']],
      ['Research measures', ['EEG', 'HRV', 'VO₂max & fitness testing', 'Behavioral tasks']],
      ['Data & software', ['EEGLAB', 'SPM12', 'HHSA toolbox', 'Python', 'Matlab', 'SPSS', 'JASP']],
      ['Certifications', ['Certified Athletic Trainer', 'EMT-1', 'Senior Fitness Instructor (Level C)']]
    ],
    scholarships: [
      ['2026', 'Ministry of Education Ph.D. Scholarship, Taiwan'],
      ['2025', 'Ministry of Education Ph.D. Scholarship, Taiwan'],
      ['2025', 'Ph.D. Entrance Scholarship, National Central University'],
      ['2025', 'Ping-An Elite Educational Foundation Scholarship']
    ],
    honorsList: [
      ['2025', 'Phi Tau Phi Scholastic Honor Society'],
      ['2023', 'Intellectual Award (Graduate Honor), China Medical University'],
      ['2021–2022', 'Academic Excellence Award, Department of Sports Medicine, China Medical University']
    ],
    blogEyebrow: 'Writing',
    blogTitle: 'Research notes & ideas',
    blogDesc: 'Observations on cognitive neuroscience, exercise and health, data analysis, and AI-enabled research.',
    blogVersionIntro: 'Every article includes a plain-language version and a professional version for different reading needs.',
    categories: [
      ['all', 'All writing'],
      ['popular-science', 'Science for everyone'],
      ['research-methods', 'Research methods'],
      ['data-analysis', 'Data analysis'],
      ['ai-tools', 'AI tools & workflows']
    ],
    categoryFilterLabel: 'Filter writing by topic',
    noPosts: 'Articles in this category are in preparation.',
    searchLabel: 'Search articles',
    searchPlaceholder: 'Search titles, summaries, or tags…',
    clearSearch: 'Clear',
    searchResults: count => `${count} article${count === 1 ? '' : 's'} found`,
    noSearchResults: 'No matching articles. Try a different keyword.',
    dataGuideEyebrow: 'Learning path',
    dataGuideTitle: 'Data analysis learning map',
    dataGuideDesc: 'New readers can follow stages 01–05; experienced readers can jump directly to the topic they need.',
    dataGuideCount: count => `${count} data analysis articles`,
    dataGuideStart: 'Start with the complete analysis workflow →',
    dataGuideTracks: [
      ['Data & workflow', 'Begin with research questions, data structure, and reproducible analysis.'],
      ['Exploration & visualization', 'Inspect distributions, individual differences, and study design before summarizing.'],
      ['Statistical inference', 'Interpret p values, effect sizes, confidence intervals, and sample size correctly.'],
      ['Tools & biosignals', 'Apply the principles to Python pipelines, PPG, and HRV analysis.'],
      ['Bayesian statistics & causal inference', 'Build a weekly learning path from causal questions and identification assumptions to Bayesian estimation.']
    ],
    dataAllArticles: 'All data analysis articles',
    dataAllArticlesDesc: 'Search for a statistical term, method, or research application.',
    simpleVersion: 'Plain-language',
    shareLink: 'Copy share link', shareCopied: 'Link copied', shareFailed: 'Copy the address below',
    professionalVersion: 'Professional',
    versionHint: 'Start with the key ideas, or switch to the professional version for terminology, methods, and research detail.',
    back: '← Back to writing',
    notFound: 'This page could not be found.'
  }
};

const t = () => copy[lang] || copy.zh;

function updateChrome() {
  if (!navLinks) return;
  const rawPath = location.hash.slice(1) || '/';
  const path = rawPath.startsWith('/post/') ? '/blog' : (rawPath.split('/').slice(0, 2).join('/') || '/');
  const c = t();
  if (c && c.nav) {
    navLinks.innerHTML = c.nav.map(([label, href]) =>
      `<li><a href="#${href}" ${path === href ? 'aria-current="page"' : ''}>${label}</a></li>`
    ).join('');
  }
  if (langToggle) {
    const langLabel = langToggle.querySelector('.lang-label');
    if (langLabel) langLabel.textContent = lang === 'zh' ? 'English' : '中文';
    const label = lang === 'zh' ? '切換為英文' : 'Switch to Chinese';
    langToggle.setAttribute('aria-label', label);
    langToggle.setAttribute('title', label);
  }
  updateMenuLabel();
  updateThemeChrome();
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) skipLink.textContent = lang === 'zh' ? '跳至主要內容' : 'Skip to main content';
  document.querySelector('.brand')?.setAttribute('aria-label', lang === 'zh' ? '返回首頁' : 'Back to home');
  document.querySelector('#nav-panel nav')?.setAttribute('aria-label', lang === 'zh' ? '主要導覽' : 'Main navigation');
  topLink?.setAttribute('aria-label', lang === 'zh' ? '回到頁首' : 'Back to top');
  const footerTagline = document.querySelector('#footer-tagline');
  if (footerTagline && c && c.footer) footerTagline.textContent = c.footer;
  const footerDisclaimerLink = document.querySelector('#footer-disclaimer-link');
  if (footerDisclaimerLink && c?.disclaimerLink) {
    footerDisclaimerLink.textContent = c.disclaimerLink;
    if (path === '/disclaimer') footerDisclaimerLink.setAttribute('aria-current', 'page');
    else footerDisclaimerLink.removeAttribute('aria-current');
  }
  const footerDisclaimerNote = document.querySelector('#footer-disclaimer-note');
  if (footerDisclaimerNote && c?.disclaimerNote) footerDisclaimerNote.textContent = c.disclaimerNote;
}

function updateThemeChrome() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const label = lang === 'zh'
    ? (dark ? '切換淺色模式' : '切換深色模式')
    : (dark ? 'Switch to light mode' : 'Switch to dark mode');
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111a27' : '#f7f3e8');
}

function updateMenuLabel() {
  if (!menuToggle) return;
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  const label = lang === 'zh'
    ? (open ? '關閉選單' : '開啟選單')
    : (open ? 'Close menu' : 'Open menu');
  menuToggle.setAttribute('aria-label', label);
  const text = menuToggle.querySelector('.sr-only');
  if (text) text.textContent = label;
}

function closeMenu(returnFocus = false) {
  if (navPanel) navPanel.classList.remove('is-open');
  if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('nav-open');
  updateMenuLabel();
  if (returnFocus) menuToggle?.focus();
}

const POSTS_DATA = [
  {"id": "emotion-theories-exercise", "title": "同樣是心跳加速，為什麼有時是害怕、有時是興奮？情緒理論入門", "date": "2026-12-25", "category": "popular-science", "tags": ["情緒理論", "核心情感", "評估理論", "情緒建構論", "運動與情緒"], "description": "從 James 到情緒建構論，用「心跳加速」比較主要的情緒理論，並說明運動後的情緒改變可能來自心情、殘餘激發、詮釋或期待。", "titleEn": "Same Racing Heart, Different Emotions: An Introduction to Theories of Emotion", "descriptionEn": "From James to constructed emotion: what the main theories say about a racing heart, and why emotion after exercise may change through mood, residual arousal, interpretation or expectation."},
  {"id": "ambiguous-faces-interpretation-bias", "title": "一張模糊的臉，你看成開心還是難過？認識「詮釋偏誤」", "date": "2026-12-25", "category": "research-methods", "tags": ["詮釋偏誤", "表情臉孔", "主觀相等點", "心理計量函數", "運動與情緒"], "description": "模糊的表情最能看出解讀傾向。用兩條曲線分清「偏向正面」與「分辨不清」，並整理詮釋偏誤與憂鬱、單次運動的現有證據。", "titleEn": "Happy or Sad? Ambiguous Faces and Interpretation Bias", "descriptionEn": "Ambiguous faces reveal how we tend to interpret. Two curves separate a shift in tendency from poorer discrimination, followed by the evidence on depression and acute exercise."},
  {"id": "emotion-regulation-conflict-dynamics", "title": "情緒來了之後：調節、衝突，與一條會起伏的時間曲線", "date": "2026-12-25", "category": "research-methods", "tags": ["情緒調節", "內隱調節", "情緒衝突作業", "情緒動態", "運動與情緒"], "description": "情緒的變化不只是強度，還有調節與恢復。說明外顯與內隱調節、情緒衝突作業的兩種指標，以及運動可能改變的是哪一段。", "titleEn": "After an Emotion Begins: Regulation, Conflict and Its Time Course", "descriptionEn": "Emotional change is more than intensity. This guide covers explicit and implicit regulation, two indices from the emotional conflict task, and which phase exercise might change."},
  {"id": "what-does-scalp-eeg-measure", "title": "EEG 到底量到什麼？從神經元活動到頭皮上的微小電位差", "date": "2026-12-24", "category": "research-methods", "tags": ["EEG", "體積傳導", "參考電極", "反問題", "訊號處理"], "description": "頭皮 EEG 量到的是電極之間的電位差，不是思想的字幕。從神經電流、體積傳導、參考方式到前處理，說明 EEG 能回答什麼、不能回答什麼。", "titleEn": "What Does Scalp EEG Actually Measure? From Neuronal Activity to Tiny Voltage Differences", "descriptionEn": "Scalp EEG records voltage differences between electrodes, not thoughts. Follow the path from neural currents through volume conduction, referencing and preprocessing to see what EEG can and cannot answer."},
  {"id": "erp-components-not-brain-buttons", "title": "N1、N2、P3 不是大腦裡的三個按鈕：ERP 成分是怎麼來的？", "date": "2026-12-24", "category": "research-methods", "tags": ["ERP", "N2", "P3", "EEG", "事件相關電位"], "description": "看到「運動後 N2 變小」或「P3 變大」，不要急著翻成抑制力或注意力。從 EEG 切段與平均，說明 ERP 成分的判讀界線。", "titleEn": "N1, N2 and P3 Are Not Three Buttons in the Brain: Where Do ERP Components Come From?", "descriptionEn": "When a study reports a smaller N2 or a larger P3 after exercise, do not translate it straight into inhibition or attention. See how epoching and averaging create ERP components and where interpretation should stop."},
  {"id": "fibonacci-rabbits-model", "title": "費波納契的兔子：每月增加的兔子從哪裡來？", "date": "2026-12-23", "category": "popular-science", "tags": ["動物科普系列", "費波納契數列", "數學模型", "遞迴", "科學史"], "description": "用一張數兔對的圖拆解前兩項相加的由來，分清原書與現代教材的起始條件，再看向日葵為什麼不一定遵循同一個數列。", "titleEn": "Fibonacci’s Rabbits: Where Do the New Pairs Come From?", "descriptionEn": "Count rabbit pairs in a diagram, see why the two preceding terms add up, and distinguish the model from what researchers observe in sunflowers.", "bodyEn": true},
  {"id": "learned-helplessness", "title": "為什麼明明有機會，卻不想再試？認識「習得性無助」", "date": "2026-12-22", "category": "popular-science", "tags": ["習得性無助", "心理學", "可控制性", "壓力", "學習"], "description": "用三組實驗示意圖和一個按鈕的機率例子，讀懂習得性無助、行動能否改變結果，以及五十年後的神經科學修正。", "titleEn": "Why Do We Stop Trying Even When Things Change? Understanding Learned Helplessness", "descriptionEn": "A three-group experiment diagram and a simple probability example explain learned helplessness, controllability, and the later neuroscience reinterpretation.", "bodyEn": true},
  {"id": "self-control-life-course-dunedin", "title": "趁年輕累積什麼？一項追蹤 30 年的研究，談「自我控制」", "date": "2026-11-21", "category": "popular-science", "tags": ["人生成長", "自我控制", "長期追蹤", "執行功能", "文獻導讀"], "description": "追蹤 1,037 位孩子到 32 歲：童年的自我控制預測成年後的健康、財富與犯罪紀錄，呈現連續的梯度；本文整理發現、青少年「陷阱」與重要限制，並說明哪些延伸是推論。", "titleEn": "What Should You Build While You Are Young? A 30-Year Study on Self-Control", "descriptionEn": "A cohort of 1,037 children followed to age 32: childhood self-control predicted adult health, wealth, and criminal records along a continuous gradient. This guide covers the findings, the adolescent \"snares,\" the key limits, and which extensions are inference.", "bodyEn": true},
  {"id": "exercise-positivity-bias-meg", "title": "運動後，大腦看世界會更偏向正面嗎？", "date": "2026-11-21", "category": "popular-science", "tags": ["運動與情緒", "效價偏誤", "腦磁圖", "單次運動", "文獻導讀"], "description": "24 位健康成人的腦磁圖實驗：休息時大腦對負向圖片處理較強，低強度運動後差距消失，中強度運動後反轉；效應限於左半腦、沒有測量感受，且低強度與中強度的差異未達顯著。", "titleEn": "After Exercise, Does the Brain See the World More Positively?", "descriptionEn": "A magnetoencephalography experiment with 24 healthy adults: negative pictures were processed more strongly at rest, the gap disappeared after low-intensity exercise and reversed after moderate-intensity exercise; the effect was left-hemisphere only, feelings were not measured, and low versus moderate intensity did not differ significantly.", "bodyEn": true},
  {"id": "exercise-intensity-emotional-faces-fmri", "title": "運動強度，會改變大腦看「表情」的反應嗎？", "date": "2026-11-21", "category": "popular-science", "tags": ["運動與情緒", "表情臉孔", "fMRI", "運動強度", "文獻導讀"], "description": "21 位男性運動員在低、高強度跑步前後做臉孔配對：正向情感上升，但大腦變化只出現在恐懼臉；沒有不運動的對照，也沒有證實強度的交互作用。", "titleEn": "Does Exercise Intensity Change How the Brain Responds to Facial Expressions?", "descriptionEn": "Twenty-one male athletes did a face-matching task in an fMRI scanner before and after low- and high-intensity runs: positive affect rose, but brain changes appeared only for fearful faces, with no non-exercise control and no confirmed intensity interaction.", "bodyEn": true},
  {"id": "acute-exercise-implicit-emotion-flanker-erp", "title": "一閃而過的負面圖片，運動後大腦還會被它抓住注意力嗎？", "date": "2026-11-21", "category": "popular-science", "tags": ["運動與情緒", "側翼作業", "事件相關電位", "情緒調節", "文獻導讀"], "description": "40 位女大學生在箭頭側翼作業前被閃過 20 毫秒的圖片：負向圖片讓早期腦波 N1 變大但反應時間沒有變慢；運動後這個 N1 差異消失，不過對照組反而上升，其他指標也沒有改變。", "titleEn": "After a Flashed Negative Picture, Does the Brain Still Give It Attention? A Study of One Bout of Exercise", "descriptionEn": "Forty female students saw 20-ms flashed pictures before an arrow flanker task: negative pictures enlarged the early N1 brain wave without slowing responses; after exercise that N1 difference disappeared, but the control group's rose and the other measures did not change.", "bodyEn": true},
  {"id": "emotion-popular-science-primer", "title": "情緒不是「突然出現」的：給一般讀者的情緒小百科", "date": "2026-11-21", "category": "popular-science", "tags": ["情緒", "情緒調節", "心率變異", "運動與情緒", "科普"], "description": "從「心跳加速是緊張還是興奮」出發，用幾個研究整理情緒是什麼、表情能告訴我們什麼、情緒調節哪些做法平均較有效，以及運動與情緒的關係。", "titleEn": "Emotion Doesn't Just \"Appear\": A Plain-Language Primer", "descriptionEn": "Starting from whether a racing heart means nerves or excitement, this primer uses a handful of studies to explain what emotion is, what facial expressions can and cannot tell us, which regulation strategies work better on average, and how exercise relates to emotion.", "bodyEn": true},
  {"id": "hrv-device-gold-standard-comparison", "title": "12 導程 ECG 與 PPG 設備：怎麼和「黃金標準」比較？HRV 設備驗證入門", "date": "2026-11-14", "category": "research-methods", "tags": ["HRV", "12導程ECG", "PPG", "方法比較", "一致性分析", "設備驗證"], "description": "分清楚 12 導程 ECG、連續 ECG、胸帶與腕式 PPG 在驗證中的角色，並整理比較流程、一致性統計與常見錯誤。", "titleEn": "12-Lead ECG and PPG Devices: How to Compare Them With a Gold Standard—An Introduction to HRV Device Validation", "descriptionEn": "Clarifies the roles of 12-lead ECG, continuous ECG, chest straps, and wrist PPG in validation, and lays out the comparison workflow, agreement statistics, and common mistakes.", "bodyEn": true},
  {"id": "exercise-emotion-learning-map", "title": "運動與情緒學習地圖：從情緒的定義、量測到證據解讀", "date": "2026-11-14", "category": "learning-foundations", "tags": ["運動與情緒", "情感量測", "單次運動", "證據解讀", "學習地圖"], "description": "從情緒、心情與情感的區分出發，連結運動劑量、候選機制、自陳與行為與生理量測、研究設計陷阱及證據解讀。", "titleEn": "Exercise and Emotion Learning Map: From Definitions and Measurement to Reading the Evidence", "descriptionEn": "Starts from the difference between emotion, mood, and affect, then links exercise dose, candidate mechanisms, self-report, behavioral and physiological measures, design pitfalls, and how to read the evidence.", "bodyEn": true},
  {"id": "emotional-selective-stop-signal-task", "title": "停止訊號作業的來龍去脈：從延遲訊號到賽跑模型", "date": "2026-11-14", "category": "research-methods", "tags": ["認知作業", "抑制控制", "停止訊號作業", "SSRT", "研究方法"], "description": "從早期的延遲訊號研究、Logan 的賽跑模型到 SSRT 的估計，整理停止訊號作業的背景、假設、估計方法與延伸典範。", "titleEn": "The Stop-Signal Task in Context: From Delayed Signals to the Race Model", "descriptionEn": "Background on the stop-signal task: early delayed-signal studies, the race model, how SSRT is estimated and when it should not be reported, and extensions such as selective stopping and emotional stimuli.", "bodyEn": true},
  {"id": "bayesian-causal-inference-week-06", "title": "貝氏因果推論學習筆記 06：檢定不能事後挑——Combined FRT 與 Monte Carlo 隨機化推論", "date": "2026-10-20", "category": "data-analysis", "tags": ["因果推論", "Combined FRT", "多重檢定", "Monte Carlo", "隨機化推論", "學習筆記"], "description": "從多個統計量的事後挑選風險出發，理解 Combined FRT、Bonferroni、Monte Carlo 近似，以及重排為何必須忠於原始指派機制。", "titleEn": "Bayesian Causal Inference Notes 06: You Cannot Pick a Test After Seeing the Data—Combined FRT and Monte Carlo Inference", "descriptionEn": "Why selecting the smallest p value after seeing the data inflates error, how Combined FRT and Bonferroni address multiplicity, and why Monte Carlo resampling must preserve the original assignment mechanism."},
  {"id": "bayesian-causal-inference-week-05", "title": "貝氏因果推論學習筆記 05：隨機化不只是抽籤——從估計目標到區組設計", "date": "2026-10-16", "category": "data-analysis", "tags": ["因果推論", "隨機化", "Estimand", "Neyman推論", "區組設計", "學習筆記"], "description": "從 Perfect Doctor、邊際與聯合分布、CRE 與 Bernoulli 隨機化，理解 estimand、estimator、Horvitz–Thompson 加權與區組設計。", "titleEn": "Bayesian Causal Inference Notes 05: Randomization Is More Than a Coin Flip—From Estimands to Block Designs", "descriptionEn": "From the Perfect Doctor example, marginal versus joint distributions, and completely randomized versus Bernoulli designs to estimands, estimators, Horvitz–Thompson weighting, and blocked designs."},
  {"id": "bayesian-causal-inference-week-04", "title": "貝氏因果推論學習筆記 04：只靠隨機分派，如何得到精確 p 值？", "date": "2026-10-13", "category": "data-analysis", "tags": ["因果推論", "Fisher隨機化檢定", "Sharp Null", "置換檢定", "研究設計", "學習筆記"], "description": "從 Fisher 嚴格虛無假設、隨機化分配與蒙地卡羅近似，理解不依賴常態假設的精確檢定，以及事後挑選統計量的風險。", "titleEn": "Bayesian Causal Inference Notes 04: How Can Random Assignment Alone Give an Exact p Value?", "descriptionEn": "Fisher's sharp null, the randomization distribution, and Monte Carlo approximation: how to run an exact test that does not rely on normality, and why choosing the test statistic after seeing the data is risky."},
  {"id": "bayesian-causal-inference-week-03", "title": "貝氏因果推論學習筆記 03：從風險差到因果圖——哪些變數該控制？", "date": "2026-09-29", "category": "data-analysis", "tags": ["因果推論", "二元結果", "SUTVA", "DAG", "混淆變數", "學習筆記"], "description": "從 RD、RR、OR 與 Fisher 精確檢定，進入潛在結果、SUTVA、混淆變數、對撞變數、中介與工具變數，理解控制變數必須依因果結構決定。", "titleEn": "Bayesian Causal Inference Notes 03: From Risk Difference to Causal Graphs—Which Variables Should You Control?", "descriptionEn": "From RD, RR, OR, and Fisher's exact test to potential outcomes, SUTVA, confounders, colliders, mediators, and instruments, and why covariate adjustment must follow the causal structure."},
  {"id": "bayesian-causal-inference-week-02", "title": "貝氏因果推論學習筆記 02：沒有隨機實驗，傾向分數能幫上什麼忙？", "date": "2026-09-22", "category": "data-analysis", "tags": ["因果推論", "傾向分數", "觀察性研究", "有限母體", "超母體", "學習筆記"], "description": "從觀察性資料的混淆問題出發，理解傾向分數、交換性與重疊性，並區分有限母體和超母體推論回答的不同問題。", "titleEn": "Bayesian Causal Inference Notes 02: Without a Randomized Experiment, What Can Propensity Scores Do?", "descriptionEn": "Starting from confounding in observational data: propensity scores, exchangeability, and overlap, and how finite-population and super-population inference answer different questions."},
  {"id": "bayesian-causal-inference-week-01", "title": "貝氏因果推論學習筆記 01：兩組平均數不同，為什麼還不等於因果效果？", "date": "2026-09-15", "category": "data-analysis", "tags": ["貝氏統計", "因果推論", "潛在結果", "隨機分派", "DAG", "學習筆記"], "description": "從 TMS 例子理解潛在結果、反事實、隨機分派、混淆與因果識別，並釐清 Bayesian 建模之前必須先回答的研究問題。", "titleEn": "Bayesian Causal Inference Notes 01: Two Group Means Differ—Why Is That Still Not a Causal Effect?", "descriptionEn": "Using a TMS example to understand potential outcomes, counterfactuals, random assignment, confounding, and causal identification, and the research questions that must be answered before any Bayesian modeling."},
  {"id": "hrv-three-device-analysis-practice", "title": "從 BBI／RRI 到可比較的 HRV：我的 Garmin、Portable ECG 與 BIOPAC 分析實作", "date": "2026-09-23", "category": "data-analysis", "tags": ["HRV", "Garmin", "Portable ECG", "BIOPAC", "品質控制", "敏感度分析"], "description": "以兩人三設備先導專案為例，拆解共同時間窗、R peak、BBI／RRI 品質控制、HRV 指標、敏感度分析與重複量測一致性限制。", "titleEn": "From BBI/RRI to Comparable HRV: Analyzing Garmin, Portable ECG, and BIOPAC Data", "descriptionEn": "A two-person, three-device pilot used to walk through shared time windows, R-peak detection, BBI/RRI quality control, HRV indices, sensitivity analysis, and the limits of repeated-measures agreement."},
  {"id": "garmin-ecg-validation-study-design", "title": "Garmin 可以取代 ECG 嗎？從公開證據到兩人三設備先導實驗", "date": "2026-09-03", "category": "research-methods", "tags": ["Garmin", "ECG", "PPG", "HRV", "效度研究", "Bland–Altman"], "description": "整合Garmin公開驗證研究與兩人三設備先導結果，分層解讀靜息Mean HR、Mean NN、SDNN、RMSSD及動作QC，並建立正式方法比較研究路徑。", "titleEn": "Can a Garmin Watch Replace ECG? From Published Evidence to a Two-Person, Three-Device Pilot", "descriptionEn": "Combines published Garmin validation studies with pilot results, interprets resting mean HR, mean NN, SDNN, RMSSD, and motion QC by tier, and outlines a formal method-comparison study."},
  {"id": "outdoor-hiking-health-mind-review", "title": "走進山林，身體和情緒會發生什麼？戶外健行的多層次效益", "date": "2026-09-30", "category": "popular-science", "tags": ["個人興趣", "戶外健行", "自然暴露", "運動與情緒", "公共衛生"], "description": "從整合性綜述理解健行如何同時結合運動、自然與社會刺激，整理心肺、情緒與社區效益，也辨認健行和一般步行不能混為一談的證據限制。", "titleEn": "What Happens to Body and Mood When You Walk into the Mountains? The Layered Benefits of Hiking", "descriptionEn": "An integrative review of how hiking combines exercise, nature, and social stimulation; cardiorespiratory, emotional, and community benefits; and why hiking evidence cannot simply be equated with ordinary walking."},
  {"id": "traditional-medicine-modern-body-science-series", "title": "傳統醫學與現代身體科學：跨領域科普系列", "date": "2026-09-24", "category": "popular-science", "tags": ["中醫", "跨領域研究", "運動傷害", "認知科學", "美顏科學", "循證醫學"], "description": "規劃中醫人體觀、運動傷害、情緒與認知、美顏科學及研究判讀五條跨領域文章路線，並建立論文圖片授權、證據分級與安全說明規則。", "titleEn": "Traditional Medicine and Modern Body Science: An Interdisciplinary Series", "descriptionEn": "A plan for five article tracks—traditional views of the body, sports injury, emotion and cognition, aesthetic science, and reading research critically—with rules for figure licensing, evidence grading, and safety statements."},
  {"id": "kampo-extracts-renal-function-propensity-study", "title": "漢方藥可能保護腎功能嗎？從九年觀察研究讀懂 eGFR 與傾向分數配對", "date": "2026-09-24", "category": "popular-science", "tags": ["Kampo", "漢方", "腎功能", "CKD", "eGFR", "傾向分數"], "description": "解析長期日本漢方萃取製劑與腎功能變化的配對觀察研究，說明 eGFR slope、傾向分數、主要結果及無法直接推論因果的原因。", "titleEn": "Could Kampo Extracts Protect Kidney Function? Reading eGFR and Propensity-Score Matching in a Nine-Year Observational Study", "descriptionEn": "Unpacks a matched observational study of long-term Japanese Kampo extract use and kidney function: eGFR slope, propensity scores, the main results, and why causation cannot be inferred directly."},
  {"id": "hrv-bbi-rri-ibi-nni", "title": "從一次心跳開始：BBI、RRI、IBI 與 NNI 到底有什麼不同？", "date": "2026-08-26", "category": "learning-foundations", "tags": ["HRV", "BBI", "RRI", "NNI", "PPG", "ECG"], "description": "HRV 每日學習第一篇：從 ECG R peak、腕式 PPG 脈搏波與品質控制，分清 IBI、BBI、RRI、PPI 與 NNI。", "titleEn": "Starting from a Single Heartbeat: What Are the Differences Among BBI, RRI, IBI, and NNI?", "descriptionEn": "The first daily HRV lesson: telling IBI, BBI, RRI, PPI, and NNI apart, from ECG R peaks and wrist PPG pulse waves to quality control."},
  {"id": "hrv-dvc-preprocessing-imputation", "title": "訊號失真與數據缺損的救星：DVC 自適應高斯填補法如何拯救你的心率變異度（HRV）", "date": "2026-08-26", "category": "data-analysis", "tags": ["HRV", "自律神經", "DVC 演算法", "穿戴式裝置", "數據插補", "訊號前處理"], "description": "介紹 Benchekroun et al. (2022) 發表於 Sensors 期刊的動態 HRV 預處理方法（DVC）。探討智慧手錶/手環在運動與日常中產生連續斷訊與偽峰時，如何透過自適應高斯採樣還原心臟天然波動特徵，提高壓力預測與自律神經評估的精準度。", "titleEn": "Rescuing Corrupted and Missing Signals: How DVC Adaptive Gaussian Imputation Protects Heart Rate Variability (HRV)", "descriptionEn": "Introduces the dynamic HRV preprocessing method (DVC) of Benchekroun et al. (2022, Sensors): how adaptive Gaussian sampling restores natural cardiac variability when smartwatches lose signal or produce artifact peaks during exercise and daily life."},
  {"id": "cognitive-neuroscience-learning-map", "title": "認知神經科學學習地圖：從大腦、認知到情緒", "date": "2026-08-25", "category": "learning-foundations", "tags": ["認知神經科學", "大腦", "認知", "情緒", "學習地圖"], "description": "以神經系統基礎、認知功能、情緒機制、研究方法與整合推論五層，建立可學習、複習與深化的認知神經科學路徑。", "titleEn": "Cognitive Neuroscience Learning Map: From the Brain to Cognition and Emotion", "descriptionEn": "A five-layer path—neural foundations, cognitive functions, emotion mechanisms, research methods, and integrative inference—designed for learning, review, and deepening.", "bodyEn": true},
  {"id": "exercise-physiology-learning-map", "title": "運動生理學學習地圖：從急性反應到運動處方", "date": "2026-08-25", "category": "learning-foundations", "tags": ["運動生理學", "能量系統", "心肺適能", "運動處方", "學習地圖"], "description": "由能量代謝、神經肌肉與心肺反應，逐步進入訓練適應、測量與個別化運動處方。", "titleEn": "Exercise Physiology Learning Map: From Acute Responses to Exercise Prescription", "descriptionEn": "From energy metabolism and neuromuscular and cardiorespiratory responses to training adaptation, measurement, and individualized exercise prescription.", "bodyEn": true},
  {"id": "human-anatomy-learning-map", "title": "人體解剖學學習地圖：用結構理解動作與生理", "date": "2026-08-25", "category": "learning-foundations", "tags": ["人體解剖學", "肌肉骨骼", "神經系統", "心血管", "學習地圖"], "description": "從解剖方位、組織與器官系統出發，把肌肉骨骼、神經與心肺結構連回動作、傷害與生理量測。", "titleEn": "Human Anatomy Learning Map: Understanding Movement and Physiology Through Structure", "descriptionEn": "From anatomical position, tissues, and organ systems, connecting musculoskeletal, nervous, and cardiopulmonary structures to movement, injury, and physiological measurement.", "bodyEn": true},
  {"id": "athletic-training-learning-map", "title": "運動傷害防護學習地圖：從風險辨識到重返運動", "date": "2026-08-25", "category": "learning-foundations", "tags": ["運動傷害防護", "臨床評估", "急性照護", "復健", "重返運動"], "description": "整理預防、臨床評估、急性照護、治療介入、復健與重返運動的循證學習路徑。", "titleEn": "Athletic Training Learning Map: From Risk Identification to Return to Sport", "descriptionEn": "An evidence-based path through prevention, clinical assessment, acute care, treatment, rehabilitation, and return to sport.", "bodyEn": true},
  {"id": "eeg-learning-map", "title": "EEG 學習地圖：從神經生理、設備到可重現分析", "date": "2026-08-25", "category": "learning-foundations", "tags": ["EEG", "腦波設備", "訊號處理", "品質控制", "學習地圖"], "description": "把腦電生理、電極與放大器、實驗設計、前處理、時頻分析及品質控制連成完整路徑。", "titleEn": "EEG Learning Map: From Neurophysiology and Equipment to Reproducible Analysis", "descriptionEn": "Links brain electrophysiology, electrodes and amplifiers, experimental design, preprocessing, time-frequency analysis, and quality control into one path.", "bodyEn": true},
  {"id": "hrv-learning-map", "title": "HRV 學習地圖：從自律神經、感測設備到指標解讀", "date": "2026-08-25", "category": "learning-foundations", "tags": ["HRV", "自律神經", "ECG", "PPG", "非線性分析"], "description": "從心臟與自律神經生理、ECG／PPG 量測，到 BBI 清理、時域、頻域、非線性指標及研究解讀。", "titleEn": "HRV Learning Map: From the Autonomic Nervous System and Sensors to Interpreting Indices", "descriptionEn": "From cardiac and autonomic physiology and ECG/PPG measurement to BBI cleaning, time-domain, frequency-domain, and nonlinear indices, and research interpretation.", "bodyEn": true},
  {"id": "marathon-hiit-autonomic-remodeling", "title": "從「減重」到「心臟調頻」：馬拉松長跑與 HIIT 對自律神經的重塑奇蹟", "date": "2026-08-25", "category": "popular-science", "tags": ["自律神經", "馬拉松長跑", "HIIT", "心率變異度 (HRV)", "運動適應"], "description": "介紹 Wang et al. (2025) 的最新運動介入研究：為期兩個月的馬拉松慢跑與 HIIT，如何顯著調降青年族群的體重與 BMI，並對心臟副交感迷走神經活性（RMSSD、pNN50）進行深度的適應性重塑。", "titleEn": "Beyond Weight Loss: How Marathon Running and HIIT Retune the Autonomic Nervous System", "descriptionEn": "Summarizes Wang et al. (2025): a two-month marathon-running and HIIT intervention in young adults that reduced body weight and BMI and remodeled cardiac parasympathetic (vagal) activity (RMSSD, pNN50)."},
  {"id": "notion-antigravity-notebooklm-vocabulary-workflow", "title": "從 Notion 單字庫到 Podcast：可查核的 Antigravity × NotebookLM 單字工作流", "date": "2026-08-25", "category": "ai-tools", "tags": ["AI 工作流", "Notion", "Antigravity", "NotebookLM", "多益學習", "Podcast", "知識管理"], "description": "用 Notion 收集可追溯的單字與語境，讓 Antigravity 產生待確認草稿，再把已查核內容匯入 NotebookLM 製作 Audio Overview；同時說明資料結構、安全、人工驗證與學習成效評估。", "titleEn": "From a Notion Word Bank to a Podcast: A Verifiable Antigravity × NotebookLM Vocabulary Workflow", "descriptionEn": "Collect traceable words and contexts in Notion, let Antigravity draft items for review, then import verified content into NotebookLM for an Audio Overview—covering data structure, safety, human verification, and learning evaluation."},
  {"id": "at-emt-1-course-radar", "title": "自製進修課程雷達：自動化追蹤 EMT-1 與運動傷害防護課程", "date": "2026-08-25", "category": "ai-tools", "tags": ["AI 應用", "Python 爬蟲", "運動傷害防護", "EMT-1", "Supabase", "Vercel"], "description": "從分散的 AT、EMT-1 公開課程，到 Python 清洗、Supabase 資料與權限管理、Vercel 靜態部署及 fallback 快照，完整拆解進修課程雷達的功能、架構、安全與資料品質。", "titleEn": "Building a Continuing-Education Course Radar for EMT-1 and Athletic Training", "descriptionEn": "From scattered public AT and EMT-1 listings to Python cleaning, Supabase data and access control, static Vercel deployment, and fallback snapshots: the tool's features, architecture, security, and data quality."},
  {"id": "fft-wavelet-eeg-time-frequency", "title": "FFT 與小波分析：從整段頻譜到 EEG 時間－頻率地圖", "date": "2026-08-14", "category": "research-methods", "tags": ["EEG", "FFT", "Welch PSD", "Morlet wavelet", "時間頻率分析"], "description": "從 sampling、Nyquist、頻率解析度與 spectral leakage，到 STFT、Morlet cycles、baseline 與 edge effects，並用互動工具比較 FFT 與小波結果。", "titleEn": "FFT and Wavelets: From a Whole-Signal Spectrum to an EEG Time–Frequency Map", "descriptionEn": "Sampling, the Nyquist limit, frequency resolution, and spectral leakage; STFT, Morlet cycles, baselines, and edge effects; with an interactive tool comparing FFT and wavelet results."},
  {"id": "data-types-tidy-research-data", "title": "資料類型與 Tidy Data：如何把研究資料整理成可分析的格式？", "date": "2026-08-14", "category": "data-analysis", "tags": ["資料整理", "Tidy Data", "資料字典", "可重現研究"], "description": "從測量尺度、觀察單位與長寬格式，到資料字典、缺失值及驗證規則，建立能被正確理解與重現的研究資料。", "titleEn": "Data Types and Tidy Data: Organizing Research Data into an Analyzable Format", "descriptionEn": "From measurement scales, units of observation, and long versus wide formats to data dictionaries, missing values, and validation rules, so that research data can be understood correctly and reproduced."},
  {"id": "research-data-visualization", "title": "不要只畫平均數：研究資料視覺化的選圖與判讀原則", "date": "2026-08-14", "category": "data-analysis", "tags": ["資料視覺化", "原始資料", "信賴區間", "重複量測"], "description": "依資料型態與研究設計選圖，正確區分 SD、SE 與 CI，並用原始點、配對線與分布揭露長條圖容易隱藏的資訊。", "titleEn": "Don't Plot Only the Means: Choosing and Reading Research Figures", "descriptionEn": "Choose figures by data type and study design, distinguish SD, SE, and CI correctly, and use raw points, paired lines, and distributions to reveal what bar charts hide."},
  {"id": "p-value-hypothesis-testing", "title": "P 值不是假設為真的機率：從假設檢定到正確研究解讀", "date": "2026-08-14", "category": "data-analysis", "tags": ["P 值", "假設檢定", "統計顯著", "研究解讀"], "description": "釐清 p 值的條件機率定義、顯著與不顯著的常見誤解，以及如何結合效果估計、信賴區間與研究設計報告結果。", "titleEn": "A p Value Is Not the Probability That the Hypothesis Is True: From Hypothesis Testing to Sound Interpretation", "descriptionEn": "Clarifies the conditional-probability definition of p, common misreadings of significant and nonsignificant results, and how to report findings together with effect estimates, confidence intervals, and study design."},
  {"id": "effect-size-confidence-interval-sample-size", "title": "效果量、信賴區間與樣本數：研究結果有多大、又有多確定？", "date": "2026-08-14", "category": "data-analysis", "tags": ["效果量", "信賴區間", "樣本數", "統計檢定力"], "description": "把原始與標準化效果、區間精確度、SESOI、power 與 precision-based planning 放進同一套研究規劃與結果判讀框架。", "titleEn": "Effect Size, Confidence Intervals, and Sample Size: How Big Is the Result, and How Certain Are We?", "descriptionEn": "Places raw and standardized effects, interval precision, SESOI, power, and precision-based planning in one framework for study planning and interpretation."},
  {"id": "multi-ai-research-team-workflow", "title": "Claude、Codex、Antigravity、Hermes：我的 AI 研究團隊如何分工", "date": "2026-08-14", "category": "ai-tools", "tags": ["AI 工作流", "多代理協作", "Claude", "Codex", "Hermes"], "description": "把四套 AI 工具安排成研究內容、程式實作、視覺驗證與長期排程的協作團隊，並建立避免檔案衝突、責任擴散與自動化偏誤的規則。", "titleEn": "Claude, Codex, Antigravity, and Hermes: How My AI Research Team Divides the Work", "descriptionEn": "Four AI tools arranged as a team for research content, code, visual verification, and scheduled tasks, with rules that prevent file conflicts, diffusion of responsibility, and automation bias."},
  {"id": "research-knowledge-stack-zotero-hackmd-notebooklm-github", "title": "Zotero、HackMD、NotebookLM 與 GitHub：研究資料到底該放哪裡？", "date": "2026-08-14", "category": "ai-tools", "tags": ["知識管理", "Zotero", "HackMD", "NotebookLM", "GitHub"], "description": "以單一事實來源與 FAIR 原則安排文獻、研究筆記、限定來源綜整、程式及版本，讓研究材料能互相連結又不產生多份衝突副本。", "titleEn": "Zotero, HackMD, NotebookLM, and GitHub: Where Should Research Material Live?", "descriptionEn": "Using a single source of truth and the FAIR principles to organize references, notes, source-limited synthesis, code, and versions so that materials link to each other without conflicting copies."},
  {"id": "ai-assisted-reproducible-research-workflow", "title": "從研究問題到可重現分析：我的 AI 輔助研究完整流程", "date": "2026-08-14", "category": "research-methods", "tags": ["AI 研究", "可重現研究", "資料分析", "研究設計", "版本控制"], "description": "從 estimand、分析計畫、原始資料保護與品質檢查，到模型診斷、效果估計、敏感度分析及可重現發布，說明 AI 可以參與與不能代替的判斷。", "titleEn": "From Research Question to Reproducible Analysis: My AI-Assisted Research Workflow", "descriptionEn": "From estimand, analysis plan, raw-data protection, and quality checks to model diagnostics, effect estimation, sensitivity analysis, and reproducible release—what AI can contribute and which judgments it cannot replace."},
  {"id": "audit-ai-statistical-analysis-results", "title": "如何查核 AI 產生的統計分析結果？八道驗證閘門與實用清單", "date": "2026-08-14", "category": "data-analysis", "tags": ["AI 統計", "統計查核", "模型診斷", "效果量", "可重現分析"], "description": "不以流暢文字判斷統計正確性；逐層檢查研究設計、資料完整性、程式、模型假設、效果解釋、樣本數、AI 限制與引用證據。", "titleEn": "How to Audit AI-Generated Statistical Results: Eight Verification Gates and a Practical Checklist", "descriptionEn": "Fluent text is not evidence of correct statistics. Check design, data integrity, code, model assumptions, effect interpretation, sample size, AI limitations, and cited evidence layer by layer."},
  {"id": "fitness-hrv-cognitive-performance", "title": "體適能較好，注意力就更穩嗎？從 HRV 看認知作業中的心身調節", "date": "2026-08-12", "category": "popular-science", "tags": ["心肺適能", "HRV", "持續注意", "認知功能", "研究解讀"], "description": "解讀一項比較高、低體適能年輕男性的研究：較高體適能與持續注意反應及較穩定的 HRV 有關，但不是所有認知能力都較好。", "titleEn": "Does Better Fitness Mean Steadier Attention? Brain–Body Regulation in Cognitive Tasks, Seen Through HRV", "descriptionEn": "Interprets a study comparing young men with higher and lower fitness: higher fitness was associated with sustained-attention responses and steadier HRV, but not with better performance on every cognitive measure."},
  {"id": "open-source-research-statistics-skills", "title": "開源研究 Skills 怎麼選？文獻、統計與研究寫作工具箱", "date": "2026-08-11", "category": "ai-tools", "tags": ["開源軟體", "AI Skills", "文獻研究", "統計分析", "研究工作流"], "description": "盤點具有明確 MIT、BSD-3-Clause 或 Apache-2.0 授權的學術研究與統計 Skills，說明用途、適用階段與再利用注意事項。", "titleEn": "Choosing Open-Source Research Skills: A Toolkit for Literature, Statistics, and Scientific Writing", "descriptionEn": "A survey of academic and statistics skills with clear MIT, BSD-3-Clause, or Apache-2.0 licenses, explaining their uses, suitable research stages, and reuse considerations."},
  {"id": "ten-design-skills-academic-website", "title": "十套前端設計 Skills 都要裝嗎？以學術研究與個人網站為例的選擇指南", "date": "2026-08-11", "category": "ai-tools", "tags": ["AI Skills", "網站設計", "學術研究", "工具評估"], "description": "比較十套熱門前端設計 Skills，辨認哪些適合研究視覺化、個人學術網站與長文呈現，以及為什麼安裝越多不一定越好。", "titleEn": "Do You Need All Ten Front-End Design Skills? A Selection Guide for Academic Research and Personal Websites", "descriptionEn": "Compares ten popular front-end design skills, identifies which suit research visualization, personal academic sites, and long-form pages, and explains why installing more is not always better."},
  {"id": "research-update-1", "title": "身體活動如何影響大腦健康？", "date": "2026-07-28", "category": "popular-science", "tags": ["運動", "大腦健康", "執行功能"], "description": "整理身體活動、認知功能、情緒調節與神經可塑性之間的重要連結。", "titleEn": "How Does Physical Activity Affect Brain Health?", "descriptionEn": "An overview of key links among physical activity, cognitive function, emotion regulation, and neuroplasticity."},
  {"id": "python-statistics-pipeline", "title": "從研究設計到報告：Python 統計分析 Pipeline 的核心原則", "date": "2026-08-03", "category": "data-analysis", "tags": ["Python", "統計分析", "可重現研究"], "description": "統計分析不只是執行檢定；從研究設計、資料驗證到效果量與報告，每一步都需要留下判斷依據。", "titleEn": "From Study Design to Report: Core Principles of a Python Statistics Pipeline", "descriptionEn": "Statistical analysis is more than running tests. From study design and data validation to effect sizes and reporting, every step should leave a record of the judgment behind it."},
  {"id": "post-hoc-power-confidence-interval", "title": "統計不顯著後，要算 Post-hoc Power 嗎？從信賴區間看懂研究結果", "date": "2026-08-06", "category": "data-analysis", "tags": ["統計分析", "Statistical Power", "信賴區間", "MCID", "等效性檢定"], "description": "Observed post-hoc power 常只是 p 值的回音；改用效果量、信賴區間、重要效果門檻與敏感度分析，才能分辨接近零與結果不精確。", "titleEn": "Should You Compute Post-hoc Power After a Nonsignificant Result? Reading Results Through Confidence Intervals", "descriptionEn": "Observed post-hoc power is often just an echo of the p value. Effect sizes, confidence intervals, smallest effects of interest, and sensitivity analysis distinguish a near-zero effect from an imprecise estimate."},
  {"id": "data-analysis-workflow", "title": "數據如何變成結論？從研究問題到可重現報告的分析流程", "date": "2026-08-06", "category": "data-analysis", "tags": ["數據分析", "研究設計", "統計推論", "可重現研究"], "description": "數據分析不只是選檢定與計算 p 值；從問題定義、資料清理、探索、模型診斷到效果估計，整理一套能被檢查與重現的完整流程。", "titleEn": "How Does Data Become a Conclusion? An Analysis Workflow from Research Question to Reproducible Report", "descriptionEn": "Data analysis is more than choosing a test and computing p. A complete, checkable, and reproducible workflow from question definition, data cleaning, and exploration to model diagnostics and effect estimation."},
  {"id": "eeg-preprocessing-principles", "title": "EEG 前處理不是按下按鈕：八個步驟與品質檢查", "date": "2026-08-03", "category": "research-methods", "tags": ["EEG", "EEGLAB", "訊號處理"], "description": "從原始腦電訊號到可分析資料，整理濾波、重參考、壞道、ICA 與品質紀錄的完整思路。", "titleEn": "EEG Preprocessing Is Not Pressing a Button: Eight Steps and Quality Checks", "descriptionEn": "From raw EEG to analyzable data: the reasoning behind filtering, re-referencing, bad channels, ICA, and quality records."},
  {"id": "teleportation-reaction-time-task", "title": "反應時間與移動時間有何不同？認識瞬間移動認知作業", "date": "2026-08-03", "category": "research-methods", "tags": ["認知作業", "反應時間", "資料品質"], "description": "用一個簡單的點擊作業，理解大腦開始反應與身體完成動作其實是兩段不同的歷程。", "titleEn": "Reaction Time Versus Movement Time: Understanding the Teleportation Cognitive Task", "descriptionEn": "A simple click task shows that when the brain begins to respond and when the body finishes the movement are two different processes."},
  {"id": "garmin-raw-data-hrv", "title": "從手錶 PPG 到 HRV：交感、副交感與 Poincaré plot", "date": "2026-08-05", "category": "data-analysis", "tags": ["Garmin", "HRV", "PPG", "Poincaré plot", "生理訊號"], "description": "完整理解 BBI、ECG 與腕式 PPG 的量測原理，以及時域、頻域、Poincaré plot、entropy、DFA 與 RQA 等 HRV 指標的限制。", "titleEn": "From Wrist PPG to HRV: Sympathetic and Parasympathetic Activity and the Poincaré Plot", "descriptionEn": "How BBI, ECG, and wrist PPG measure heartbeats, and the limits of time-domain, frequency-domain, Poincaré, entropy, DFA, and RQA indices of HRV."},
  {"id": "hermes-telegram-academic-brief", "title": "讓 Hermes 每天把學術文章送到手機：免費模型、Telegram 與排程", "date": "2026-08-05", "category": "ai-tools", "tags": ["Hermes", "Telegram", "自動排程", "AI Agent"], "description": "從 Hermes 架構、Session、Memory 與 Skills，到模型選擇、Telegram 安全設定及每天 8 點的 cronjob，完整建立可查核的學術文獻推送。", "titleEn": "Delivering Daily Scholarly Articles to Your Phone with Hermes: Free Models, Telegram, and Scheduling", "descriptionEn": "From Hermes architecture, sessions, memory, and skills to model choice, Telegram safety settings, and an 8 a.m. cron job: a complete, verifiable literature-push setup."},
  {"id": "ai-tools-skills-research-workflow", "title": "把 AI 工具連接變成可重用 Skills：我的 GitHub 研究工作流", "date": "2026-08-03", "category": "ai-tools", "tags": ["AI Skills", "GitHub", "Gemini Notebook", "研究工作流"], "description": "用 AI-tools-skills 串接 Gemini Notebook、GitHub、Zotero 與 HackMD，再延伸到完整的學術研究技能流程。", "titleEn": "Turning AI Tool Connections into Reusable Skills: My GitHub Research Workflow", "descriptionEn": "Using AI-tools-skills to connect Gemini Notebook, GitHub, Zotero, and HackMD, then extending it into a complete academic research skill workflow."},
  {"id": "ai-academic-skills-paper-screening-grants", "title": "文獻篩選到計畫書撰寫：把 AI-academic-skills 拆成找、評、寫三步驟", "date": "2026-08-05", "category": "ai-tools", "tags": ["AI Skills", "文獻評讀", "計畫書撰寫", "GRADE", "Zotero", "NotebookLM"], "description": "文獻篩選與計畫書撰寫是研究工作中最花時間的兩段流程。整理 AI-academic-skills 中的 litpilot、paper-review、paper-digest 與 research-grants，並加上把既有 Zotero 收藏與 NotebookLM 綜整一起納入評讀的串接流程。", "titleEn": "From Literature Screening to Grant Writing: AI-academic-skills in Three Steps—Find, Appraise, Write", "descriptionEn": "Literature screening and proposal writing are the two most time-consuming stages of research. This post organizes litpilot, paper-review, paper-digest, and research-grants, and adds a workflow that appraises an existing Zotero collection together with a NotebookLM synthesis."},
  {"id": "hhsa-nonlinear-eeg", "title": "從 EMD、瞬時頻率到 HHSA：如何看見腦波的振幅調變？", "date": "2026-08-14", "category": "research-methods", "tags": ["EEG", "HHSA", "EMD", "瞬時頻率", "跨頻耦合"], "description": "從非平穩與非線性的差異、EMD 與 IMF，到 HHSA 的 carrier × AM frequency 表徵，完整說明分析流程、應用邊界與可重現研究要點。", "titleEn": "From EMD and Instantaneous Frequency to HHSA: How Can We See Amplitude Modulation in Brain Waves?", "descriptionEn": "From nonstationary versus nonlinear signals, EMD, and IMFs to the carrier × AM-frequency representation of HHSA: the analysis workflow, application boundaries, and reproducibility points."},
  {"id": "cardsort-cognitive-flexibility-task", "title": "規則悄悄換了，你多快發現？認識圖卡分類作業與認知彈性", "date": "2026-08-05", "category": "research-methods", "tags": ["認知作業", "執行功能", "認知彈性"], "description": "圖卡分類作業用雙重規則系統測量認知彈性：切換代價與難度負荷兩個指標，分別代表規則轉換與選項增加的認知成本。", "titleEn": "The Rule Quietly Changed—How Fast Do You Notice? The Card-Sorting Task and Cognitive Flexibility", "descriptionEn": "The card-sorting task uses a dual-rule system to measure cognitive flexibility with two indices, switch cost and difficulty load, reflecting the cost of changing rules and of adding options."},
  {"id": "conflict-inhibitory-control-task", "title": "當直覺是錯的，你需要多久踩剎車？認識方向感作業與抑制控制", "date": "2026-08-05", "category": "research-methods", "tags": ["認知作業", "執行功能", "抑制控制"], "description": "方向感作業用一致／不一致箭頭測量抑制控制：從一致性效果到 Delta Plot、Gratton Effect，拆解抑制歷程的動態變化。", "titleEn": "When Your Instinct Is Wrong, How Long Do You Need to Brake? The Direction Task and Inhibitory Control", "descriptionEn": "The direction task uses congruent and incongruent arrows to measure inhibitory control, from the congruency effect to delta plots and the Gratton effect, showing how inhibition changes dynamically."},
  {"id": "pathend-spatial-working-memory-task", "title": "記住位置還不夠，要在腦中走一遍：認識路徑終點 II 與空間工作記憶", "date": "2026-08-05", "category": "research-methods", "tags": ["認知作業", "工作記憶", "空間認知"], "description": "路徑終點 II 作業要求玩家記住箭頭位置與方向，並在腦中模擬沿路徑行走，同時涉及空間工作記憶與抗干擾能力。", "titleEn": "Remembering Locations Is Not Enough—You Must Walk Through Them in Your Head: PathEnd II and Spatial Working Memory", "descriptionEn": "PathEnd II asks players to remember arrow positions and directions and mentally simulate walking along the path, engaging spatial working memory and resistance to interference."},
  {"id": "seqclick-working-memory-span-task", "title": "記住內容不夠，還要記住順序：認識順向點擊作業與工作記憶廣度", "date": "2026-08-05", "category": "research-methods", "tags": ["認知作業", "工作記憶", "Corsi測驗"], "description": "順向點擊作業是 Corsi 積木敲擊測驗的數位化版本，測量視覺空間工作記憶廣度，並拆解出校正動作時間後的純記憶處理指標。", "titleEn": "Remembering Content Is Not Enough—You Must Remember Order: The Forward Click Task and Working Memory Span", "descriptionEn": "The forward click task is a digital version of the Corsi block-tapping test that measures visuospatial working memory span and extracts a pure memory index after correcting for movement time."}
];

let cachedPosts = null;
async function fetchSiteFile(path, timeoutMs = 10000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const separator = path.includes('?') ? '&' : '?';
    const response = await fetch(`${path}${separator}v=${SITE_VERSION}`, {
      cache: 'no-cache',
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Unable to load ${path} (${response.status})`);
    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function getPosts() {
  if (cachedPosts) return cachedPosts;
  try {
    const response = await fetchSiteFile('posts.json', 2500);
    cachedPosts = await response.json();
    return cachedPosts;
  } catch (e) {
    console.warn('Using embedded POSTS_DATA fallback');
  }
  cachedPosts = POSTS_DATA;
  return cachedPosts;
}

function newestFirst(posts) {
  return [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
}

function formatPostDate(value) {
  const parts = String(value || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(part => !Number.isFinite(part))) return value || '';
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-TW' : 'en-US', {
    year: 'numeric', month: lang === 'zh' ? 'long' : 'short', day: 'numeric', timeZone: 'UTC'
  }).format(date);
}

function categoryLabel(category) {
  return t().categories.find(item => item[0] === category)?.[1] || category;
}

// Topic and type of an article (topics.js); an article that is not listed there falls back to its category.
function topicLabel(post) {
  return window.SiteTopics?.badge(post.id, lang) || categoryLabel(post.category);
}

function postTitle(post) {
  return (lang === 'en' && post.titleEn) || post.title || '';
}

function postDescription(post) {
  return (lang === 'en' && post.descriptionEn) || post.description || '';
}

function tagList(post) {
  if (lang === 'en' && !Array.isArray(post.tagsEn)) return '';
  if (!Array.isArray(post.tags) || post.tags.length === 0) return '';
  return `<div class="tag-list" aria-label="${lang === 'zh' ? '文章標籤' : 'Article tags'}">${(lang === 'en' ? post.tagsEn : post.tags).map(tag => `<span>${tag}</span>`).join('')}</div>`;
}

function postRow(post) {
  return `<a class="post-card" href="#/post/${post.id}">
    <div class="post-meta">${categoryLabel(post.category)}<br><time datetime="${post.date}">${formatPostDate(post.date)}</time></div>
    <div><h3>${postTitle(post)}</h3><p>${postDescription(post)}</p></div>
    <span class="post-arrow" aria-hidden="true">→</span>
  </a>`;
}

const interestPageContent = {
  zh: {
    eyebrow: 'Personal interests & digital work',
    title: '興趣與作品',
    lead: '研究之外，我也把旅行、戶外活動、傳統醫學與身體文化等興趣，整理成可使用的數位工具與可查核的科普內容。',
    scopeTitle: '與學術成果分開，但保留同樣的查核標準',
    scopeText: '這裡收錄個人興趣、AI 協作原型與生活實作；它們不是期刊論文或正式研究成果，但仍重視來源、資訊時效、隱私與使用限制。',
    projectsTitle: '旅行規劃工具',
    projectsLead: '把分散的交通、行程與共同決策資訊，整理成旅途中能直接使用的介面。',
    openProject: '開啟作品 ↗',
    allProjects: '查看全部興趣與作品 →',
    projects: [
      { category: '山林旅行規劃', title: '阿里山大眾運輸登山攻略', description: '整合交通班次、步道路線、裝備、住宿與預算，協助以大眾運輸規劃山林行程。', tags: ['戶外健行', '旅行規劃', '互動網站'], href: 'https://alishangogo.netlify.app/' },
      { category: '團體旅行規劃', title: '宜蘭慢活漫遊隨身 App', description: '將多人行程、交通導航、分帳、採買與旅途活動集中在同一個隨身介面。', tags: ['團體旅行', '生活工具', 'AI 協作'], href: 'https://yilan87.netlify.app/' }
    ],
    readingLabel: '戶外與生活興趣',
    readingTitle: '把旅行經驗延伸為可查核的知識',
    readingText: '除了規劃行程，我也會從研究文獻理解戶外活動可能帶來的身體、情緒與社會效益，並清楚區分直接證據、合理推論與尚未確定之處。',
    readingLink: '閱讀健行科普文章 →',
    traditionLabel: '傳統醫學與身體文化',
    traditionTitle: '從個人興趣出發，練習跨領域與循證判讀',
    traditionText: '我以對傳統醫學有興趣的研究生身分，探索中醫人體觀與解剖、運動傷害、認知情緒及美顏科學之間的研究問題；內容著重文獻來源、證據層級與安全界線，不取代專業醫療建議。',
    traditionLink: '查看傳統醫學跨領域系列 →',
    principlesTitle: '數位實作原則',
    principles: [
      ['從真實需求開始', '先處理交通、分工、預算或資訊查找等具體問題，再決定需要哪些功能。'],
      ['AI 協作但保留判斷', '使用 AI 加速整理與原型製作，內容結構、取捨與公開範圍仍由我確認。'],
      ['查核、時效與隱私', '公開前移除不必要的個人資訊；會變動的資料則提醒讀者回到官方來源確認。']
    ],
    noteTitle: '使用提醒',
    noteText: '以上為個人興趣與實驗性專案，不屬於學術成果。交通、票價、天氣、營業與住宿資訊可能變動，行前請以官方來源為準。'
  },
  en: {
    eyebrow: 'Personal interests & digital work',
    title: 'Interests & projects',
    lead: 'Beyond research, I turn interests in travel, outdoor activity, traditional medicine, and body culture into usable digital tools and evidence-aware public writing.',
    scopeTitle: 'Separate from academic output, with the same care for verification',
    scopeText: 'This page collects personal interests, AI-assisted prototypes, and practical experiments. They are not peer-reviewed research outputs, but sources, freshness, privacy, and limitations still matter.',
    projectsTitle: 'Travel planning tools',
    projectsLead: 'Interfaces that turn scattered transport, itinerary, and group-decision information into something usable during a trip.',
    openProject: 'Open project ↗',
    allProjects: 'View all interests & projects →',
    projects: [
      { category: 'Mountain travel planning', title: 'Alishan Public-Transit Hiking Guide', description: 'Combines transit, trails, equipment, lodging, and budgeting for planning a mountain trip without a car.', tags: ['Hiking', 'Trip planning', 'Interactive web'], href: 'https://alishangogo.netlify.app/' },
      { category: 'Group travel planning', title: 'Yilan Slow-Travel Companion', description: 'Brings group itineraries, navigation, expense splitting, shopping, and activities into one pocket interface.', tags: ['Group travel', 'Everyday tool', 'AI-assisted'], href: 'https://yilan87.netlify.app/' }
    ],
    readingLabel: 'Outdoor & everyday interests',
    readingTitle: 'Turning travel experiences into verifiable knowledge',
    readingText: 'Alongside trip planning, I use research literature to examine the physical, emotional, and social effects of outdoor activity while separating direct evidence, reasonable inference, and uncertainty.',
    readingLink: 'Read the hiking science article →',
    traditionLabel: 'Traditional medicine & body culture',
    traditionTitle: 'Using a personal interest to practice interdisciplinary evidence appraisal',
    traditionText: 'As a graduate student interested in traditional medicine, I explore research questions linking traditional views of the body with anatomy, sports injury, cognition and emotion, and aesthetic science. The series foregrounds sources, levels of evidence, and safety boundaries rather than replacing professional medical advice.',
    traditionLink: 'Explore the interdisciplinary series →',
    principlesTitle: 'Principles for digital experiments',
    principles: [
      ['Start with a real need', 'Address concrete problems such as transport, coordination, budgeting, or finding information before choosing features.'],
      ['Use AI, retain judgment', 'AI accelerates synthesis and prototyping, while I remain responsible for structure, trade-offs, and what becomes public.'],
      ['Verify, date, and protect', 'Remove unnecessary personal information before publishing and direct readers to official sources for changing details.']
    ],
    noteTitle: 'Important note',
    noteText: 'These are personal, experimental projects rather than academic outputs. Transit, fares, weather, business hours, and lodging information may change; verify details with official sources before travelling.'
  }
};

function renderInterests() {
  const content = interestPageContent[lang] || interestPageContent.zh;
  app.innerHTML = `<div class="page-shell interests-page">
    <header class="interests-hero"><p class="eyebrow">${content.eyebrow}</p><h1>${content.title}</h1><p>${content.lead}</p></header>
    <section class="interests-scope" aria-labelledby="interests-scope-title"><span aria-hidden="true">00</span><div><h2 id="interests-scope-title">${content.scopeTitle}</h2><p>${content.scopeText}</p></div></section>
    <section class="interests-projects" aria-labelledby="interests-projects-title">
      <header class="interests-section-heading"><p class="eyebrow">Digital projects</p><h2 id="interests-projects-title">${content.projectsTitle}</h2><p>${content.projectsLead}</p></header>
      <div class="interests-project-list">${content.projects.map((project, index) => `<article class="interests-project-row"><span class="interests-project-index" aria-hidden="true">0${index + 1}</span><div class="interests-project-title"><small>${project.category}</small><h3>${project.title}</h3></div><div class="interests-project-copy"><p>${project.description}</p><ul aria-label="${lang === 'zh' ? '作品標籤' : 'Project tags'}">${project.tags.map(tag => `<li>${tag}</li>`).join('')}</ul></div><a href="${project.href}" target="_blank" rel="noopener noreferrer" aria-label="${content.openProject.replace(' ↗', '')}${lang === 'zh' ? '：' : ': '}${project.title}${lang === 'zh' ? '（另開新視窗）' : ' (opens in a new window)'}">${content.openProject}</a></article>`).join('')}</div>
    </section>
    <section class="interests-feature" aria-labelledby="interests-reading-title"><span class="interests-feature-index" aria-hidden="true">03</span><div><p class="interests-feature-label">${content.readingLabel}</p><h2 id="interests-reading-title">${content.readingTitle}</h2><p>${content.readingText}</p><a href="#/post/outdoor-hiking-health-mind-review">${content.readingLink}</a></div></section>
    <section class="interests-feature interests-feature-tradition" aria-labelledby="interests-tradition-title"><span class="interests-feature-index" aria-hidden="true">04</span><div><p class="interests-feature-label">${content.traditionLabel}</p><h2 id="interests-tradition-title">${content.traditionTitle}</h2><p>${content.traditionText}</p><a href="#/post/traditional-medicine-modern-body-science-series">${content.traditionLink}</a></div></section>
    <section class="interests-principles" aria-labelledby="interests-principles-title"><h2 id="interests-principles-title">${content.principlesTitle}</h2><div>${content.principles.map((principle, index) => `<article><span>0${index + 1}</span><h3>${principle[0]}</h3><p>${principle[1]}</p></article>`).join('')}</div></section>
    <aside class="interests-note"><h2>${content.noteTitle}</h2><p>${content.noteText}</p></aside>
  </div>`;
}

// Progressive enhancement for the profile photo: the image remains visible when
// WebGL is unavailable, and becomes a draggable rubber sheet when it is supported.
const PROFILE_PHOTO = 'assets/profile.webp';
let faceHandles = [];
let faceMountVersion = 0;

function destroyProfileFaces() {
  faceMountVersion += 1;
  faceHandles.forEach(handle => handle?.destroy?.());
  faceHandles = [];
}

function mountProfileFaces() {
  if (!PROFILE_PHOTO || !window.FaceSquishUI) return;
  const mountVersion = faceMountVersion;
  const hint = lang === 'zh' ? '拖曳看看' : 'Drag me';
  const alt = lang === 'zh'
    ? '吳亭葶的個人照片；可用滑鼠、手指或方向鍵輕推照片'
    : 'Portrait of Ting-Ting Wu; drag it with a pointer or nudge it with the arrow keys';
  document.querySelectorAll('.avatar-wrap, .about-avatar > span').forEach(box => {
    const round = box.matches('.about-avatar > span');
    window.FaceSquishUI.mount(box, {
      src: PROFILE_PHOTO,
      alt,
      hint,
      aspect: round ? 1 : 0.8,
      focusY: round ? 0.25 : 0.3
    }).then(handle => {
      if (mountVersion !== faceMountVersion || !box.isConnected) handle.destroy();
      else faceHandles.push(handle);
    }).catch(() => {});
  });
}

async function renderHome() {
  const allPosts = newestFirst((await getPosts()).filter(post => post.id !== 'publications' && post.category !== 'learning-foundations'));
  const posts = allPosts.slice(0, 2);
  const everyPost = await getPosts();
  const titleOf = id => postTitle(everyPost.find(post => post.id === id) || { title: id });
  const c = t();
  const portal = lang === 'zh' ? {
    eyebrow: '研究入口',
    title: '從你想做的事開始',
    lead: '第一次來不必先理解網站架構。選一個目的，直接進入研究框架、學習路徑、互動作業或公開研究資源。',
    items: [
      ['01', '理解我的研究', '從核心問題、腦—身體機制到運動處方，看見研究主軸如何串在一起。', '研究框架 · 方法 · 學術發表', '#/research'],
      ['02', '建立專業知識', '依認知神經科學、EEG、HRV、運動生理與統計主線，循序學習與複習。', '8 條學習路徑', '#/learning'],
      ['03', '親手體驗作業', '用自己的反應時間理解注意、抑制、情緒知覺與訊號分析概念。', '互動實驗 · 瀏覽器內完成', '#/lab'],
      ['04', '使用公開資源', '查看研究文章、資料分析紀錄、原始碼與可重現工作流程。', 'Writing · GitHub · Open workflow', 'https://github.com/wttntpc']
    ]
  } : {
    eyebrow: 'Research portal',
    title: 'Start with what you want to do',
    lead: 'You do not need to learn the site structure first. Choose a goal and go directly to the research framework, learning routes, interactive tasks, or open resources.',
    items: [
      ['01', 'Understand my research', 'See how the core questions connect brain–body mechanisms, exercise prescription, and outcomes.', 'Framework · methods · publications', '#/research'],
      ['02', 'Build the foundations', 'Follow routes through cognitive neuroscience, EEG, HRV, exercise physiology, and statistics.', '8 learning routes', '#/learning'],
      ['03', 'Try a task yourself', 'Use your own response times to explore attention, inhibition, emotion perception, and signal concepts.', 'Interactive · runs in your browser', '#/lab'],
      ['04', 'Use open resources', 'Explore research writing, analysis notes, source code, and reproducible workflows.', 'Writing · GitHub · open workflow', 'https://github.com/wttntpc']
    ]
  };
  app.innerHTML = `<div class="page-shell home-shell">
    <section class="profile-hero">
      <div class="profile-rail">
        <p class="profile-kicker">${lang === 'zh' ? '研究者檔案 · 01' : 'Research profile · 01'}</p>
        <div class="avatar-wrap"><img src="${PROFILE_PHOTO}" width="800" height="854" fetchpriority="high" alt="${lang === 'zh' ? '吳亭葶的個人照片' : 'Portrait of Ting-Ting Wu'}"></div>
      </div>
      <div class="profile-id">
        <h1>${lang === 'zh' ? '吳亭葶' : 'Ting-Ting Wu'} <span>${lang === 'zh' ? 'Ting-Ting Wu' : '吳亭葶'}</span></h1>
        <p class="profile-role">${c.profileRole}</p>
        <p class="profile-pillars">${c.profilePillars}</p>
        <p class="profile-tagline">${c.heroTagline}</p>
        <p class="profile-intro">${c.heroLead}</p>
        <div class="profile-links"><a class="profile-primary" href="#/research">${lang === 'zh' ? '查看研究' : 'View research'}</a><a href="#/blog">${lang === 'zh' ? '閱讀文章' : 'Read writing'}</a><a href="mailto:tingwu.new@gmail.com">${c.contact}</a><a href="https://orcid.org/0009-0003-2432-9812" target="_blank" rel="noopener noreferrer">ORCID ↗</a><a href="https://scholar.google.com.tw/citations?user=uHNX07sAAAAJ&amp;hl=zh-TW" target="_blank" rel="noopener noreferrer">Scholar ↗</a></div>
      </div>
    </section>
    ${window.TopicMap?.render(lang, titleOf) || ''}
    <section class="home-portal" aria-labelledby="home-portal-title">
      <header class="home-portal-intro"><p>${portal.eyebrow}</p><h2 id="home-portal-title">${portal.title}</h2><span>${portal.lead}</span></header>
      <ol class="home-portal-list">${portal.items.map((item, index) => `<li class="${index === 0 ? 'home-portal-featured' : ''}"><a href="${item[4]}" ${item[4].startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}><span>${item[0]}</span><div><h3>${item[1]}</h3><p>${item[2]}</p><small>${item[3]}</small></div><i aria-hidden="true">${item[4].startsWith('http') ? '↗' : '→'}</i></a></li>`).join('')}</ol>
    </section>
    <div class="home-editorial-grid">
      <section class="home-block featured-publications"><div class="block-heading"><h2>${c.featuredTitle}</h2><a href="#/publications">${c.allPublications}</a></div><div class="publication-preview-list">${c.featuredPublications.slice(0, 3).map(item => `<a href="#/publications" class="publication-preview"><span>${item[0]}</span><div><b>${item[1]}</b><small>${item[2]}</small></div></a>`).join('')}</div></section>
      <section class="home-block latest-section"><div class="block-heading"><h2>${c.latestTitle}</h2><a href="#/blog">${c.allPosts}</a></div><div class="post-list">${posts.map(postRow).join('')}</div></section>
    </div>
    <section class="home-projects" aria-labelledby="home-projects-title">
      <header class="home-projects-heading"><p>${lang === 'zh' ? '實作專案 · 01' : 'Built project · 01'}</p><h2 id="home-projects-title">${lang === 'zh' ? '研究工具與專案' : 'Research tools & projects'}</h2></header>
      <div class="home-project-row">
        <div class="home-project-title"><span>${lang === 'zh' ? '課程資訊工具' : 'Course information tool'}</span><h3>${lang === 'zh' ? '進修課程雷達' : 'Continuing Education Course Radar'}</h3></div>
        <div class="home-project-copy"><p>${lang === 'zh' ? '整合運動防護與緊急救護相關進修資訊，協助快速搜尋、篩選與追蹤課程。' : 'A searchable course tracker for continuing education in athletic training and emergency medical care.'}</p><ul aria-label="${lang === 'zh' ? '專案技術' : 'Project technologies'}"><li>Vercel</li><li>Supabase</li><li>${lang === 'zh' ? '資料整理' : 'Data curation'}</li></ul></div>
        <div class="home-project-actions"><a class="project-action-primary" href="https://at-emt-1-course-radar.vercel.app/" target="_blank" rel="noopener noreferrer">${lang === 'zh' ? '開啟工具 ↗' : 'Open tool ↗'}</a><a href="#/post/at-emt-1-course-radar">${lang === 'zh' ? '閱讀開發紀錄 →' : 'Read build notes →'}</a></div>
      </div>
    </section>
  </div>`;
  window.TopicMap?.mount(app.querySelector('.topic-map'), lang, titleOf);
}

const researchAgenda = {
  zh: {
    eyebrow: 'Research interests',
    title: '研究興趣與方向',
    purposeLabel: '研究方向',
    purpose: '我關心運動如何影響情緒與認知，以及背後的腦—身體機制。我的研究結合運動科學與認知神經科學，並以腦波（EEG）、心率變異度（HRV）、行為作業與體適能評估等多模態方式，探討運動不只「有沒有效」，而是「如何發生」以及「對誰最有幫助」。',
    areasLabel: '研究領域',
    areas: [
      ['運動、情緒與認知', '運動如何影響情緒處理、執行功能與心理健康，涵蓋年輕成人到高齡者。'],
      ['腦—身體機制', '結合腦活動（EEG）與自律神經調節（HRV），理解身體與大腦如何回應運動並從中恢復。'],
      ['多模態測量', '整合生理訊號、行為作業與問卷，並檢視穿戴式裝置在研究中的測量品質。'],
      ['個別差異與運動處方', '為什麼每個人對運動的反應不同，以及研究成果如何支持個人化運動處方與健康老化。']
    ],
    questionsLabel: '我想回答的問題',
    questions: [
      '運動如何改變我們處理與調節情緒的方式？',
      '哪些腦與身體訊號（例如 EEG、HRV）能反映這些改變？',
      '哪些人從哪種運動獲益最多，原因為何？'
    ],
    homeLink: '閱讀更多研究方向 →'
  },
  en: {
    eyebrow: 'Research interests',
    title: 'Research interests & direction',
    purposeLabel: 'Direction',
    purpose: 'I am interested in how exercise influences emotion and cognition, and in the brain–body mechanisms behind it. My work brings together exercise science and cognitive neuroscience and uses multimodal measures—EEG, heart rate variability (HRV), behavioral tasks, and fitness assessment—to ask not only whether exercise helps, but how, and for whom.',
    areasLabel: 'Research areas',
    areas: [
      ['Exercise, emotion & cognition', 'How exercise influences emotional processing, executive function, and mental health, from young adults to older adults.'],
      ['Brain–body mechanisms', 'Linking brain activity (EEG) with autonomic regulation (HRV) to understand how the body and brain respond to, and recover from, exercise.'],
      ['Multimodal measurement', 'Combining physiological signals, behavioral tasks, and questionnaires, and examining how well wearable devices measure them.'],
      ['Individual differences & prescription', 'Why people respond differently to exercise, and how findings can inform individualized exercise prescription and healthy aging.']
    ],
    questionsLabel: 'Questions I care about',
    questions: [
      'How does exercise change the way we process and regulate emotion?',
      'Which brain and body signals (for example EEG and HRV) reflect these changes?',
      'Who benefits most from which kind of exercise, and why?'
    ],
    homeLink: 'Read more about my research interests →'
  }
};

const researchPageContent = {
  zh: {
    eyebrow: 'Research',
    title: '研究',
    lead: '這裡整理我的研究興趣、已發表的成果，以及能讓你親手體驗相關研究方法的互動示範。',
    pubLabel: '學術發表', pubSummary: '期刊論文 10 篇（第一作者 2 篇）· 研討會發表 14 場 · 最佳發表獎 3 項', pubLink: '查看完整發表列表 →',
    demoLabel: '親手試試研究方法', demoLead: '這些互動示範改編自文獻中的經典作業與方法概念，資料只留在你的瀏覽器，不是研究作業，也不做任何評估。',
    demos: [
      ['posner', '注意力：Posner 空間提示作業', '提示是否有效，會如何改變你的反應時間？'],
      ['emotion-gonogo', '情緒與動作：情緒臉孔 Go/No-Go', '情緒與任務目標相關時，表情才會改變反應嗎？'],
      ['face-judgment', '情緒知覺：表情判斷曲線', '模糊的臉，你會看成開心還是難過？'],
      ['hhsa', '訊號：振幅調變與包絡', '誰在調變誰？'],
      ['fft-wavelet', '訊號：FFT、短時傅立葉與小波', '三種看法，差別在「窗」'],
      ['hhsa-steps', '訊號：HHSA 一步一步來', '怎麼找出「誰調變誰」？'],
      ['hrv', '心率變異：HRV 指標怎麼來', '一串心跳間期，三種看法']
    ],
    frameworkLabel: '研究框架', frameworkCaveat: '示意圖，簡化呈現研究變項間的關係，非統計模型或因果推論結果。',
    demoOpen: '開始 →',
    learnLabel: '想先補背景？', learnText: '依目標選一條讀書路線，從認知神經科學、運動生理、HRV、EEG 到統計，一步一步建立研究所需的基礎。', learnLink: '前往學習地圖與讀書路線 →'
  },
  en: {
    eyebrow: 'Research',
    title: 'Research',
    lead: 'My research interests, published work, and interactive demonstrations that let you try the methods yourself.',
    pubLabel: 'Publications', pubSummary: '10 journal articles (2 as first author) · 14 conference presentations · 3 best-presentation awards', pubLink: 'See the full publication list →',
    demoLabel: 'Try the methods yourself', demoLead: 'These demonstrations adapt classic tasks and methodological ideas from the literature. Data stay in your browser; they are not research tasks and make no assessment of you.',
    demos: [
      ['posner', 'Attention: Posner spatial cueing task', 'How does a valid or invalid cue change your reaction time?'],
      ['emotion-gonogo', 'Emotion and action: emotional-face Go/No-Go', 'Do expressions change responses only when emotion is relevant to the goal?'],
      ['face-judgment', 'Emotion perception: facial-expression judgment curve', 'Do you read an ambiguous face as happy or sad?'],
      ['hhsa', 'Signals: amplitude modulation and the envelope', 'Who modulates whom?'],
      ['fft-wavelet', 'Signals: FFT, short-time Fourier and wavelets', 'Three views; the difference is the window'],
      ['hhsa-steps', 'Signals: HHSA step by step', 'How does it find who modulates whom?'],
      ['hrv', 'Heart rate variability: where HRV numbers come from', 'One interval series, three views']
    ],
    frameworkLabel: 'Research framework', frameworkCaveat: 'Simplified schematic of how these variables relate — not a statistical model or a causal claim.',
    demoOpen: 'Start →',
    learnLabel: 'Need the background first?', learnText: 'Pick a reading route by goal, from cognitive neuroscience, exercise physiology, HRV, and EEG to statistics, and build the foundations research needs step by step.', learnLink: 'Go to the learning map and reading routes →'
  }
};

function renderResearch() {
  const c = researchPageContent[lang] || researchPageContent.en;
  app.innerHTML = `<div class="page-shell research-page">
    <header class="interests-hero"><p class="eyebrow">${c.eyebrow}</p><h1>${c.title}</h1><p>${c.lead}</p></header>
    ${renderResearchAgenda()}
    <section id="research-framework" class="research-section" aria-labelledby="research-framework-title"><h2 id="research-framework-title">${c.frameworkLabel}</h2>${renderResearchFramework()}<p class="demo-caveat">⚠️ ${c.frameworkCaveat}</p></section>
    <section class="research-section" aria-labelledby="research-pubs-title"><h2 id="research-pubs-title">${c.pubLabel}</h2><p>${c.pubSummary}</p><a href="#/publications">${c.pubLink}</a></section>
    <section class="research-section" aria-labelledby="research-demos-title"><h2 id="research-demos-title">${c.demoLabel}</h2><p>${c.demoLead}</p><div class="research-demo-grid">${c.demos.map(demo => `<a class="research-demo" href="#/lab/${demo[0]}"><strong>${demo[1]}</strong><span>${demo[2]}</span><em>${c.demoOpen}</em></a>`).join('')}</div></section>
    <section class="research-section" aria-labelledby="research-learn-title"><h2 id="research-learn-title">${c.learnLabel}</h2><p>${c.learnText}</p><a href="#/learning">${c.learnLink}</a></section>
  </div>`;
}


function renderResearchAgenda() {
  const a = researchAgenda[lang] || researchAgenda.en;
  return `<div class="research-agenda">
    <section class="agenda-block"><h3>${a.purposeLabel}</h3><p class="agenda-purpose">${a.purpose}</p></section>
    <section class="agenda-block"><h3>${a.areasLabel}</h3><ol class="agenda-areas">${a.areas.map((area, index) => `<li><span aria-hidden="true">0${index + 1}</span><div><b>${area[0]}</b><p>${area[1]}</p></div></li>`).join('')}</ol></section>
    <section class="agenda-block"><h3>${a.questionsLabel}</h3><ul class="agenda-ahead">${a.questions.map(question => `<li>${question}</li>`).join('')}</ul></section>
  </div>`;
}

const researchFramework = {
  zh: {
    ariaLabel: '吳亭葶的研究框架：以認知神經科學與運動生理學為基礎，設計並驗證支持情緒健康、認知功能與健康老化的運動處方。',
    questionLabel: '核心研究問題',
    question: '如何以認知神經科學與運動生理學為基礎，設計並驗證可改善情緒健康與認知功能的運動處方？',
    stages: [
      { number: '01', eyebrow: '輸入與介入', title: '運動與身體狀態', items: ['身體活動與久坐行為', '有氧／阻力運動處方', '心肺適能與體組成'] },
      { number: '02', eyebrow: '機制與測量', title: '腦—身體調節', items: ['腦波與神經動態（EEG／HHSA）', '自律神經調節（HRV）', '情緒狀態與認知行為量測'] },
      { number: '03', eyebrow: '研究結果', title: '情緒、認知與健康老化', items: ['情緒反應與心理健康', '執行功能與認知表現', '腦健康、健康老化與生活功能'] }
    ],
    methodsLabel: '貫穿全流程的方法學',
    methods: ['行為作業與生理訊號', '統計建模與資料視覺化', '可重現研究流程', 'AI 輔助研究工作流']
  },
  en: {
    ariaLabel: 'Ting-Ting Wu’s research framework: designing and testing exercise prescriptions grounded in cognitive neuroscience and exercise physiology to support emotional well-being, cognitive function, and healthy aging.',
    questionLabel: 'Core research question',
    question: 'How can exercise prescriptions grounded in cognitive neuroscience and exercise physiology be designed and tested to improve emotional well-being and cognitive function?',
    stages: [
      { number: '01', eyebrow: 'Exposure & intervention', title: 'Exercise and physical state', items: ['Physical activity and sedentary behavior', 'Aerobic and resistance exercise prescription', 'Cardiorespiratory fitness and body composition'] },
      { number: '02', eyebrow: 'Mechanisms & measures', title: 'Brain–body regulation', items: ['Brain activity and neural dynamics (EEG / HHSA)', 'Autonomic regulation (HRV)', 'Emotion and cognitive-behavioral measures'] },
      { number: '03', eyebrow: 'Research outcomes', title: 'Emotion, cognition, and healthy aging', items: ['Emotional responses and mental health', 'Executive function and cognitive performance', 'Brain health, healthy aging, and everyday function'] }
    ],
    methodsLabel: 'Methods supporting the full research cycle',
    methods: ['Behavioral tasks and biosignals', 'Statistical modeling and visualization', 'Reproducible research workflows', 'AI-assisted research workflows']
  }
};

function renderResearchFramework() {
  const framework = researchFramework[lang];
  return `<div class="research-framework" role="group" aria-label="${framework.ariaLabel}">
    <header class="framework-question"><span>${framework.questionLabel}</span><strong>${framework.question}</strong></header>
    <div class="framework-flow">
      ${framework.stages.map((stage, index) => `${index > 0 ? '<span class="framework-arrow" aria-hidden="true">→</span>' : ''}
        <section class="framework-stage framework-stage-${index + 1}">
          <div class="framework-stage-heading"><span>${stage.number}</span><div><small>${stage.eyebrow}</small><h3>${stage.title}</h3></div></div>
          <ul>${stage.items.map(item => `<li>${item}</li>`).join('')}</ul>
        </section>`).join('')}
    </div>
    <footer class="framework-methods"><strong>${framework.methodsLabel}</strong><ul>${framework.methods.map(item => `<li>${item}</li>`).join('')}</ul></footer>
  </div>`;
}

async function renderAbout(section = '') {
  const c = t();
  const workflowLink = '#/post/ai-assisted-reproducible-research-workflow';
  const labels = lang === 'zh' ? {
    home: '首頁', title: '關於我', meta: '吳亭葶 Ting-Ting Wu', language: '語言：English', toc: '目錄',
    role: '認知神經科學博士生 / 運動防護員 / 研究者',
    agenda: '研究軌跡', methods: '我怎麼做研究', background: '背景', education: '學歷', experience: '工作與研究經歷',
    credentials: '證照、獎學金與榮譽', certifications: '專業證照', scholarships: '獎學金', honorsGroup: '榮譽與獎項', contact: '聯繫',
    awardsNote: '研討會最佳發表獎項請見', awardsLink: '學術發表', pubLink: '查看完整發表列表 →',
    lead: '認知神經科學博士生，也是具證照的運動防護員。我研究運動、身體活動與體適能如何影響認知與情緒，並從腦與自律神經的訊號，探討這些影響背後的神經機制。',
    profile: '我目前就讀國立中央大學認知神經科學研究所博士班（2025 年起）。我想了解的不只是運動「有沒有效」，而是運動如何在腦與身體層面產生影響。為了回答這個問題，我結合行為作業、腦波（EEG）與心率變異度（HRV），並使用 HHSA（Holo-Hilbert Spectral Analysis）等進階的非線性分析方法，描述腦波中跨頻率的振幅調變。我的訓練起點是運動醫學與運動防護，因此我習慣從真實的運動情境與測量條件出發，思考研究問題。',
    trajectory: '碩士階段與先前的研究，聚焦在運動與執行功能，對象包含高齡者，主題涵蓋阻力運動、身體活動與靜態行為。博士階段，我把重心擴展到運動與情緒，並加入 HRV 與 EEG 等神經生理指標，探討運動如何在腦與身體層面產生影響。',
    methodMeasure: '測量', methodAnalysis: '分析', methodWorkflow: '流程',
    workflow: `保留可重新執行的腳本與品質控制紀錄，以 AI 輔助、但每一步都查核（見<a href="${workflowLink}">我的 AI 輔助研究流程</a>）。`,
    moreResearch: '閱讀完整研究介紹與互動示範 →'
  } : {
    home: 'Home', title: 'About', meta: 'Ting-Ting Wu', language: 'Language: 中文', toc: 'Table of contents',
    role: 'Ph.D. Student in Cognitive Neuroscience / Athletic Trainer / Researcher',
    agenda: 'Research trajectory', methods: 'How I work', background: 'Background', education: 'Education', experience: 'Experience',
    credentials: 'Credentials, scholarships & honors', certifications: 'Certifications', scholarships: 'Scholarships', honorsGroup: 'Honors & awards', contact: 'Contact',
    awardsNote: 'Conference best-presentation awards are listed under', awardsLink: 'Publications', pubLink: 'See the full publication list →',
    lead: 'Ph.D. student in cognitive neuroscience and certified athletic trainer. I study how exercise, physical activity, and fitness influence cognition and emotion, and I use brain and autonomic signals to ask about the neural mechanisms behind these effects.',
    profile: 'I am a Ph.D. student at the Institute of Cognitive Neuroscience, National Central University (since 2025). I am interested not only in whether exercise helps, but in how it acts on the brain and body. To address this, I combine behavioral tasks, EEG, and heart rate variability (HRV), and use advanced nonlinear methods such as Holo-Hilbert Spectral Analysis (HHSA) to describe cross-frequency amplitude modulation in brain activity. My training began in sports medicine and athletic training, so I tend to frame research questions from real exercise settings and measurement conditions.',
    trajectory: 'My master\u2019s-level work focused on exercise and executive function, including older adults, resistance exercise, and physical activity and sedentary behavior. In my doctoral work I am extending this to exercise and emotion, adding neurophysiological measures such as HRV and EEG to ask how exercise acts on the brain and body.',
    methodMeasure: 'Measurement', methodAnalysis: 'Analysis', methodWorkflow: 'Workflow',
    workflow: `Re-runnable scripts and documented quality control, with AI assistance and step-by-step verification (see <a href="${workflowLink}">my AI-assisted research workflow</a>).`,
    moreResearch: 'Read the full research overview and try the demonstrations →'
  };
  const tocItems = [[c.introTitle, 'intro'], [labels.agenda, 'agenda'], [labels.methods, 'methods'], [labels.background, 'background'], [labels.credentials, 'awards'], [labels.contact, 'contact']];
  const sep = lang === 'zh' ? '：' : ': ';
  const listSep = lang === 'zh' ? '、' : ', ';
  const dated = item => `<li><strong>${item[0]}</strong>　${item[1]}${item[2] ? `<br><span>${item[2]}</span>` : ''}</li>`;
  const measures = c.skillGroups[1][1].join(listSep);
  const tools = c.skillGroups[2][1].join(listSep);
  const methodRows = [[labels.methodMeasure, measures], [labels.methodAnalysis, tools], [labels.methodWorkflow, labels.workflow]];

  app.innerHTML = `<div class="page-shell about-page"><article class="about-article">
    <header class="post-header">
      <div class="breadcrumbs"><a href="#/">${labels.home}</a></div>
      <h1>${labels.title}</h1>
      <div class="page-meta"><span>${labels.meta}</span><span>·</span><button type="button" class="inline-language">${labels.language}</button></div>
    </header>
    <details class="about-toc" open><summary>${labels.toc}</summary><nav>${tocItems.map(item => `<a href="#/about/${item[1]}" ${section === item[1] ? 'aria-current="location"' : ''}>${item[0]}</a>`).join('')}</nav></details>
    <div class="about-content">
      <p class="about-avatar"><span><img src="${PROFILE_PHOTO}" width="800" height="854" loading="lazy" alt="${lang === 'zh' ? '吳亭葶的個人照片' : 'Portrait of Ting-Ting Wu'}"></span></p>
      <section id="about-intro" class="about-section"><h2>${lang === 'zh' ? '吳亭葶 Ting-Ting Wu' : 'Ting-Ting Wu 吳亭葶'}</h2><blockquote><strong>${labels.role}</strong></blockquote><p>${labels.lead}</p><p>${labels.profile}</p></section>
      <section id="about-agenda" class="about-section"><h2>${labels.agenda}</h2><p>${labels.trajectory}</p><p><a href="#/research">${labels.moreResearch}</a><br><a href="#/publications">${labels.pubLink}</a></p></section>
      <section id="about-methods" class="about-section"><h2>${labels.methods}</h2><ul class="expertise-list">${methodRows.map(row => `<li><strong>${row[0]}</strong>${sep}${row[1]}</li>`).join('')}</ul></section>
      <section id="about-background" class="about-section"><h2>${labels.background}</h2><div class="about-subsection"><h3>${labels.education}</h3><ul class="plain-list">${c.education.map(dated).join('')}</ul></div><div class="about-subsection"><h3>${labels.experience}</h3><ul class="plain-list">${c.experience.map(dated).join('')}</ul></div></section>
      <section id="about-awards" class="about-section"><h2>${labels.credentials}</h2><div class="about-subsection"><h3>${labels.certifications}</h3><p>${c.skillGroups[3][1].join(listSep)}</p></div><div class="about-subsection"><h3>${labels.scholarships}</h3><ul class="plain-list">${c.scholarships.map(item => `<li><strong>${item[0]}</strong>　${item[1]}</li>`).join('')}</ul></div><div class="about-subsection"><h3>${labels.honorsGroup}</h3><ul class="plain-list">${c.honorsList.map(item => `<li><strong>${item[0]}</strong>　${item[1]}</li>`).join('')}</ul></div><p class="about-note">${labels.awardsNote} <a href="#/publications">${labels.awardsLink}</a>${lang === 'zh' ? '。' : '.'}</p></section>
      <section id="about-contact" class="about-section"><h2>${labels.contact}</h2><ul><li>Email${lang === 'zh' ? '：' : ': '}<a href="mailto:tingwu.new@gmail.com">tingwu.new@gmail.com</a></li><li><a href="https://orcid.org/0009-0003-2432-9812" target="_blank" rel="noopener noreferrer">ORCID</a></li><li><a href="https://scholar.google.com.tw/citations?user=uHNX07sAAAAJ&amp;hl=zh-TW" target="_blank" rel="noopener noreferrer">Google Scholar</a></li><li><a href="https://github.com/wttntpc" target="_blank" rel="noopener noreferrer">GitHub</a></li></ul></section>
    </div>
  </article></div>`;
  document.querySelector('.inline-language').addEventListener('click', () => langToggle.click());
  if (section) {
    const aliases = { journey: 'background', education: 'background', experience: 'background', skills: 'methods' };
    const target = aliases[section] || section;
    requestAnimationFrame(() => document.querySelector(`#about-${CSS.escape(target)}`)?.scrollIntoView());
  }
}

const learningMapContent = {
  zh: {
    eyebrow: 'Professional learning map',
    title: '專業學習地圖',
    lead: '以「腦—身體—運動—量測—統計」串起八條核心主線，讓學習、複習與研究深化都能回到同一張地圖。',
    guideTitle: '一份會持續成長的學習規劃',
    guideText: '目前建立八條核心主線與 100–500 的共同進程，作為專業知識累積的基本架構。後續會依實際學習、研究需求與資料查核結果，陸續新增及更新相關文章。',
    guidePoints: [
      ['學習背景', '先建立術語、解剖生理、核心理論與量測原理，避免只記分析步驟。'],
      ['定期複習', '用無提示回憶、概念圖與案例重新整理舊知，找出尚未連結的概念。'],
      ['持續深化', '逐步加入原始研究、方法批判、資料分析與跨領域整合，讓知識能真正支持研究。']
    ],
    routeLabel: '共同進程',
    levels: [
      ['100', '基礎', '建立術語、結構與核心概念'],
      ['200', '機制', '說明系統如何運作與彼此影響'],
      ['300', '量測', '理解設備、實驗與資料來源'],
      ['400', '分析', '完成品質控制、模型與解讀'],
      ['500', '整合', '連結研究問題、證據與應用']
    ],
    trackLabel: '八條核心主線',
    trackLead: '第一次可由 01 開始；若正在處理特定研究，也可直接進入 EEG、HRV、運動生理學或統計分析。',
    open: '開啟學習路徑',
    tracks: [
      ['01', '認知神經科學', '大腦、認知與情緒', '由神經系統基礎進入注意、記憶、執行功能、情緒與多方法推論。', 'cognitive-neuroscience-learning-map'],
      ['02', '運動生理學', '急性反應與慢性適應', '連結能量代謝、神經肌肉、心肺調節、體適能測量與運動處方。', 'exercise-physiology-learning-map'],
      ['03', '人體解剖學', '結構、功能與身體地圖', '建立肌肉骨骼、神經與心肺系統的三維關係，支撐動作及量測理解。', 'human-anatomy-learning-map'],
      ['04', '運動傷害防護', '預防、評估與重返運動', '從風險辨識與急性照護，到復健、負荷管理及共享決策。', 'athletic-training-learning-map'],
      ['05', 'EEG 腦波', '生理、設備與分析', '理解訊號生成、硬體與事件同步，再進入前處理、時頻分析及可重現 QC。', 'eeg-learning-map'],
      ['06', 'HRV', '自律神經、設備與指標', '從 ECG／PPG 與 BBI 品質控制，進入時域、頻域、非線性指標與研究解讀。', 'hrv-learning-map'],
      ['07', '統計分析', '貝氏統計與因果推論', '從因果問題、潛在結果與識別假設出發，逐步學習研究設計、貝氏估計、不確定性與模型查核。', '/learning/statistics'],
      ['08', '運動與情緒', '情感量測與證據解讀', '從情緒、心情與情感的區分出發，連結運動劑量、候選機制、量測方式、研究設計與證據解讀。', 'exercise-emotion-learning-map']
    ],
    methodTitle: '三種使用方式',
    methods: [
      ['學習', '依 100 → 500 建立新知；每次都回答定義、機制、量測與限制。'],
      ['複習', '用無提示回憶、概念圖與案例題找出真正不熟的連結。'],
      ['深化', '比較理論、批判方法、重現分析，並把問題轉成可檢驗的研究設計。']
    ],
    bridgeTitle: '第七條主線與共同方法',
    bridgeText: '統計分析已成為獨立的第七條主線；其中的貝氏統計與因果推論，也會與其他專業主線共享研究設計、資料視覺化、可重現流程及 AI 查核方法。',
    bridgeLink: '開啟統計學習地圖 →',
    dataLink: '瀏覽全部數據分析文章 →',
    sourceTitle: '下一階段：把您的資料放進正確位置',
    sourceText: 'NotebookLM、Zotero、原文書與課程資料會用來深化個別章節，而不是整批公開。每份素材先記錄來源、版本、章節與使用權限；私人筆記及受著作權保護的全文預設不放入 GitHub。'
  },
  en: {
    eyebrow: 'Professional learning map',
    title: 'Professional learning map',
    lead: 'Eight foundational tracks link brain, body, exercise, emotion, measurement, and statistics into one system for learning, review, and research development.',
    guideTitle: 'A learning plan designed to keep growing',
    guideText: 'The current version establishes eight core tracks and a shared 100–500 progression. New and revised articles will be added as learning continues, research needs emerge, and sources are verified.',
    guidePoints: [
      ['Build foundations', 'Establish terminology, anatomy and physiology, core theories, and measurement principles before memorizing analysis steps.'],
      ['Review regularly', 'Use retrieval, concept maps, and cases to reorganize prior knowledge and expose missing links.'],
      ['Deepen progressively', 'Add primary studies, methodological critique, data analysis, and cross-disciplinary integration to support research.']
    ],
    routeLabel: 'Shared progression',
    levels: [
      ['100', 'Foundations', 'Build terminology, structures, and core concepts'],
      ['200', 'Mechanisms', 'Explain how systems work and interact'],
      ['300', 'Measurement', 'Understand instruments, experiments, and data'],
      ['400', 'Analysis', 'Perform quality control, modeling, and interpretation'],
      ['500', 'Integration', 'Connect research questions, evidence, and practice']
    ],
    trackLabel: 'Eight core tracks',
    trackLead: 'Start with Track 01 for a broad foundation, or enter EEG, HRV, exercise physiology, or statistics when a project requires it.',
    open: 'Open learning path',
    tracks: [
      ['01', 'Cognitive neuroscience', 'Brain, cognition, and emotion', 'Move from neural foundations to attention, memory, executive function, emotion, and multimethod inference.', 'cognitive-neuroscience-learning-map'],
      ['02', 'Exercise physiology', 'Acute responses and adaptation', 'Connect bioenergetics, neuromuscular and cardiorespiratory regulation, fitness testing, and prescription.', 'exercise-physiology-learning-map'],
      ['03', 'Human anatomy', 'Structure, function, and body maps', 'Build spatial relationships across musculoskeletal, neural, and cardiopulmonary systems.', 'human-anatomy-learning-map'],
      ['04', 'Athletic training', 'Prevention, assessment, and return to sport', 'Follow the continuum from risk recognition and acute care to rehabilitation and shared decisions.', 'athletic-training-learning-map'],
      ['05', 'EEG', 'Physiology, equipment, and analysis', 'Understand signal generation, hardware, synchronization, preprocessing, time–frequency analysis, and QC.', 'eeg-learning-map'],
      ['06', 'HRV', 'Autonomic physiology, devices, and metrics', 'Move from ECG/PPG and interval QC to time, frequency, nonlinear metrics, and defensible interpretation.', 'hrv-learning-map'],
      ['07', 'Statistics', 'Bayesian statistics and causal inference', 'Start from causal questions, potential outcomes, and identification assumptions, then build toward study design, Bayesian estimation, uncertainty, and model checking.', '/learning/statistics'],
      ['08', 'Exercise and emotion', 'Affect measurement and reading the evidence', 'Start from the difference between emotion, mood, and affect, then link exercise dose, candidate mechanisms, measurement, study design, and how to read the evidence.', 'exercise-emotion-learning-map']
    ],
    methodTitle: 'Three ways to use the map',
    methods: [
      ['Learn', 'Follow 100 → 500 and ask about definition, mechanism, measurement, and limitations.'],
      ['Review', 'Use retrieval, concept maps, and cases to expose weak links.'],
      ['Deepen', 'Compare theories, critique methods, reproduce analyses, and design testable studies.']
    ],
    bridgeTitle: 'Track 07 and shared research methods',
    bridgeText: 'Statistics is now an independent seventh track. Its Bayesian and causal-inference pathway also supplies study design, visualization, reproducibility, and AI-verification methods used across the other tracks.',
    bridgeLink: 'Open the statistics learning map →',
    dataLink: 'Browse all data analysis articles →',
    sourceTitle: 'Next phase: connecting sources to the chapters they support',
    sourceText: 'NotebookLM, Zotero, textbooks, and course materials can deepen individual chapters without being published in bulk. Each source will retain its origin, edition, section, and permission status; private notes and copyrighted full text stay out of GitHub by default.'
  }
};

const learningRoutes = {
  zh: {
    label: '讀書路線',
    title: '依目標選一條路線',
    lead: '八條主線不需要一次讀完。選一個你現在最需要的目標，照順序走；每完成一步就勾選，進度只存在這台裝置的瀏覽器。',
    pace: '建議節奏：每步約 1–2 週，每週先做一次無提示回憶，再讀新內容。可依自己的背景調整，這不是標準課程。',
    progress: '已完成', stepWord: '步', integrate: '整合', open: '開啟',
    items: [
      { id: 'emotion-exercise', title: '運動、情緒與認知神經科學入門', goal: '想理解「運動如何影響情緒與認知」這類跨領域研究的人',
        steps: [['01', '100–200', '先建立注意、執行功能與情緒的基本語言'], ['02', '100–200', '理解單次運動帶來的生理變化與測量方式'], ['08', '100–400', '分清楚情緒、心情與情感，學會怎麼量測、怎麼讀運動與情緒的證據'], ['06', '100–300', '學習用心率變異性觀察自律神經，並了解資料品質問題'], ['05', '100–300', '理解腦電訊號從哪裡來，以及它的限制'], ['07', '300–400', '把效果量、不確定性與研究設計放進結果解讀'], [null, '500', '用一篇原始研究，從問題、設計、量測到推論走一遍']] },
      { id: 'signals', title: '多模態生理訊號分析', goal: '要開始處理 HRV、EEG 等訊號資料的人',
        steps: [['03', '100', '先認識神經與心臟的結構，才看得懂訊號從哪裡來'], ['06', '100–400', '由 ECG／PPG 到 BBI 清理、指標計算與解讀'], ['05', '100–400', '由電極、前處理到時頻分析與品質控制'], ['07', '300–400', '用統計檢查資料與模型，量化不確定性'], [null, '500', '把兩種訊號放在同一個研究問題下比較']] },
      { id: 'foundation', title: '從零開始的身體與腦基礎', goal: '剛進入運動科學或想補齊背景的人',
        steps: [['03', '100–200', '用結構理解動作與生理'], ['02', '100–200', '了解身體在運動時如何回應'], ['01', '100', '認識大腦與認知功能的基本概念'], ['04', '100', '了解傷害預防與風險辨識，建立安全與證據的觀念']] }
    ]
  },
  en: {
    label: 'Reading routes',
    title: 'Pick a route by goal',
    lead: 'You do not need to read all eight tracks at once. Choose the goal you need most now and follow the steps in order, ticking each one as you finish. Progress is stored only in this browser on this device.',
    pace: 'Suggested pace: about 1–2 weeks per step, starting each week with an unaided recall before new reading. Adjust to your background; this is not a standard curriculum.',
    progress: 'Completed', stepWord: 'steps', integrate: 'Integration', open: 'Open',
    items: [
      { id: 'emotion-exercise', title: 'Exercise, emotion, and cognitive neuroscience: an introduction', goal: 'For anyone who wants to understand cross-disciplinary research on how exercise affects emotion and cognition',
        steps: [['01', '100–200', 'Build a working vocabulary for attention, executive function, and emotion'], ['02', '100–200', 'Understand the physiological changes after a single bout of exercise and how they are measured'], ['08', '100–400', 'Separate emotion, mood, and affect, and learn how to measure them and read the evidence on exercise and emotion'], ['06', '100–300', 'Use heart rate variability to look at autonomic function, and learn about data quality'], ['05', '100–300', 'Understand where EEG signals come from and what limits them'], ['07', '300–400', 'Bring effect sizes, uncertainty, and study design into how results are interpreted'], [null, '500', 'Walk through one primary study from question to design, measurement, and inference']] },
      { id: 'signals', title: 'Multimodal physiological signal analysis', goal: 'For anyone starting to work with HRV, EEG, or similar signal data',
        steps: [['03', '100', 'Learn the structure of the nervous system and heart first, so you know where signals come from'], ['06', '100–400', 'From ECG/PPG through BBI cleaning to computing and interpreting indices'], ['05', '100–400', 'From electrodes and preprocessing to time-frequency analysis and quality control'], ['07', '300–400', 'Use statistics to check data and models and to quantify uncertainty'], [null, '500', 'Compare the two signals under one research question']] },
      { id: 'foundation', title: 'Body and brain foundations from scratch', goal: 'For newcomers to exercise science, or anyone filling gaps in background',
        steps: [['03', '100–200', 'Understand movement and physiology through structure'], ['02', '100–200', 'See how the body responds to exercise'], ['01', '100', 'Meet the basic concepts of the brain and cognition'], ['04', '100', 'Learn injury prevention and risk identification, and build a sense of safety and evidence']] }
    ]
  }
};

function loadRouteProgress() {
  try { return JSON.parse(localStorage.getItem('tingting-route-progress') || '{}') || {}; } catch (error) { return {}; }
}

function saveRouteProgress(progress) {
  try { localStorage.setItem('tingting-route-progress', JSON.stringify(progress)); } catch (error) { /* storage unavailable: progress simply stays for this visit */ }
}

function renderLearningRoutes(content) {
  const routes = learningRoutes[lang] || learningRoutes.zh;
  const progress = loadRouteProgress();
  const trackFor = code => content.tracks.find(track => track[0] === code);
  const href = track => track[4].startsWith('/') ? `#${track[4]}` : `#/post/${track[4]}`;
  const route = item => {
    const done = new Set(Array.isArray(progress[item.id]) ? progress[item.id] : []);
    const steps = item.steps.map((step, index) => {
      const track = step[0] ? trackFor(step[0]) : null;
      const name = track ? `${track[0]} ${track[1]}` : routes.integrate;
      const link = track ? `<a href="${href(track)}">${routes.open} →</a>` : '';
      return `<li><label><input type="checkbox" data-route="${item.id}" data-step="${index}"${done.has(index) ? ' checked' : ''}><span class="route-step-body"><span class="route-step-head"><strong>${name}</strong><em>${step[1]}</em></span><span class="route-step-why">${step[2]}</span></span></label>${link}</li>`;
    }).join('');
    return `<article class="learning-route" data-route-card="${item.id}"><header><h3>${item.title}</h3><p>${item.goal}</p><p class="route-progress" data-route-progress="${item.id}" aria-live="polite">${routes.progress} ${Math.min(done.size, item.steps.length)} / ${item.steps.length}</p></header><ol>${steps}</ol></article>`;
  };
  return `<section class="learning-routes" aria-labelledby="learning-routes-title"><header><p class="eyebrow">${routes.label}</p><h2 id="learning-routes-title">${routes.title}</h2><p>${routes.lead}</p><p class="route-pace">${routes.pace}</p></header><div class="learning-route-grid">${routes.items.map(route).join('')}</div></section>`;
}

function bindLearningRoutes() {
  const routes = learningRoutes[lang] || learningRoutes.zh;
  app.querySelectorAll('input[data-route]').forEach(box => box.addEventListener('change', () => {
    const progress = loadRouteProgress();
    const id = box.dataset.route;
    const set = new Set(Array.isArray(progress[id]) ? progress[id] : []);
    if (box.checked) set.add(Number(box.dataset.step)); else set.delete(Number(box.dataset.step));
    progress[id] = [...set].sort((a, b) => a - b);
    saveRouteProgress(progress);
    const item = routes.items.find(entry => entry.id === id);
    const label = app.querySelector(`[data-route-progress="${id}"]`);
    if (label && item) label.textContent = `${routes.progress} ${set.size} / ${item.steps.length}`;
  }));
}


function renderLearningMap() {
  const content = learningMapContent[lang] || learningMapContent.zh;
  const trackHref = track => track[4].startsWith('/') ? `#${track[4]}` : `#/post/${track[4]}`;
  app.innerHTML = `<div class="page-shell learning-map-page">
    <header class="learning-map-hero"><p class="eyebrow">${content.eyebrow}</p><h1>${content.title}</h1><p>${content.lead}</p></header>
    <section class="learning-map-guide" aria-labelledby="learning-map-guide-title"><div><p class="eyebrow">Living curriculum</p><h2 id="learning-map-guide-title">${content.guideTitle}</h2><p>${content.guideText}</p></div><ol>${content.guidePoints.map((point, index) => `<li><span>0${index + 1}</span><div><strong>${point[0]}</strong><p>${point[1]}</p></div></li>`).join('')}</ol></section>
    <section class="learning-levels" aria-labelledby="learning-levels-title"><header><span>00</span><div><p>${content.routeLabel}</p><h2 id="learning-levels-title">100 → 500</h2></div></header><ol>${content.levels.map(level => `<li><strong>${level[0]}</strong><div><b>${level[1]}</b><span>${level[2]}</span></div></li>`).join('')}</ol></section>
    ${renderLearningRoutes(content)}
    <section class="learning-tracks" aria-labelledby="learning-tracks-title"><header><p class="eyebrow">Curriculum</p><h2 id="learning-tracks-title">${content.trackLabel}</h2><p>${content.trackLead}</p></header><div class="learning-track-grid">${content.tracks.map(track => `<a href="${trackHref(track)}" class="learning-map-card"><span>${track[0]}</span><div><small>${track[2]}</small><h3>${track[1]}</h3><p>${track[3]}</p><b>${content.open} <i aria-hidden="true">→</i></b></div></a>`).join('')}</div></section>
    <section class="learning-methods" aria-labelledby="learning-methods-title"><h2 id="learning-methods-title">${content.methodTitle}</h2><div>${content.methods.map((method, index) => `<article><span>0${index + 1}</span><h3>${method[0]}</h3><p>${method[1]}</p></article>`).join('')}</div></section>
    <section class="learning-bridge"><div><p class="eyebrow">Shared methods</p><h2>${content.bridgeTitle}</h2><p>${content.bridgeText}</p></div><div class="learning-bridge-actions"><a href="#/learning/statistics">${content.bridgeLink}</a><a href="#/blog/data-analysis">${content.dataLink}</a></div></section>
    <aside class="learning-source-note"><h2>${content.sourceTitle}</h2><p>${content.sourceText}</p></aside>
  </div>`;
  bindLearningRoutes();
}

const statisticsLearningMapContent = {
  zh: {
    eyebrow: 'Statistics learning map',
    title: '統計與因果推論學習地圖',
    lead: '以每週課程問題為主線，把因果思考、研究設計、估計與不確定性逐步連起來。這不是整理講義，而是記錄我如何理解、查核並應用統計概念。',
    guideTitle: '每週固定的整理方法',
    guide: [
      ['課前定位', '記下本週想回答的科學問題、estimand 與不理解的術語。'],
      ['課後重建', '不看講義先重述核心概念，再回到原始教材修正。'],
      ['雙層寫作', '以白話版建立直覺，專業版保留符號、假設與方法限制。'],
      ['研究轉譯', '把方法連回運動、EEG、HRV 或認知神經科學的研究問題。']
    ],
    timelineTitle: '課程週記',
    timelineLead: '只發布具有可查核來源的週次；若錄音或講義尚未能檢索，先保留位置，不用推測補齊。',
    open: '閱讀本週筆記',
    pending: '來源待補',
    weeks: [
      ['01', '2026/09/15', '因果思考與潛在結果', '從相關與因果的差異，進入反事實、隨機分派及識別假設。', 'bayesian-causal-inference-week-01', 'published'],
      ['02', '2026/09/22', '傾向分數與推論範圍', '理解觀察性資料如何處理已測量混淆，並區分有限母體與超母體。', 'bayesian-causal-inference-week-02', 'published'],
      ['03', '2026/09/29', '二元結果、潛在結果與因果圖', '從 RD、RR、OR 進入 SUTVA，並分辨混淆、對撞、中介與工具變數。', 'bayesian-causal-inference-week-03', 'published'],
      ['04', '2026/10/13', 'Fisher 隨機化檢定', '從嚴格虛無假設建立隨機化分配、精確 p 值與蒙地卡羅近似。', 'bayesian-causal-inference-week-04', 'published'],
      ['05', '2026/10/16', '估計目標、隨機化機制與區組', '區分 estimand 與 estimator，並理解不等機率指派、HT 加權及區組設計。', 'bayesian-causal-inference-week-05', 'published'],
      ['06', '2026/10/20', '多重統計量、Combined FRT 與 Monte Carlo', '避免事後挑選最小 p 值，並讓近似抽樣忠於原始指派機制。', 'bayesian-causal-inference-week-06', 'published']
    ],
    sourceTitle: '資料來源與更新原則',
    sourceText: '目前依據國立中央大學 NS5141 課程講義、課堂錄音、作業與 Peng Ding 的因果推論教材整理。NotebookLM 用於限定來源檢索；文章內容仍以原始教材查核，課程資料不整批公開。',
    notebook: '開啟私人 NotebookLM 資料庫 ↗'
  },
  en: {
    eyebrow: 'Statistics learning map',
    title: 'Statistics and causal inference learning map',
    lead: 'A weekly course-driven path connecting causal questions, research design, estimation, and uncertainty. These notes document interpretation and verification rather than reproduce course materials.',
    guideTitle: 'A repeatable weekly workflow',
    guide: [
      ['Frame', 'Write down the scientific question, estimand, and unfamiliar terms before class.'],
      ['Reconstruct', 'Explain the core ideas from memory, then correct them against the original sources.'],
      ['Write twice', 'Use a plain-language version for intuition and a professional version for notation and assumptions.'],
      ['Translate', 'Connect each method to exercise, EEG, HRV, or cognitive-neuroscience research.']
    ],
    timelineTitle: 'Weekly course notes',
    timelineLead: 'Only weeks supported by retrievable sources are published; missing materials remain visibly pending rather than being inferred.',
    open: 'Read this note',
    pending: 'Sources pending',
    weeks: [
      ['01', '2026/09/15', 'Causal thinking and potential outcomes', 'From association versus causation to counterfactuals, randomization, and identification assumptions.', 'bayesian-causal-inference-week-01', 'published'],
      ['02', '2026/09/22', 'Propensity scores and scope of inference', 'Address measured confounding in observational data and distinguish finite from superpopulation inference.', 'bayesian-causal-inference-week-02', 'published'],
      ['03', '2026/09/29', 'Binary outcomes, potential outcomes, and DAGs', 'Move from RD, RR, and OR to SUTVA and distinguish confounders, colliders, mediators, and instruments.', 'bayesian-causal-inference-week-03', 'published'],
      ['04', '2026/10/13', 'Fisher randomization inference', 'Build exact p values and Monte Carlo approximations from the sharp null and assignment mechanism.', 'bayesian-causal-inference-week-04', 'published'],
      ['05', '2026/10/16', 'Estimands, assignment, and blocking', 'Separate estimands from estimators and connect unequal assignment, HT weighting, and blocked designs.', 'bayesian-causal-inference-week-05', 'published'],
      ['06', '2026/10/20', 'Multiple statistics, Combined FRT, and Monte Carlo', 'Avoid choosing the smallest p value after the fact and preserve the original assignment mechanism in approximate resampling.', 'bayesian-causal-inference-week-06', 'published']
    ],
    sourceTitle: 'Sources and update policy',
    sourceText: 'The map draws on NCU NS5141 slides, class recordings, assignments, and Peng Ding’s causal-inference text. NotebookLM supports source-bounded retrieval; original materials remain the authority and are not republished in bulk.',
    notebook: 'Open the private NotebookLM collection ↗'
  }
};

function renderStatisticsLearningMap() {
  const content = statisticsLearningMapContent[lang] || statisticsLearningMapContent.zh;
  const weeks = content.weeks.map(week => {
    const action = week[5] === 'published'
      ? `<a href="#/post/${week[4]}">${content.open} <span aria-hidden="true">→</span></a>`
      : `<span class="statistics-week-pending">${content.pending}</span>`;
    return `<li class="statistics-week statistics-week-${week[5]}"><div class="statistics-week-index"><span>${week[0]}</span><time>${week[1]}</time></div><div><h2>${week[2]}</h2><p>${week[3]}</p>${action}</div></li>`;
  }).join('');
  app.innerHTML = `<div class="page-shell learning-map-page statistics-map-page">
    <a class="back-link" href="#/learning">${lang === 'zh' ? '← 返回專業學習地圖' : '← Back to the professional learning map'}</a>
    <header class="learning-map-hero"><p class="eyebrow">${content.eyebrow}</p><h1>${content.title}</h1><p>${content.lead}</p></header>
    <section class="statistics-study-method" aria-labelledby="statistics-method-title"><h2 id="statistics-method-title">${content.guideTitle}</h2><ol>${content.guide.map((item, index) => `<li><span>0${index + 1}</span><div><strong>${item[0]}</strong><p>${item[1]}</p></div></li>`).join('')}</ol></section>
    <section class="statistics-timeline" aria-labelledby="statistics-timeline-title"><header><p class="eyebrow">Weekly notes</p><h2 id="statistics-timeline-title">${content.timelineTitle}</h2><p>${content.timelineLead}</p></header><ol>${weeks}</ol></section>
    <aside class="learning-source-note"><h2>${content.sourceTitle}</h2><p>${content.sourceText}</p><a href="https://notebook.google.com/notebook/2178d476-8149-4a30-a80b-76b9b1ef7cd6" target="_blank" rel="noopener noreferrer">${content.notebook}</a></aside>
  </div>`;
}

async function renderPublications() {
  let response;
  if (lang === 'en') {
    try { response = await fetchSiteFile('posts/publications.en.md'); } catch (e) { response = null; }
  }
  if (!response) response = await fetchSiteFile('posts/publications.md');
  const content = safeMarkdownParse(await response.text());
  const labels = lang === 'zh' ? {
    home: '首頁', title: '學術發表', description: '期刊論文與國內外研討會發表紀錄。'
  } : {
    home: 'Home', title: 'Publications', description: 'Journal articles and national and international conference presentations.'
  };
  app.innerHTML = `<div class="page-shell publications-page"><article>
    <header class="post-header"><div class="breadcrumbs"><a href="#/">${labels.home}</a></div><h1>${labels.title}</h1><p>${labels.description}</p></header>
    <div class="publication-links"><a href="https://orcid.org/0009-0003-2432-9812" target="_blank" rel="noopener noreferrer">ORCID ↗</a><a href="https://scholar.google.com.tw/citations?user=uHNX07sAAAAJ&amp;hl=${lang === 'zh' ? 'zh-TW' : 'en'}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a></div>
    <div class="markdown-body">${content}</div>
  </article></div>`;
}

function renderDataAnalysisGuide(posts) {
  const c = t();
  const postById = new Map(posts.map(post => [post.id, post]));
  const trackPostIds = [
    ['data-analysis-workflow', 'data-types-tidy-research-data'],
    ['research-data-visualization'],
    ['p-value-hypothesis-testing', 'effect-size-confidence-interval-sample-size', 'post-hoc-power-confidence-interval'],
    ['python-statistics-pipeline', 'audit-ai-statistical-analysis-results', 'garmin-raw-data-hrv'],
    ['bayesian-causal-inference-week-01', 'bayesian-causal-inference-week-02', 'bayesian-causal-inference-week-03', 'bayesian-causal-inference-week-04', 'bayesian-causal-inference-week-05', 'bayesian-causal-inference-week-06']
  ];
  const tracks = c.dataGuideTracks.map(([title, description], index) => {
    const links = trackPostIds[index]
      .map(id => postById.get(id))
      .filter(Boolean)
      .map(post => `<li><a href="#/post/${post.id}">${postTitle(post)}<span aria-hidden="true">→</span></a></li>`)
      .join('');
    return `<li class="learning-track"><div class="learning-track-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</div><div><h3>${title}</h3><p>${description}</p><ul>${links}</ul></div></li>`;
  }).join('');
  return `<section class="data-learning-guide" aria-labelledby="data-learning-title">
    <header class="learning-guide-header"><div><p class="eyebrow">${c.dataGuideEyebrow}</p><h2 id="data-learning-title">${c.dataGuideTitle}</h2><p>${c.dataGuideDesc}</p></div><span>${c.dataGuideCount(posts.length)}</span></header>
    <ol class="learning-track-list">${tracks}</ol>
    <a class="learning-start-link" href="#/post/data-analysis-workflow">${c.dataGuideStart}</a>
  </section>`;
}

async function renderBlog(requestedCategory = 'all') {
  const posts = newestFirst((await getPosts()).filter(post => post.id !== 'publications' && post.category !== 'learning-foundations'));
  const c = t();
  const activeCategory = c.categories.some(item => item[0] === requestedCategory) ? requestedCategory : 'all';
  const visiblePosts = activeCategory === 'all' ? posts : posts.filter(post => post.category === activeCategory);
  const renderCards = items => items.map((post, index) => `<a class="blog-card${index === 0 ? ' blog-card-featured' : ''}" href="#/post/${post.id}">${index === 0 ? `<span class="featured-label">${lang === 'zh' ? '最新文章' : 'Latest article'}</span>` : ''}<div class="post-meta">${categoryLabel(post.category)} · <time datetime="${post.date}">${formatPostDate(post.date)}</time></div><h2>${postTitle(post)}</h2><p>${postDescription(post)}</p>${tagList(post)}<span class="version-badge">${c.simpleVersion} · ${c.professionalVersion}</span></a>`).join('');
  const dataGuide = activeCategory === 'data-analysis' ? renderDataAnalysisGuide(visiblePosts) : '';
  const articleListHeading = activeCategory === 'data-analysis' ? `<header class="article-list-heading"><h2>${c.dataAllArticles}</h2><p>${c.dataAllArticlesDesc}</p></header>` : '';
  const searchControls = `<div class="article-search"><label for="article-search-input">${c.searchLabel}</label><div class="article-search-control"><span aria-hidden="true">⌕</span><input id="article-search-input" name="article-search" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="${c.searchPlaceholder}"><button id="article-search-clear" type="button" hidden>${c.clearSearch}</button></div><p id="article-search-status" role="status" aria-live="polite"></p></div>`;
  const categoryFilter = `<nav class="category-filter" aria-label="${c.categoryFilterLabel}">${c.categories.map(([id, label]) => { const count = id === 'all' ? posts.length : posts.filter(post => post.category === id).length; const href = id === 'all' ? '#/blog' : `#/blog/${id}`; return `<a href="${href}" ${activeCategory === id ? 'aria-current="page"' : ''}><span>${label}</span><b>${count}</b></a>`; }).join('')}</nav>`;
  const blogControls = activeCategory === 'data-analysis' ? `${categoryFilter}${dataGuide}${articleListHeading}${searchControls}` : `${searchControls}${categoryFilter}`;
  app.innerHTML = `<div class="page-shell blog-page"><header class="inner-hero"><p class="eyebrow">${c.blogEyebrow}</p><h1 class="display">${c.blogTitle}</h1><p>${c.blogDesc}</p><p class="blog-version-intro">${c.blogVersionIntro}</p></header>
    ${blogControls}
    <div class="blog-grid" id="article-search-results">${visiblePosts.length ? renderCards(visiblePosts) : `<p class="empty-category">${c.noPosts}</p>`}</div></div>`;

  const searchInput = document.querySelector('#article-search-input');
  const clearButton = document.querySelector('#article-search-clear');
  const status = document.querySelector('#article-search-status');
  const results = document.querySelector('#article-search-results');

  const updateSearch = () => {
    const query = searchInput.value.trim().toLocaleLowerCase(lang === 'zh' ? 'zh-Hant' : 'en');
    const matches = query ? visiblePosts.filter(post => {
      const searchable = [post.title, post.description, post.titleEn, post.descriptionEn, categoryLabel(post.category), ...(post.tags || [])].join(' ').toLocaleLowerCase(lang === 'zh' ? 'zh-Hant' : 'en');
      return searchable.includes(query);
    }) : visiblePosts;
    clearButton.hidden = query.length === 0;
    status.textContent = query ? c.searchResults(matches.length) : '';
    results.innerHTML = matches.length ? renderCards(matches) : `<p class="empty-category">${query ? c.noSearchResults : c.noPosts}</p>`;
  };

  searchInput.addEventListener('input', updateSearch);
  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    updateSearch();
    searchInput.focus();
  });
}

function parseArticleVersions(source) {
  const simpleMarker = '<!-- SIMPLE -->';
  const professionalMarker = '<!-- PROFESSIONAL -->';
  const simpleStart = source.indexOf(simpleMarker);
  const professionalStart = source.indexOf(professionalMarker);

  if (simpleStart === -1 || professionalStart === -1 || professionalStart < simpleStart) {
    const fallback = source.trim();
    return { simple: fallback, professional: fallback };
  }

  return {
    simple: source.slice(simpleStart + simpleMarker.length, professionalStart).trim(),
    professional: source.slice(professionalStart + professionalMarker.length).trim()
  };
}

function initCorsiDemo() {
  const demos = document.querySelectorAll('.corsi-demo');
  if (demos.length === 0) return;

  demos.forEach(demo => {
    const stage = demo.querySelector('.corsi-stage');
    const status = demo.querySelector('.corsi-status');
    const startBtn = demo.querySelector('.corsi-start');
    if (!stage || !status || !startBtn) return;

    // Only create blocks if they don't exist yet
    if (stage.children.length === 0) {
      for (let i = 0; i < 9; i++) {
        const block = document.createElement('button');
        block.className = 'corsi-block';
        block.dataset.index = i;
        stage.appendChild(block);
      }
    }

    const blocks = Array.from(stage.querySelectorAll('.corsi-block'));
    let sequence = [];
    let userStep = 0;
    let state = 'idle'; 
    let activeTimeout;
    
    function playSequence() {
      state = 'playing';
      status.textContent = '請記住發亮的順序…';
      startBtn.hidden = true;
      let i = 0;
      
      blocks.forEach(b => b.classList.remove('active', 'clicked'));

      const playNext = () => {
        if (i > 0) blocks[sequence[i-1]].classList.remove('active');
        if (i < sequence.length) {
          blocks[sequence[i]].classList.add('active');
          i++;
          activeTimeout = setTimeout(playNext, 800);
        } else {
          state = 'waiting_user';
          status.textContent = '換你了！請依序點擊方塊。';
        }
      };
      
      activeTimeout = setTimeout(playNext, 600);
    }

    function nextLevel() {
      let next;
      do {
        next = Math.floor(Math.random() * 9);
      } while (sequence.length > 0 && next === sequence[sequence.length - 1]);
      sequence.push(next);
      userStep = 0;
      status.textContent = `第 ${sequence.length} 關準備…`;
      activeTimeout = setTimeout(playSequence, 1000);
    }

    startBtn.addEventListener('click', () => {
      clearTimeout(activeTimeout);
      blocks.forEach(b => b.classList.remove('active', 'clicked'));
      sequence = [];
      nextLevel();
    });

    blocks.forEach(block => {
      block.addEventListener('click', () => {
        if (state !== 'waiting_user') return;
        
        const idx = parseInt(block.dataset.index);
        block.classList.add('clicked');
        setTimeout(() => block.classList.remove('clicked'), 200);

        if (idx === sequence[userStep]) {
          userStep++;
          if (userStep === sequence.length) {
            state = 'playing';
            status.textContent = '正確！準備下一回合…';
            activeTimeout = setTimeout(nextLevel, 500);
          }
        } else {
          state = 'gameover';
          status.textContent = `遊戲結束！你的工作記憶廣度 (Span) 是 ${sequence.length - 1}`;
          startBtn.hidden = false;
          startBtn.textContent = '再試一次';
        }
      });
    });
  });
}

function initConflictDemo() {
  const demos = document.querySelectorAll('.conflict-demo');
  if (demos.length === 0) return;

  demos.forEach(demo => {
    const stage = demo.querySelector('.conflict-stage');
    const status = demo.querySelector('.conflict-status');
    const startBtn = demo.querySelector('.conflict-start');
    const stimulus = demo.querySelector('.conflict-stimulus');
    const resultBox = demo.querySelector('.conflict-result');
    if (!stage || !status || !startBtn || !stimulus || !resultBox) return;

    let state = 'idle';
    let trials = [];
    let currentTrial = 0;
    const maxTrials = 10;
    let tStimulus = 0;
    let swipeStart = null;
    const directionSymbols = { up: '↑', right: '→', down: '↓', left: '←' };
    const directionLabels = { up: '上', right: '右', down: '下', left: '左' };

    function generateTrials() {
      trials = window.ConflictTask.createTrials(maxTrials);
    }

    function showFixation() {
      state = 'waiting';
      swipeStart = null;
      stimulus.textContent = '+';
      stimulus.className = 'conflict-stimulus';
      stage.classList.remove('is-correct', 'is-incorrect');
      status.textContent = `第 ${currentTrial + 1}／${maxTrials} 題：請準備`;
      setTimeout(showStimulus, 500 + Math.random() * 500);
    }

    function showStimulus() {
      if (state !== 'waiting') return;
      state = 'shown';
      const trial = trials[currentTrial];
      stimulus.textContent = directionSymbols[trial.arrowDirection];
      stimulus.className = `conflict-stimulus ${trial.isReversed ? 'is-incongruent' : 'is-congruent'}`;
      status.textContent = trial.isReversed ? '紅色：請選相反方向' : '藍色：請選相同方向';
      tStimulus = performance.now();
    }

    function finishGame() {
      state = 'gameover';
      stimulus.textContent = '完成';
      stimulus.className = 'conflict-stimulus';
      startBtn.hidden = false;
      startBtn.textContent = '再試一次';
      controls.hidden = true;
      document.removeEventListener('keydown', handleKey);

      const congruentTrials = trials.filter(t => !t.isReversed && t.correct);
      const incongruentTrials = trials.filter(t => t.isReversed && t.correct);
      const correctCount = trials.filter(t => t.correct).length;
      const meanRt = conditionTrials => conditionTrials.length
        ? Math.round(conditionTrials.reduce((sum, trial) => sum + trial.rt, 0) / conditionTrials.length)
        : null;
      const cRt = meanRt(congruentTrials);
      const iRt = meanRt(incongruentTrials);
      const interferenceCost = cRt !== null && iRt !== null ? iRt - cRt : null;

      resultBox.innerHTML = `
        <div class="demo-result-grid">
          <div><b>藍色／一致</b><br>${cRt === null ? 'N/A' : `${cRt} ms`}</div>
          <div><b>紅色／不一致</b><br>${iRt === null ? 'N/A' : `${iRt} ms`}</div>
        </div>
        <p class="demo-result-note">準確率：${Math.round(correctCount / maxTrials * 100)}%<br>一致性效果：${interferenceCost === null ? 'N/A' : `${interferenceCost} ms`}</p>
      `;
      resultBox.hidden = false;
      status.textContent = '測驗完成！結果僅供理解作業，不代表正式評估。';
    }

    const handleInput = direction => {
      if (state !== 'shown') return;
      const trial = trials[currentTrial];
      trial.rt = performance.now() - tStimulus;
      trial.correct = direction === trial.targetDirection;
      stage.classList.add(trial.correct ? 'is-correct' : 'is-incorrect');
      status.textContent = trial.correct
        ? `正確：目標方向是${directionLabels[trial.targetDirection]}`
        : `錯誤：正確方向是${directionLabels[trial.targetDirection]}`;

      state = 'idle';
      currentTrial++;
      setTimeout(() => {
        if (currentTrial < maxTrials) showFixation();
        else finishGame();
      }, 450);
    };

    const handleKey = event => {
      if (state !== 'shown') return;
      const keyDirection = {
        ArrowUp: 'up', ArrowRight: 'right', ArrowDown: 'down', ArrowLeft: 'left'
      }[event.key];
      if (!keyDirection) return;
      event.preventDefault();
      handleInput(keyDirection);
    };

    const controls = document.createElement('div');
    controls.className = 'conflict-controls';
    controls.setAttribute('aria-label', '滑動方向選擇');
    controls.innerHTML = `
      <button type="button" class="conflict-btn" data-direction="up" aria-label="往上滑">↑</button>
      <button type="button" class="conflict-btn" data-direction="left" aria-label="往左滑">←</button>
      <button type="button" class="conflict-btn" data-direction="down" aria-label="往下滑">↓</button>
      <button type="button" class="conflict-btn" data-direction="right" aria-label="往右滑">→</button>
    `;
    demo.appendChild(controls);
    controls.hidden = true;
    controls.querySelectorAll('.conflict-btn').forEach(button => {
      button.addEventListener('click', () => handleInput(button.dataset.direction));
    });

    stage.addEventListener('pointerdown', event => {
      if (state !== 'shown') return;
      swipeStart = { x: event.clientX, y: event.clientY };
      stage.setPointerCapture?.(event.pointerId);
    });
    stage.addEventListener('pointerup', event => {
      if (!swipeStart) return;
      const start = swipeStart;
      swipeStart = null;
      if (state !== 'shown') return;
      const direction = window.ConflictTask.getSwipeDirection(
        event.clientX - start.x,
        event.clientY - start.y
      );
      if (direction) handleInput(direction);
    });
    stage.addEventListener('pointercancel', () => { swipeStart = null; });

    startBtn.addEventListener('click', () => {
      generateTrials();
      currentTrial = 0;
      startBtn.hidden = true;
      resultBox.hidden = true;
      controls.hidden = false;
      status.textContent = '藍色選同方向，紅色選反方向；可在箭頭區滑動，或使用按鈕與鍵盤。';
      document.removeEventListener('keydown', handleKey);
      document.addEventListener('keydown', handleKey);
      setTimeout(showFixation, 1000);
    });
  });
}

function initCardSortDemo() {
  const demos = document.querySelectorAll('.cardsort-demo');
  if (demos.length === 0) return;

  const shapes = ['circle', 'square', 'triangle'];
  const colors = ['#e74c3c', '#3498db', '#2ecc71'];

  demos.forEach(demo => {
    const targetArea = demo.querySelector('.cs-target');
    const optionsArea = demo.querySelector('.cs-options');
    const status = demo.querySelector('.cs-status');
    const startBtn = demo.querySelector('.cs-start');
    const resultBox = demo.querySelector('.cs-result');
    if (!targetArea || !optionsArea || !status || !startBtn) return;

    let state = 'idle';
    let trials = [];
    let currentTrial = 0;
    const maxTrials = 10;
    let tStart = 0;
    let currentTarget = null;
    let currentCorrectIndex = -1;

    function renderCard(shape, color, interactive = false) {
      const el = document.createElement(interactive ? 'button' : 'div');
      el.className = 'cs-card';
      if (interactive) el.type = 'button';
      const shapeElement = document.createElement('div');
      const colorName = color === colors[0] ? 'red' : color === colors[1] ? 'blue' : 'green';
      shapeElement.className = `cs-shape cs-shape-${shape} cs-color-${colorName}`;
      shapeElement.setAttribute('aria-hidden', 'true');
      el.appendChild(shapeElement);
      const shapeLabel = { circle: '圓形', square: '方形', triangle: '三角形' }[shape];
      const colorLabel = { red: '紅色', blue: '藍色', green: '綠色' }[colorName];
      el.setAttribute('aria-label', `${colorLabel}${shapeLabel}`);
      if (!interactive) el.setAttribute('role', 'img');
      return el;
    }

    function generateTrial() {
      // 50% Match rule, 50% Non-match rule
      const isMatch = Math.random() > 0.5;
      const targetShape = shapes[Math.floor(Math.random() * shapes.length)];
      const targetColor = colors[Math.floor(Math.random() * colors.length)];
      
      let options = [];
      let correctIdx = Math.floor(Math.random() * 3);
      
      for (let i = 0; i < 3; i++) {
        if (i === correctIdx) {
          if (isMatch) {
            options.push({ shape: targetShape, color: targetColor });
          } else {
            // Find completely different shape and color
            let diffShape = shapes.find(s => s !== targetShape);
            let diffColor = colors.find(c => c !== targetColor);
            options.push({ shape: diffShape, color: diffColor });
          }
        } else {
          // Distractors
          if (isMatch) {
            // Distractors should not be perfect matches
            let s = shapes[Math.floor(Math.random() * shapes.length)];
            let c = colors[Math.floor(Math.random() * colors.length)];
            while (s === targetShape && c === targetColor) {
              s = shapes[Math.floor(Math.random() * shapes.length)];
              c = colors[Math.floor(Math.random() * colors.length)];
            }
            options.push({ shape: s, color: c });
          } else {
            // Non-match rule: distractors MUST share at least one attribute so they aren't completely different
            let shareAttr = Math.random() > 0.5; // Share shape or color
            if (shareAttr) {
              let c = colors.find(c => c !== targetColor);
              options.push({ shape: targetShape, color: c || colors[0] });
            } else {
              let s = shapes.find(s => s !== targetShape);
              options.push({ shape: s || shapes[0], color: targetColor });
            }
          }
        }
      }
      return { isMatch, target: { shape: targetShape, color: targetColor }, options, correctIdx, rt: null, correct: false };
    }

    function showTrial() {
      targetArea.innerHTML = '';
      optionsArea.innerHTML = '';
      
      const trial = trials[currentTrial];
      
      const tCard = renderCard(trial.target.shape, trial.target.color);
      targetArea.appendChild(tCard);

      trial.options.forEach((opt, idx) => {
        const oCard = renderCard(opt.shape, opt.color, true);
        oCard.addEventListener('click', () => {
          if (state !== 'playing') return;
          handleResponse(idx);
        });
        optionsArea.appendChild(oCard);
      });

      state = 'playing';
      tStart = performance.now();
      status.textContent = `第 ${currentTrial + 1} / ${maxTrials} 題 (請選出答案)`;
    }

    function handleResponse(idx) {
      const trial = trials[currentTrial];
      trial.rt = performance.now() - tStart;
      trial.correct = (idx === trial.correctIdx);

      const cards = optionsArea.querySelectorAll('.cs-card');
      cards[idx].classList.add(trial.correct ? 'correct' : 'incorrect');

      state = 'idle';
      setTimeout(() => {
        currentTrial++;
        if (currentTrial < maxTrials) {
          showTrial();
        } else {
          finishGame();
        }
      }, 500);
    }

    function finishGame() {
      state = 'gameover';
      targetArea.innerHTML = '';
      optionsArea.innerHTML = '';
      startBtn.hidden = false;
      startBtn.textContent = '再測一次';
      
      const matchTrials = trials.filter(t => t.isMatch && t.correct);
      const nonMatchTrials = trials.filter(t => !t.isMatch && t.correct);
      
      const mRt = matchTrials.length ? Math.round(matchTrials.reduce((a, b) => a + b.rt, 0) / matchTrials.length) : 'N/A';
      const nmRt = nonMatchTrials.length ? Math.round(nonMatchTrials.reduce((a, b) => a + b.rt, 0) / nonMatchTrials.length) : 'N/A';
      
      resultBox.innerHTML = `
        <div class="demo-result-grid">
          <div><b>規則一 (完全匹配)</b><br/>${mRt} ms</div>
          <div><b>規則二 (完全不同)</b><br/>${nmRt} ms</div>
        </div>
        <p class="demo-result-note">* 切換代價 (Switching Cost) = ${nmRt !== 'N/A' && mRt !== 'N/A' ? nmRt - mRt : 'N/A'} ms</p>
      `;
      resultBox.hidden = false;
      status.textContent = '測驗完成！請看下方結果。';
    }

    startBtn.addEventListener('click', () => {
      trials = [];
      for(let i=0; i<maxTrials; i++) trials.push(generateTrial());
      currentTrial = 0;
      startBtn.hidden = true;
      resultBox.hidden = true;
      showTrial();
    });
  });
}

function initReactionDemo() {
  const demo = document.querySelector('#rtDemo');
  if (!demo) return;
  const stage = demo.querySelector('#rtStage');
  const startBtn = demo.querySelector('#rtStart');
  const targetBtn = demo.querySelector('#rtTarget');
  const status = demo.querySelector('#rtStatus');
  const result = demo.querySelector('#rtResult');
  const rtValue = demo.querySelector('#rtValue');
  const mtValue = demo.querySelector('#mtValue');

  let state = 'idle';
  let timerId = null;
  let tStimulus = 0;
  let tReleased = 0;

  function resetTrial(message) {
    clearTimeout(timerId);
    state = 'idle';
    targetBtn.hidden = true;
    status.textContent = message;
  }

  function placeTargetRandomly() {
    const bounds = stage.getBoundingClientRect();
    const maxLeft = Math.max(bounds.width - 84, 0);
    const maxTop = Math.max(bounds.height - 84, 0);
    targetBtn.style.left = `${Math.round(Math.random() * maxLeft)}px`;
    targetBtn.style.top = `${Math.round(Math.random() * maxTop)}px`;
  }

  startBtn.addEventListener('pointerdown', event => {
    event.preventDefault();
    if (state !== 'idle') return;
    state = 'waiting';
    result.hidden = true;
    status.textContent = '等待中…現在放開就算提前猜測。';
    const delay = 1200 + Math.random() * 2000;
    timerId = setTimeout(() => {
      state = 'target-shown';
      placeTargetRandomly();
      targetBtn.hidden = false;
      tStimulus = performance.now();
      status.textContent = '放開紅色方塊，再點擊藍色方塊！';
    }, delay);
  });

  startBtn.addEventListener('pointerup', () => {
    if (state === 'waiting') {
      resetTrial('太早放開了，這算提前猜測——再試一次。');
      return;
    }
    if (state === 'target-shown') {
      tReleased = performance.now();
      state = 'released';
      status.textContent = '現在點擊藍色方塊。';
    }
  });

  targetBtn.addEventListener('pointerdown', event => {
    event.preventDefault();
    if (state !== 'released') return;
    const tClicked = performance.now();
    const rt = Math.round(tReleased - tStimulus);
    const mt = Math.round(tClicked - tReleased);
    rtValue.textContent = rt;
    mtValue.textContent = mt;
    result.hidden = false;
    resetTrial('點「按住」再試一次。');
  });
}

function initBbiDemo() {
  const demos = document.querySelectorAll('.bbi-demo');
  if (demos.length === 0) return;

  demos.forEach(demo => {
  const timeline = demo.querySelector('#bbiTimeline');
  const rmssdOut = demo.querySelector('#bbiRmssd');
  const countOut = demo.querySelector('#bbiCount');
  const status = demo.querySelector('#bbiStatus');
  const gapBtn = demo.querySelector('#bbiModeGap');
  const fillBtn = demo.querySelector('#bbiModeFill');

  // Simulated beat timestamps (ms), two real segments separated by a device dropout.
  const segmentA = [0, 780, 1585, 2380, 3200, 3960];
  const dropoutMs = 4000;
  const segmentB = segmentA.map(t => t + 3960 + dropoutMs).slice(1); // continues after the gap
  const realBeats = segmentA.concat(segmentB);
  const lastKnownBbi = segmentA[segmentA.length - 1] - segmentA[segmentA.length - 2]; // 760ms
  const GAP_THRESHOLD_MS = 1500;

  function buildFilledBeats() {
    const filled = [...segmentA];
    let t = segmentA[segmentA.length - 1];
    const gapEnd = segmentB[0];
    while (t + lastKnownBbi < gapEnd) {
      t += lastKnownBbi;
      filled.push(t);
    }
    return filled.concat(segmentB);
  }

  function rmssd(beats, { excludeLargeGaps }) {
    const diffs = [];
    for (let i = 1; i < beats.length; i++) {
      const d = beats[i] - beats[i - 1];
      if (excludeLargeGaps && d > GAP_THRESHOLD_MS) continue;
      diffs.push(d);
    }
    if (diffs.length < 2) return { value: null, n: diffs.length };
    let sumSq = 0;
    for (let i = 1; i < diffs.length; i++) {
      sumSq += (diffs[i] - diffs[i - 1]) ** 2;
    }
    return { value: Math.sqrt(sumSq / (diffs.length - 1)), n: diffs.length };
  }

  function render(mode) {
    const beats = mode === 'fill' ? buildFilledBeats() : realBeats;
    const totalSpan = beats[beats.length - 1] - beats[0];
    timeline.innerHTML = beats.map((t, i) => {
      const isSynthetic = mode === 'fill' && t > segmentA[segmentA.length - 1] && t < segmentB[0];
      const left = (t / totalSpan) * 100;
      return `<span class="bbi-beat${isSynthetic ? ' bbi-beat-synthetic' : ''}" style="left:${left}%" title="${isSynthetic ? '填補產生的假心跳' : '真實心跳'}"></span>`;
    }).join('');
    const { value, n } = rmssd(beats, { excludeLargeGaps: mode === 'gap' });
    rmssdOut.textContent = value === null ? '–' : value.toFixed(1);
    countOut.textContent = `（採用 ${n} 個相鄰間隔）`;
    status.textContent = mode === 'gap'
      ? '目前顯示：保留缺口，只用同一段連續心跳的間隔計算 RMSSD。'
      : '目前顯示：用最後已知的 BBI（760 ms）向前填補缺口——填補區間的點是軟體生出來的假心跳，不是真實觀測。';
    gapBtn.setAttribute('aria-pressed', String(mode === 'gap'));
    fillBtn.setAttribute('aria-pressed', String(mode === 'fill'));
  }

  gapBtn.addEventListener('click', () => render('gap'));
  fillBtn.addEventListener('click', () => render('fill'));
  render('gap');
  });
}

function initPoincareDemos() {
  const scenarios = {
    rest: { label: '安靜休息', mean: 900, sd1: 38, sd2: 76, seed: 11 },
    recovery: { label: '運動後早期恢復', mean: 560, sd1: 10, sd2: 25, seed: 23 },
    fitHigh: { label: '心肺適能較高', mean: 970, sd1: 47, sd2: 91, seed: 31 },
    fitLow: { label: '心肺適能較低', mean: 810, sd1: 25, sd2: 53, seed: 43 },
    active: { label: '規律運動', mean: 920, sd1: 42, sd2: 82, seed: 59 },
    sedentary: { label: '久坐情境', mean: 840, sd1: 28, sd2: 59, seed: 71 }
  };
  const comparisons = {
    'rest-recovery': {
      keys: ['rest', 'recovery'],
      note: '運動後早期恢復的模擬點雲較集中、平均 BBI 較短；實際恢復速度需依相同個體與相同時間窗比較。'
    },
    fitness: {
      keys: ['fitHigh', 'fitLow'],
      note: '這是「較高適能可能伴隨較高靜息迷走神經相關 HRV」的研究假設，不代表每位高適能者都會有較大的點雲。'
    },
    habit: {
      keys: ['active', 'sedentary'],
      note: '規律運動與久坐是不同構念；現有研究對久坐時間與 HRV 的關係並不一致，應分別量測與建模。'
    }
  };

  function random(seed) {
    let value = seed >>> 0;
    return () => {
      value = (1664525 * value + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function normalPair(rand) {
    const u1 = Math.max(rand(), 1e-9);
    const u2 = rand();
    const radius = Math.sqrt(-2 * Math.log(u1));
    return [radius * Math.cos(2 * Math.PI * u2), radius * Math.sin(2 * Math.PI * u2)];
  }

  function makePoints(scenario) {
    const rand = random(scenario.seed);
    const points = [];
    for (let i = 0; i < 110; i++) {
      const [along, across] = normalPair(rand);
      points.push({
        x: scenario.mean + (scenario.sd2 * along - scenario.sd1 * across) / Math.SQRT2,
        y: scenario.mean + (scenario.sd2 * along + scenario.sd1 * across) / Math.SQRT2
      });
    }
    return points;
  }

  function draw(canvas, scenario) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const pad = 36;
    const min = 400;
    const max = 1150;
    const scaleX = value => pad + ((value - min) / (max - min)) * (width - pad * 2);
    const scaleY = value => height - pad - ((value - min) / (max - min)) * (height - pad * 2);
    const styles = getComputedStyle(document.documentElement);
    const grid = styles.getPropertyValue('--tertiary').trim() || '#d6d6d6';
    const textColor = styles.getPropertyValue('--secondary').trim() || '#6b7280';
    const accent = styles.getPropertyValue('--accent').trim() || '#0d7377';

    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = grid;
    ctx.fillStyle = textColor;
    ctx.font = '11px sans-serif';
    ctx.lineWidth = 1;
    [500, 700, 900, 1100].forEach(tick => {
      const x = scaleX(tick);
      const y = scaleY(tick);
      ctx.beginPath(); ctx.moveTo(x, pad); ctx.lineTo(x, height - pad); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(width - pad, y); ctx.stroke();
      ctx.fillText(String(tick), x - 10, height - 16);
      ctx.fillText(String(tick), 4, y + 4);
    });
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = textColor;
    ctx.beginPath(); ctx.moveTo(scaleX(min), scaleY(min)); ctx.lineTo(scaleX(max), scaleY(max)); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = accent;
    ctx.globalAlpha = .58;
    makePoints(scenario).forEach(point => {
      ctx.beginPath();
      ctx.arc(scaleX(point.x), scaleY(point.y), 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = textColor;
    ctx.fillText('BBI(n) ms', width / 2 - 24, height - 2);
    ctx.save();
    ctx.translate(11, height / 2 + 28);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('BBI(n+1) ms', 0, 0);
    ctx.restore();
  }

  document.querySelectorAll('[data-poincare-demo]').forEach(demo => {
    const grid = demo.querySelector('[data-poincare-grid]');
    const note = demo.querySelector('[data-poincare-note]');

    function render(comparisonId) {
      const comparison = comparisons[comparisonId];
      grid.innerHTML = comparison.keys.map((key, index) => {
        const scenario = scenarios[key];
        const heartRate = Math.round(60000 / scenario.mean);
        const rmssd = scenario.sd1 * Math.SQRT2;
        return `<section class="poincare-card"><h3>${scenario.label}</h3><canvas width="330" height="300" data-scenario="${key}" aria-label="${scenario.label}的模擬 Poincaré plot"></canvas><dl><div><dt>平均心率</dt><dd>${heartRate} bpm</dd></div><div><dt>RMSSD</dt><dd>${rmssd.toFixed(1)} ms</dd></div><div><dt>SD1</dt><dd>${scenario.sd1} ms</dd></div><div><dt>SD2</dt><dd>${scenario.sd2} ms</dd></div></dl></section>`;
      }).join('');
      grid.querySelectorAll('canvas').forEach(canvas => draw(canvas, scenarios[canvas.dataset.scenario]));
      note.textContent = comparison.note;
      demo.querySelectorAll('[data-comparison]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.comparison === comparisonId)));
    }

    demo.querySelectorAll('[data-comparison]').forEach(button => button.addEventListener('click', () => render(button.dataset.comparison)));
    render('rest-recovery');
  });
}

function initCfcDemo() {
  const demo = document.querySelector('#cfcDemo');
  if (!demo) return;
  const canvas = demo.querySelector('#cfcCanvas');
  const ctx = canvas.getContext('2d');
  const slider = demo.querySelector('#cfcSlider');
  const valueOut = demo.querySelector('#cfcValue');
  const width = canvas.width;
  const height = canvas.height;
  const midY = height / 2;
  const slowFreq = 1.4; // cycles across the canvas — stands in for a slow rhythm (e.g. theta)
  const fastFreq = 18; // cycles across the canvas — stands in for a fast rhythm (e.g. gamma)

  function draw(couplingPct) {
    const coupling = couplingPct / 100;
    ctx.clearRect(0, 0, width, height);
    const styles = getComputedStyle(document.documentElement);
    const gridColor = styles.getPropertyValue('--tertiary').trim() || '#d6d6d6';
    const slowColor = '#2f6fed';
    const fastColor = styles.getPropertyValue('--accent').trim() || '#0d7377';

    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(width, midY);
    ctx.stroke();

    // Slow rhythm (phase reference)
    ctx.strokeStyle = slowColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= width; x++) {
      const phase = (x / width) * slowFreq * 2 * Math.PI;
      const y = midY - Math.sin(phase) * (height * 0.28);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Fast rhythm, amplitude modulated by the slow rhythm's phase (phase-amplitude coupling)
    ctx.strokeStyle = fastColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= width; x++) {
      const slowPhase = (x / width) * slowFreq * 2 * Math.PI;
      const envelope = 1 - coupling + coupling * (1 + Math.cos(slowPhase)) / 2;
      const fastPhase = (x / width) * fastFreq * 2 * Math.PI;
      const y = midY - Math.sin(fastPhase) * envelope * (height * 0.16);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Envelope guide (dashed)
    ctx.strokeStyle = fastColor;
    ctx.globalAlpha = 0.45;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x++) {
      const slowPhase = (x / width) * slowFreq * 2 * Math.PI;
      const envelope = 1 - coupling + coupling * (1 + Math.cos(slowPhase)) / 2;
      const y = midY - envelope * (height * 0.16);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }

  slider.addEventListener('input', () => {
    valueOut.textContent = `${slider.value}%`;
    draw(Number(slider.value));
  });
  valueOut.textContent = `${slider.value}%`;
  draw(Number(slider.value));
}

function initTimeFrequencyDemos() {
  const fs = 128;
  const sampleCount = 384;
  const duration = sampleCount / fs;
  const waveletFrequencies = Array.from({ length: 19 }, (_, index) => 4 + index * 2);

  function taperedBurst(t, start, end, frequency) {
    if (t < start || t > end) return 0;
    const phase = (t - start) / (end - start);
    const envelope = 0.5 - 0.5 * Math.cos(2 * Math.PI * phase);
    return envelope * Math.sin(2 * Math.PI * frequency * t);
  }

  function createSignal(mode) {
    return Array.from({ length: sampleCount }, (_, index) => {
      const t = index / fs;
      const deterministicNoise = 0.045 * Math.sin(2 * Math.PI * 31 * t + 0.7) + 0.025 * Math.sin(2 * Math.PI * 43 * t + 1.9);
      if (mode === 'bursts') return taperedBurst(t, 0.35, 1.15, 10) + 0.85 * taperedBurst(t, 1.65, 2.5, 26) + deterministicNoise;
      if (mode === 'chirp') {
        const startFrequency = 5;
        const rate = 25 / duration;
        return Math.sin(2 * Math.PI * (startFrequency * t + 0.5 * rate * t * t)) + deterministicNoise;
      }
      return Math.sin(2 * Math.PI * 10 * t) + deterministicNoise;
    });
  }

  function dftPower(signal) {
    const maxBin = Math.floor(40 * sampleCount / fs);
    return Array.from({ length: maxBin + 1 }, (_, bin) => {
      let real = 0;
      let imaginary = 0;
      for (let n = 0; n < sampleCount; n++) {
        const angle = 2 * Math.PI * bin * n / sampleCount;
        real += signal[n] * Math.cos(angle);
        imaginary -= signal[n] * Math.sin(angle);
      }
      return { frequency: bin * fs / sampleCount, power: (real * real + imaginary * imaginary) / (sampleCount * sampleCount) };
    });
  }

  function morletPower(signal, cycles) {
    return waveletFrequencies.map(frequency => {
      const sigmaSeconds = cycles / (2 * Math.PI * frequency);
      const halfWidth = Math.min(Math.ceil(3 * sigmaSeconds * fs), sampleCount - 1);
      return signal.map((_, center) => {
        let real = 0;
        let imaginary = 0;
        let weightSum = 0;
        const start = Math.max(0, center - halfWidth);
        const end = Math.min(sampleCount - 1, center + halfWidth);
        for (let index = start; index <= end; index++) {
          const tau = (index - center) / fs;
          const gaussian = Math.exp(-(tau * tau) / (2 * sigmaSeconds * sigmaSeconds));
          const angle = 2 * Math.PI * frequency * tau;
          real += signal[index] * gaussian * Math.cos(angle);
          imaginary -= signal[index] * gaussian * Math.sin(angle);
          weightSum += gaussian;
        }
        return (real * real + imaginary * imaginary) / Math.max(weightSum * weightSum, Number.EPSILON);
      });
    });
  }

  function plotFrame(canvas, xLabel, yLabel) {
    const ctx = canvas.getContext('2d');
    const styles = getComputedStyle(document.documentElement);
    const colors = {
      background: styles.getPropertyValue('--theme').trim() || '#fffdf7',
      grid: styles.getPropertyValue('--tertiary').trim() || '#d6d0c2',
      text: styles.getPropertyValue('--secondary').trim() || '#5d6670',
      accent: styles.getPropertyValue('--accent').trim() || '#17395f'
    };
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = '12px sans-serif';
    ctx.fillStyle = colors.text;
    ctx.fillText(xLabel, canvas.width - 42, canvas.height - 7);
    ctx.save();
    ctx.translate(12, 55);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();
    return { ctx, colors, left: 42, right: canvas.width - 12, top: 12, bottom: canvas.height - 28 };
  }

  function drawTime(canvas, signal) {
    const frame = plotFrame(canvas, '秒', '振幅');
    const { ctx, colors, left, right, top, bottom } = frame;
    ctx.strokeStyle = colors.grid;
    ctx.beginPath(); ctx.moveTo(left, (top + bottom) / 2); ctx.lineTo(right, (top + bottom) / 2); ctx.stroke();
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    signal.forEach((value, index) => {
      const x = left + index / (sampleCount - 1) * (right - left);
      const y = (top + bottom) / 2 - value * (bottom - top) * 0.36;
      if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.fillStyle = colors.text;
    [0, 1, 2, 3].forEach(second => ctx.fillText(String(second), left + second / duration * (right - left) - 3, bottom + 16));
  }

  function drawFft(canvas, spectrum) {
    const frame = plotFrame(canvas, 'Hz', '相對功率');
    const { ctx, colors, left, right, top, bottom } = frame;
    const maximum = Math.max(...spectrum.map(point => point.power), Number.EPSILON);
    ctx.strokeStyle = colors.grid;
    ctx.beginPath(); ctx.moveTo(left, bottom); ctx.lineTo(right, bottom); ctx.stroke();
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    spectrum.forEach((point, index) => {
      const x = left + point.frequency / 40 * (right - left);
      const y = bottom - point.power / maximum * (bottom - top);
      if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.fillStyle = colors.text;
    [0, 10, 20, 30, 40].forEach(frequency => ctx.fillText(String(frequency), left + frequency / 40 * (right - left) - 6, bottom + 16));
  }

  function heatColor(value) {
    const clipped = Math.max(0, Math.min(1, value));
    const low = [244, 240, 228];
    const middle = [63, 126, 177];
    const high = [10, 38, 70];
    const from = clipped < 0.55 ? low : middle;
    const to = clipped < 0.55 ? middle : high;
    const amount = clipped < 0.55 ? clipped / 0.55 : (clipped - 0.55) / 0.45;
    return `rgb(${from.map((channel, index) => Math.round(channel + (to[index] - channel) * amount)).join(',')})`;
  }

  function drawWavelet(canvas, matrix) {
    const frame = plotFrame(canvas, '秒', 'Hz');
    const { ctx, colors, left, right, top, bottom } = frame;
    const maximum = Math.max(...matrix.flat(), Number.EPSILON);
    const cellWidth = (right - left) / sampleCount;
    const cellHeight = (bottom - top) / waveletFrequencies.length;
    matrix.forEach((row, rowIndex) => row.forEach((power, timeIndex) => {
      const compressed = Math.sqrt(power / maximum);
      ctx.fillStyle = heatColor(compressed);
      const x = left + timeIndex * cellWidth;
      const y = bottom - (rowIndex + 1) * cellHeight;
      ctx.fillRect(x, y, Math.ceil(cellWidth) + 0.25, Math.ceil(cellHeight) + 0.25);
    }));
    ctx.fillStyle = colors.text;
    [0, 1, 2, 3].forEach(second => ctx.fillText(String(second), left + second / duration * (right - left) - 3, bottom + 16));
    [4, 10, 20, 30, 40].forEach(frequency => ctx.fillText(String(frequency), 17, bottom - (frequency - 4) / 36 * (bottom - top) + 4));
  }

  document.querySelectorAll('[data-time-frequency-demo]').forEach(demo => {
    const cycleSlider = demo.querySelector('[data-cycle-slider]');
    const cycleValue = demo.querySelector('[data-cycle-value]');
    const note = demo.querySelector('[data-tf-note]');
    let mode = 'steady';
    let animationFrame = null;
    const notes = {
      steady: 'FFT 會在 10 Hz 顯示集中峰值；小波圖則顯示它持續整段時間。',
      bursts: 'FFT 同時顯示約 10 與 26 Hz，卻不告訴你先後順序；小波圖能把兩段 burst 定位在不同時間。',
      chirp: 'FFT 把 5–30 Hz 展成寬廣頻帶；小波圖則能追蹤頻率隨時間逐漸升高。'
    };

    function render() {
      const cycles = Number(cycleSlider.value);
      const signal = createSignal(mode);
      cycleValue.value = String(cycles);
      drawTime(demo.querySelector('[data-time-plot]'), signal);
      drawFft(demo.querySelector('[data-fft-plot]'), dftPower(signal));
      drawWavelet(demo.querySelector('[data-wavelet-plot]'), morletPower(signal, cycles));
      note.textContent = `${notes[mode]} 目前使用 ${cycles} cycles；數值越大，頻率方向通常更集中、時間方向更模糊。`;
    }

    function scheduleRender() {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => { animationFrame = null; render(); });
    }

    demo.querySelectorAll('[data-signal]').forEach(button => button.addEventListener('click', () => {
      mode = button.dataset.signal;
      demo.querySelectorAll('[data-signal]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      scheduleRender();
    }));
    cycleSlider.addEventListener('input', scheduleRender);
    render();
  });
}

function initFilterDemo() {
  const demo = document.querySelector('#filterDemo');
  if (!demo) return;
  const canvas = demo.querySelector('#filterCanvas');
  const ctx = canvas.getContext('2d');
  const hpSlider = demo.querySelector('#hpSlider');
  const lpSlider = demo.querySelector('#lpSlider');
  const hpValue = demo.querySelector('#hpValue');
  const lpValue = demo.querySelector('#lpValue');
  const width = canvas.width;
  const height = canvas.height;
  const midY = height / 2;
  const fs = 250; // Hz
  const n = 500; // 2 seconds of synthetic signal
  const dt = 1 / fs;

  const raw = [];
  for (let i = 0; i < n; i++) {
    const t = i * dt;
    const drift = 35 * Math.sin(2 * Math.PI * 0.2 * t);
    const alphaWave = 12 * Math.sin(2 * Math.PI * 10 * t);
    const lineNoise = 6 * Math.sin(2 * Math.PI * 58 * t);
    const jitter = (Math.random() - 0.5) * 2;
    raw.push(drift + alphaWave + lineNoise + jitter);
  }

  function highPass(x, cutoffHz) {
    if (cutoffHz <= 0) return x.slice();
    const rc = 1 / (2 * Math.PI * cutoffHz);
    const alpha = rc / (rc + dt);
    const y = [x[0]];
    for (let i = 1; i < x.length; i++) {
      y.push(alpha * (y[i - 1] + x[i] - x[i - 1]));
    }
    return y;
  }

  function lowPass(x, cutoffHz) {
    if (cutoffHz >= fs / 2) return x.slice();
    const rc = 1 / (2 * Math.PI * cutoffHz);
    const alpha = dt / (rc + dt);
    const y = [x[0]];
    for (let i = 1; i < x.length; i++) {
      y.push(y[i - 1] + alpha * (x[i] - y[i - 1]));
    }
    return y;
  }

  function drawSeries(series, color, lineWidth, scale) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    series.forEach((v, i) => {
      const x = (i / (series.length - 1)) * width;
      const y = midY - v * scale;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  function render() {
    const hp = Number(hpSlider.value) / 10; // slider steps of 1 => 0.1 Hz resolution
    const lp = Number(lpSlider.value);
    hpValue.textContent = `${hp.toFixed(1)} Hz`;
    lpValue.textContent = `${lp} Hz`;
    const filtered = lowPass(highPass(raw, hp), lp);
    const scale = height / 140;
    ctx.clearRect(0, 0, width, height);
    const styles = getComputedStyle(document.documentElement);
    ctx.strokeStyle = styles.getPropertyValue('--tertiary').trim() || '#d6d6d6';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(width, midY);
    ctx.stroke();
    drawSeries(raw, '#9b9c9d', 1, scale);
    drawSeries(filtered, styles.getPropertyValue('--accent').trim() || '#0d7377', 2, scale);
  }

  hpSlider.addEventListener('input', render);
  lpSlider.addEventListener('input', render);
  render();
}

function mountControllabilityExplorer(root, language) {
  const copy = language === 'zh' ? {
    title: '試試看：這顆按鈕有用嗎？',
    instructions: '想像你想讓燈熄掉。拖動兩個滑桿，設定各做 10 次時，分別有幾次熄燈。每個實心方格代表 1 次熄燈。',
    labels: ['有按按鈕', '沒有按按鈕'],
    count: n => `${n}／10 次熄燈`,
    difference: n => `熄燈機率差 ΔP：${n} 個百分點`,
    interpretations: ['這組設定下，不按反而比較容易熄燈。', '這組設定下，按與不按的熄燈機率相同。', '這組設定下，按了比較容易熄燈。'],
    note: '這是假設情境，不是實驗數據，也不能單靠機率差證明因果。'
  } : {
    title: 'Try it: Does the button help?',
    instructions: 'Imagine you want to turn off a light. Use the sliders to set how often it goes out in 10 tries with and without pressing. Each filled box means the light went out once.',
    labels: ['Press the button', 'Do not press the button'],
    count: n => `${n} out of 10 times the light goes out`,
    difference: n => `Difference in lights-out probability (ΔP): ${n} percentage points`,
    interpretations: ['In this example, the light is more likely to go out without pressing.', 'In this example, the light is equally likely to go out with or without pressing.', 'In this example, the light is more likely to go out when you press.'],
    note: 'These are hypothetical values, not study data. A probability difference alone does not establish causation.'
  };
  root.innerHTML = `<figure class="lh-explorer">
    <figcaption class="lh-title">${copy.title}</figcaption>
    <div class="lh-explorer-body">
      <p>${copy.instructions}</p>
      <div class="lh-explorer-controls">${copy.labels.map((label, index) => `
        <div class="lh-scenario">
          <label><strong>${label}</strong><input type="range" min="0" max="10" step="1" value="${index ? 2 : 8}"></label>
          <div class="lh-count"></div>
          <div class="lh-cells" aria-hidden="true">${'<span></span>'.repeat(10)}</div>
        </div>`).join('')}</div>
      <div class="lh-explorer-result" role="status"><strong></strong><p></p></div>
      <p class="lh-explorer-note">${copy.note}</p>
    </div></figure>`;

  const scenarios = Array.from(root.querySelectorAll('.lh-scenario'), scenario => ({
    slider: scenario.querySelector('input'),
    count: scenario.querySelector('.lh-count'),
    cells: scenario.querySelectorAll('.lh-cells span')
  }));
  const differenceLabel = root.querySelector('.lh-explorer-result strong');
  const interpretation = root.querySelector('.lh-explorer-result p');
  function update() {
    const [pressed, notPressed] = scenarios.map(({ slider, count, cells }) => {
      const n = slider.valueAsNumber;
      const label = copy.count(n);
      count.textContent = label;
      slider.setAttribute('aria-valuetext', label);
      cells.forEach((cell, index) => cell.classList.toggle('is-filled', index < n));
      return n;
    });
    const difference = (pressed - notPressed) * 10;
    const sign = difference > 0 ? '+' : difference < 0 ? '−' : '';
    differenceLabel.textContent = copy.difference(`${sign}${Math.abs(difference)}`);
    interpretation.textContent = copy.interpretations[Math.sign(difference) + 1];
  }
  scenarios.forEach(({ slider }) => slider.addEventListener('input', update));
  update();
}

async function renderPost(id) {
  const posts = await getPosts();
  const meta = posts.find(post => post.id === id);
  // Articles that carry `bodyEn` have a full English text in posts/<id>.en.md; the others keep the Chinese text and say so.
  const hasEnglishBody = lang === 'en' && Boolean(meta && meta.bodyEn);
  const response = await fetchSiteFile(`posts/${id}${hasEnglishBody ? '.en' : ''}.md`);
  const versions = parseArticleVersions(await response.text());
  const selectedVersion = localStorage.getItem('tingting-article-version') === 'professional' ? 'professional' : 'simple';
  const c = t();
  const topicFooter = window.SiteTopics?.footer(id, lang, target => postTitle(posts.find(post => post.id === target) || { title: target }), target => `#/post/${target}`) || '';
  app.innerHTML = `<article class="article-shell"><a class="back-link" href="#/blog">${c.back}</a><header class="article-header"><div class="post-meta">${meta ? `${topicLabel(meta)} · <time datetime="${meta.date}">${formatPostDate(meta.date)}</time>` : ''}</div><h1>${meta ? postTitle(meta) : ''}</h1>${meta && postDescription(meta) ? `<p>${postDescription(meta)}</p>` : ''}${meta ? tagList(meta) : ''}${meta ? `<p class="share-row"><button type="button" class="share-link" data-share-link="${meta.id}">${c.shareLink}</button></p>` : ''}${lang === 'en' && !hasEnglishBody ? '<p class="article-language-note">The full text of this article is currently written in Chinese. The title and summary above are provided in English.</p>' : ''}</header>
    <div class="version-bar"><div class="version-toggle" role="group" aria-label="${lang === 'zh' ? '文章版本切換' : 'Article version'}"><button type="button" data-version="simple" aria-pressed="${selectedVersion === 'simple'}">${c.simpleVersion}</button><button type="button" data-version="professional" aria-pressed="${selectedVersion === 'professional'}">${c.professionalVersion}</button></div><p>${c.versionHint}</p></div>
    <div class="article-version markdown-body" data-version-content="simple" ${selectedVersion !== 'simple' ? 'hidden' : ''}>${safeMarkdownParse(versions.simple)}</div>
    <div class="article-version markdown-body" data-version-content="professional" ${selectedVersion !== 'professional' ? 'hidden' : ''}>${safeMarkdownParse(versions.professional)}</div>${topicFooter}</article>`;
  if (id === 'learned-helplessness') {
    app.querySelectorAll('[data-lh-explorer]').forEach(root => mountControllabilityExplorer(root, lang));
  }
  // Share the pre-rendered article page (p/<id>/), which has its own title and preview card; the #/post route has neither.
  document.querySelectorAll('[data-share-link]').forEach(button => button.addEventListener('click', async () => {
    const url = new URL(`p/${button.dataset.shareLink}/`, new URL('./', location.href.replace(/\/p\/[^/]+\/.*$/, '/'))).href;
    try {
      await navigator.clipboard.writeText(url);
      button.textContent = c.shareCopied;
    } catch (error) {
      button.textContent = c.shareFailed;
      button.insertAdjacentHTML('afterend', `<input class="share-url" readonly value="${url}" aria-label="${c.shareLink}">`);
      const field = button.parentElement.querySelector('.share-url');
      if (field) { field.focus(); field.select(); }
    }
    setTimeout(() => { button.textContent = c.shareLink; }, 2200);
  }));
  document.querySelectorAll('.version-toggle button').forEach(button => button.addEventListener('click', () => {
    const version = button.dataset.version;
    localStorage.setItem('tingting-article-version', version);
    document.querySelectorAll('.version-toggle button').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.version === version)));
    document.querySelectorAll('[data-version-content]').forEach(content => { content.hidden = content.dataset.versionContent !== version; });
  }));
  document.querySelectorAll('.markdown-body img').forEach(image => {
    image.loading = 'lazy';
    image.decoding = 'async';
  });
  if (typeof window.hljs !== 'undefined' && typeof window.hljs.highlightElement === 'function') {
    document.querySelectorAll('pre code').forEach(block => {
      try { window.hljs.highlightElement(block); } catch (e) {}
    });
  }
  renderMermaidNodes('.markdown-body .mermaid');
  initCorsiDemo();
  initConflictDemo();
  initCardSortDemo();
  initReactionDemo();
  initBbiDemo();
  initPoincareDemos();
  initCfcDemo();
  initTimeFrequencyDemos();
  initFilterDemo();
}

async function renderDisclaimer() {
  const c = t();
  const response = await fetchSiteFile(`pages/disclaimer.${lang}.md`);
  const source = await response.text();
  app.innerHTML = `<article class="page-shell disclaimer-page"><header class="post-header"><div class="section-kicker">Website policy</div><h1>${c.disclaimerTitle}</h1><p>${c.disclaimerLead}</p><small>${c.disclaimerUpdated}</small></header><div class="markdown-body disclaimer-content">${safeMarkdownParse(source)}</div></article>`;
}

async function router() {
  if (!app) return;
  window.InteractiveLab?.cleanup();
  window.EmotionGoNoGoUI?.cleanup();
  window.LabGamesUI?.cleanup();
  window.HhsaIntuitionUI?.cleanup();
  destroyProfileFaces();
  closeMenu();
  updateChrome();
  app.innerHTML = `<div class="loading" role="status" aria-live="polite">${lang === 'zh' ? '載入中' : 'Loading'}<span>…</span></div>`;
  const path = location.hash.slice(1) || '/';
  try {
    if (path === '/') await renderHome();
    else if (path === '/about' || path.startsWith('/about/')) await renderAbout(path.split('/')[2] || '');
    else if (path === '/research') renderResearch();
    else if (path === '/learning') renderLearningMap();
    else if (path === '/learning/statistics') renderStatisticsLearningMap();
    else if (path === '/lab') window.InteractiveLab.renderLab(app, lang);
    else if (path === '/lab/posner') window.InteractiveLab.renderPosner(app, lang);
    else if (path === '/lab/emotion-gonogo') window.EmotionGoNoGoUI.renderEmotionGoNoGo(app, lang);
    else if (path === '/lab/face-judgment') window.LabGamesUI.renderFaceJudgment(app, lang);
    else if (path === '/lab/hhsa') window.HhsaIntuitionUI.renderHhsaIntuition(app, lang);
    else if (path === '/lab/fft-wavelet') window.TfCompareUI.renderTfCompare(app, lang);
    else if (path === '/lab/hhsa-steps') await window.HhsaStepsUI.renderHhsaSteps(app, lang);
    else if (path === '/lab/hrv') window.HrvLabUI.renderHrvLab(app, lang);
    else if (path === '/interests') renderInterests();
    else if (path === '/publications') await renderPublications();
    else if (path === '/blog' || path.startsWith('/blog/')) await renderBlog(path.split('/')[2] || 'all');
    else if (path.startsWith('/post/')) await renderPost(path.split('/')[2]);
    else if (path === '/disclaimer') await renderDisclaimer();
    else app.innerHTML = `<div class="error-state"><h1>${t()?.notFound || 'Page Not Found'}</h1></div>`;
  } catch (error) {
    console.error('Router error:', error);
    const title = lang === 'zh' ? '網站內容暫時無法載入' : 'The site content could not be loaded';
    const message = lang === 'zh' ? '請檢查網路連線後再試一次；若網站剛更新，也可以重新載入取得最新版本。' : 'Check your connection and try again. If the site was just updated, reload to get the latest version.';
    const retry = lang === 'zh' ? '重新載入' : 'Reload';
    app.innerHTML = `<div class="error-state"><h1>${title}</h1><p>${message}</p><button id="route-retry" type="button">${retry}</button></div>`;
    document.querySelector('#route-retry')?.addEventListener('click', router);
  }
  window.scrollTo(0, 0);
  if (app.focus) app.focus({ preventScroll: true });
  mountProfileFaces();
  if (window.EcgProgress) window.EcgProgress.sync(path);
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('tingting-language', lang);
    router();
  });
}
if (menuToggle && navPanel) {
  menuToggle.addEventListener('click', () => {
    const open = navPanel.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-open', open);
    updateMenuLabel();
    if (open) requestAnimationFrame(() => navPanel.querySelector('a')?.focus());
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navPanel.classList.contains('is-open')) closeMenu(true);
  });
  document.addEventListener('pointerdown', event => {
    if (navPanel.classList.contains('is-open') && !event.target.closest('.site-header')) closeMenu();
  });
  navPanel.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
}
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    if (dark) delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = 'dark';
    localStorage.setItem('tingting-theme', dark ? 'light' : 'dark');
    updateThemeChrome();
  });
}
if (topLink) {
  topLink.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => topLink.classList.toggle('is-visible', window.scrollY > 700), { passive: true });
}
window.addEventListener('hashchange', router);
window.addEventListener('markdownready', () => {
  const path = location.hash.slice(1) || '/';
  if (path === '/publications' || path.startsWith('/post/')) router();
});
window.addEventListener('mermaidready', () => renderMermaidNodes());
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

updateChrome();
router();
