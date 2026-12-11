(function exposeEmotionalConflictUI(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EmotionalConflictUI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createEmotionalConflictUIApi() {
  let timers = [];
  let teardown = null;

  const copy = {
    zh: {
      back: '← 返回互動實驗室', eyebrow: 'Emotional conflict · 04', title: '臉孔在生氣，文字卻寫「快樂」：你會被干擾嗎？',
      lead: '這是情緒衝突作業（Emotional Conflict Task, ECT）的科普短版。你要判斷臉孔的表情，忽略疊在臉上的情緒文字；當兩者不一致時，大腦需要處理互相競爭的資訊。',
      guideTitle: '作業怎麼進行', guideLead: '真正要回答的是「臉孔表情」，不是文字。',
      steps: [['1', '看中央十字', '每題先盯著「＋」，臉孔出現後立刻判斷。'], ['2', '只判斷臉孔', '臉是快樂還是生氣？請忽略臉上的「快樂／生氣」文字。'], ['3', '又快又準', '電腦用 ← → 鍵；手機或平板點下方按鈕。左右對應會在開始前顯示。'], ['4', '比較衝突代價', '最後同時比較一致與不一致條件的反應時間和正確率。']],
      examplesTitle: '先看兩種情境', examplesLead: '文字可能與臉孔一致，也可能故意唱反調。',
      congruent: '一致', incongruent: '不一致', congruentDesc: '快樂臉上寫「快樂」', incongruentDesc: '快樂臉上寫「生氣」',
      predict: '先預測', question: '與一致條件相比，不一致條件通常會怎麼影響你的表現？',
      choices: [['conflict', '反應較慢，且可能更容易答錯'], ['same', '兩種條件差不多'], ['reverse', '不一致條件反而更快']],
      evidence: 'Etkin 等人（2006）以臉孔—文字版本研究情緒衝突：判斷臉孔表情、忽略一致或不一致的情緒文字。本頁改用 AI 虛構臉孔與「快樂／生氣」，保留作業邏輯，但不是原研究的重現。',
      privacy: '反應只在你的瀏覽器中計算，不會上傳、儲存或加入研究資料庫。這是科普示範，不是研究作業、能力測驗或醫療評估。',
      caveat: '本站臉孔為 AI 生成的虛構人物，未經辨識率、效價或喚醒度驗證；瀏覽器與裝置延遲也未校正。',
      start: '開始', keysTitle: '先記住這次的按鍵', keysLead: '請依「臉孔表情」作答，永遠忽略疊在臉上的文字。',
      happy: '快樂', angry: '生氣', keyLeft: '按 ←', keyRight: '按 →', beginPractice: '開始練習（8 題）',
      practice: '練習', formal: '正式測驗', progress: '進度', reminder: '判斷臉孔表情，忽略文字。請盡量又快又準。', hint: '電腦：← → 鍵　手機／平板：點下方按鈕',
      correct: '正確', incorrect: '答錯了：請看臉孔，不要照文字回答', timeout: '太慢了，請在臉孔出現後立即判斷',
      practiceDone: '練習完成', formalIntro: '接下來是 32 題正式測驗，約 2 分鐘。正式測驗不會逐題提示對錯；請持續判斷臉孔、忽略文字。', formalStart: '開始正式測驗',
      resultTitle: '你的情緒衝突結果', resultLead: '以下是這一次、這台裝置上的表現；單次短版結果不是固定能力，也不能視為原研究的重現。',
      conflictEffect: '衝突效應', conflictFormula: '不一致 RT − 一致 RT', condition: '條件', rt: '正確試次中位 RT', accuracy: '正確率', usable: '納入 RT 的題數',
      predictionLabels: { conflict: '不一致較慢／較易錯', same: '兩者差不多', reverse: '不一致較快', unsure: '未選擇' }, yourPrediction: '你的預測', excluded: '排除的極端 RT', timeouts: '超時題數',
      positive: '這次不一致條件較慢，呈現典型方向的情緒衝突效應。這只描述本次資料，不代表穩定能力。',
      other: '這次沒有出現典型的正向衝突效應。短版題數、錯誤率、裝置延遲與自然波動都可能影響結果。',
      sequenceTitle: '前一題也會影響現在嗎？', sequenceLead: '研究常把目前的不一致題分成：前一題一致（cI）與前一題不一致（iI）。若 cI 比 iI 慢，可能反映前一題衝突後的調整；但本站每格題數很少，只能探索性查看。',
      cI: '一致後的不一致（cI）', iI: '不一致後的不一致（iI）', adaptation: '探索性調整差值：cI − iI',
      limitsTitle: '如何負責任地解讀', limits: ['反應時間只使用答對且介於 150–1800 ms 的試次；正確率必須一起看，避免把「亂按得快」誤當成表現較好。', '正式測驗每個「臉孔 × 一致性」組合只有 8 題，尤其 cI／iI 的序列差值很不穩定。', 'AI 臉孔與中文詞未經正式驗證，瀏覽器計時也不是實驗室等級，因此不能跨裝置或跨人比較。', '原研究使用快樂與恐懼臉孔並搭配 fMRI；本頁改用快樂與生氣臉孔，只適合說明設計概念。'],
      scienceTitle: '這個作業在研究什麼？', science: 'ECT 把「要處理的臉孔」與「要忽略的文字」放在同一刺激裡。不一致時，兩種情緒訊息競爭；Etkin 等人以此區分情緒衝突的產生、監測與後續調整，並觀察相關腦區活動。網站只能呈現行為層級的 RT 與正確率，不能由單次結果推論你的杏仁核或前扣帶皮質活動。',
      source: 'Etkin 等人（2006）原始研究', retry: '再做一次'
    },
    en: {
      back: '← Back to the interactive lab', eyebrow: 'Emotional conflict · 04', title: 'The face looks angry, but the word says “HAPPY”: will it interfere?',
      lead: 'This is a short science-communication version of the Emotional Conflict Task (ECT). Judge the facial expression while ignoring the emotion word over the face. When they disagree, the two sources of information compete.',
      guideTitle: 'How the task works', guideLead: 'Respond to the facial expression, not the word.',
      steps: [['1', 'Fixate', 'Look at “+” before each face, then judge as soon as it appears.'], ['2', 'Judge only the face', 'Is the face happy or angry? Ignore the word HAPPY or ANGRY over it.'], ['3', 'Fast and accurate', 'Use ← → on a computer or tap the buttons on a phone or tablet. Your mapping is shown before you start.'], ['4', 'Compare conflict costs', 'The result compares both reaction time and accuracy for congruent and incongruent trials.']],
      examplesTitle: 'See the two situations first', examplesLead: 'The word may agree with the face or deliberately contradict it.',
      congruent: 'Congruent', incongruent: 'Incongruent', congruentDesc: 'A happy face with the word HAPPY', incongruentDesc: 'A happy face with the word ANGRY',
      predict: 'Predict first', question: 'Compared with congruent trials, what will incongruent trials usually do?',
      choices: [['conflict', 'Slow responses and perhaps increase errors'], ['same', 'Make little difference'], ['reverse', 'Make responses faster']],
      evidence: 'Etkin et al. (2006) used a face–word task to study emotional conflict: identify the facial expression while ignoring congruent or incongruent emotion words. This page uses fictional AI faces and HAPPY/ANGRY, preserving the logic but not replicating the original study.',
      privacy: 'Responses are calculated only in your browser and are not uploaded, stored, or added to a research database. This is a science-communication demonstration, not a research task, ability test, or medical assessment.',
      caveat: 'The faces are fictional AI-generated images that have not been validated for recognition, valence, or arousal. Browser and device timing are not calibrated.',
      start: 'Start', keysTitle: 'Remember your keys', keysLead: 'Respond to the facial expression and always ignore the word over the face.',
      happy: 'Happy', angry: 'Angry', keyLeft: 'Press ←', keyRight: 'Press →', beginPractice: 'Start practice (8 trials)',
      practice: 'Practice', formal: 'Test', progress: 'Progress', reminder: 'Judge the facial expression and ignore the word. Be fast and accurate.', hint: 'Computer: ← → keys · Phone/tablet: tap the buttons below',
      correct: 'Correct', incorrect: 'Incorrect: look at the face, not the word', timeout: 'Too slow—respond as soon as the face appears',
      practiceDone: 'Practice complete', formalIntro: 'The test has 32 trials and takes about two minutes. There is no trial-by-trial feedback; keep judging the face and ignoring the word.', formalStart: 'Start the test',
      resultTitle: 'Your emotional-conflict result', resultLead: 'This describes one short session on one device. It is not a fixed ability and is not a replication of the original study.',
      conflictEffect: 'Conflict effect', conflictFormula: 'Incongruent RT − congruent RT', condition: 'Condition', rt: 'Median correct RT', accuracy: 'Accuracy', usable: 'Trials in RT',
      predictionLabels: { conflict: 'Incongruent slower / less accurate', same: 'About the same', reverse: 'Incongruent faster', unsure: 'No prediction selected' }, yourPrediction: 'Your prediction', excluded: 'Extreme RTs excluded', timeouts: 'Timed-out trials',
      positive: 'Incongruent trials were slower this time, the typical direction of an emotional-conflict effect. This only describes this session, not a stable ability.',
      other: 'A typical positive conflict effect did not appear this time. Trial count, errors, device latency, and ordinary variation can all affect a short session.',
      sequenceTitle: 'Can the previous trial change the current one?', sequenceLead: 'Research often separates current incongruent trials into those after congruent trials (cI) and those after incongruent trials (iI). Slower cI than iI may reflect adjustment after previous conflict, but this demo has very few trials per cell and the comparison is exploratory.',
      cI: 'Incongruent after congruent (cI)', iI: 'Incongruent after incongruent (iI)', adaptation: 'Exploratory adjustment: cI − iI',
      limitsTitle: 'How to interpret responsibly', limits: ['Reaction-time summaries use correct trials from 150–1800 ms. Accuracy must be considered too, so fast guessing is not mistaken for better performance.', 'The test has only eight trials per face × congruency cell; cI/iI sequence estimates are especially unstable.', 'The AI faces and words are not validated research stimuli, and browser timing is not laboratory grade. Do not compare people or devices.', 'The original study used happy and fearful faces with fMRI. This page uses happy and angry faces and is only a design demonstration.'],
      scienceTitle: 'What does this task study?', science: 'ECT places a task-relevant face and a task-irrelevant word in the same stimulus. On incongruent trials, the emotion signals compete. Etkin et al. used this design to distinguish emotional-conflict generation, monitoring, and subsequent adjustment and to study related brain activity. A web task can report only behavioral reaction time and accuracy; it cannot infer your amygdala or cingulate activity.',
      source: 'Original study: Etkin et al. (2006)', retry: 'Try again'
    }
  };

  function faceSrc(identity, expression) { return `assets/emotion-faces/identity-${identity}-${expression}.webp`; }
  function faceWordMarkup(trial, c, className = '') {
    return `<div class="ect-face-word ${className}" role="img" aria-label="${c[trial.face]} face, word ${c[trial.word]}"><img src="${faceSrc(trial.identity, trial.face)}" alt="" width="512" height="512" decoding="async" draggable="false"><strong>${c[trial.word]}</strong></div>`;
  }
  function pct(value) { return value === null ? '—' : `${Math.round(value * 100)}%`; }
  function ms(value) { return value === null ? '—' : `${Math.round(value)} ms`; }

  function buildIntroMarkup(lang = 'zh') {
    const c = copy[lang] || copy.zh;
    const happy = { face: 'happy', identity: 'a', word: 'happy' };
    const conflict = { face: 'happy', identity: 'b', word: 'angry' };
    return `<div class="page-shell experiment-page ect-page"><a class="back-link" href="#/lab">${c.back}</a><header class="experiment-header"><p class="eyebrow">${c.eyebrow}</p><h1>${c.title}</h1><p>${c.lead}</p></header>
      <section class="posner-guide" aria-labelledby="ect-guide-title"><p class="section-kicker">01 · ${c.guideTitle}</p><h2 id="ect-guide-title">${c.guideLead}</h2><ol>${c.steps.map(step => `<li><span>${step[0]}</span><div><strong>${step[1]}</strong><p>${step[2]}</p></div></li>`).join('')}</ol></section>
      <section class="ect-examples" aria-labelledby="ect-examples-title"><p class="section-kicker">02 · ${c.examplesTitle}</p><h2 id="ect-examples-title">${c.examplesLead}</h2><div><article>${faceWordMarkup(happy, c)}<h3>${c.congruent}</h3><p>${c.congruentDesc}</p></article><article>${faceWordMarkup(conflict, c)}<h3>${c.incongruent}</h3><p>${c.incongruentDesc}</p></article></div></section>
      <section class="experiment-prediction" aria-labelledby="ect-prediction-title"><p class="section-kicker">03 · ${c.predict}</p><h2 id="ect-prediction-title">${c.question}</h2><div class="prediction-options">${c.choices.map(choice => `<label><input type="radio" name="ect-prediction" value="${choice[0]}"><span>${choice[1]}</span></label>`).join('')}</div></section>
      <aside class="experiment-evidence"><strong>${lang === 'zh' ? '研究依據' : 'Evidence base'}</strong><p>${c.evidence}</p></aside>
      <aside class="experiment-privacy"><strong>${lang === 'zh' ? '資料與限制' : 'Data and limits'}</strong><p>${c.privacy}</p><p>${c.caveat}</p></aside>
      <button class="experiment-primary" type="button" data-ect-start>${c.start}</button></div>`;
  }

  function buildKeyIntroMarkup(lang, mapping) {
    const c = copy[lang] || copy.zh;
    const Core = apiCore();
    const left = Core.keyFor('happy', mapping) === 'left' ? 'happy' : 'angry';
    const right = left === 'happy' ? 'angry' : 'happy';
    return `<div class="page-shell experiment-page"><a class="back-link" href="#/lab">${c.back}</a><section class="experiment-transition ect-key-intro"><p class="eyebrow">${c.practice}</p><h1>${c.keysTitle}</h1><p>${c.keysLead}</p><div class="ect-key-pair"><article>${faceWordMarkup({ face: left, word: left, identity: 'c' }, c)}<strong>${c[left]}</strong><span>${c.keyLeft}</span></article><article>${faceWordMarkup({ face: right, word: right, identity: 'd' }, c)}<strong>${c[right]}</strong><span>${c.keyRight}</span></article></div><button class="experiment-primary" type="button" data-ect-begin>${c.beginPractice}</button></section></div>`;
  }

  function buildTaskMarkup(lang, phase, count, mapping) {
    const c = copy[lang] || copy.zh;
    const Core = apiCore();
    const left = Core.keyFor('happy', mapping) === 'left' ? 'happy' : 'angry';
    const right = left === 'happy' ? 'angry' : 'happy';
    return `<div class="page-shell experiment-page experiment-running"><a class="back-link" href="#/lab">${c.back}</a><header class="task-status"><div><p class="eyebrow">${phase === 'practice' ? c.practice : c.formal}</p><h1>${c.title}</h1></div><p><span>${c.progress}</span><strong data-ect-progress>0 / ${count}</strong></p></header><p class="task-fixation-reminder">${c.reminder}</p><div class="ect-stage" data-ect-stage aria-live="polite"><span class="posner-fixation" aria-hidden="true">+</span></div><div class="ect-controls"><button type="button" data-ect-response="left" disabled>← ${c[left]}</button><button type="button" data-ect-response="right" disabled>${c[right]} →</button></div><p class="task-hint">${c.hint}</p></div>`;
  }

  function buildResultsMarkup(lang = 'zh', summary, prediction = 'unsure') {
    const c = copy[lang] || copy.zh;
    const effectText = summary.conflictEffect !== null && summary.conflictEffect > 0 ? c.positive : c.other;
    const rows = ['congruent', 'incongruent'].map(condition => {
      const row = summary.byCondition[condition];
      return `<tr><th scope="row">${c[condition]}</th><td>${ms(row.medianRt)}</td><td>${pct(row.accuracy)}</td><td>${row.usableCount} / ${row.count}</td></tr>`;
    }).join('');
    return `<div class="page-shell experiment-page"><a class="back-link" href="#/lab">${c.back}</a><header class="result-header"><p class="eyebrow">Result</p><h1>${c.resultTitle}</h1><p>${c.resultLead}</p></header>
      <section class="result-summary" aria-labelledby="ect-effect-title"><div><span>${c.conflictEffect}</span><strong id="ect-effect-title">${ms(summary.conflictEffect)}</strong><small>${c.conflictFormula}</small></div><p>${effectText}</p></section>
      <div class="result-table-wrap"><table><thead><tr><th>${c.condition}</th><th>${c.rt}</th><th>${c.accuracy}</th><th>${c.usable}</th></tr></thead><tbody>${rows}</tbody></table></div>
      <dl class="result-notes"><div><dt>${c.yourPrediction}</dt><dd>${c.predictionLabels[prediction] || c.predictionLabels.unsure}</dd></div><div><dt>${c.excluded}</dt><dd>${summary.excludedRtCount} / ${summary.totalCount}</dd></div><div><dt>${c.timeouts}</dt><dd>${summary.timeouts}</dd></div><div><dt>${lang === 'zh' ? '一致－不一致正確率差' : 'Congruent − incongruent accuracy'}</dt><dd>${summary.accuracyCost === null ? '—' : `${Math.round(summary.accuracyCost * 100)} pp`}</dd></div></dl>
      <section class="ect-sequence" aria-labelledby="ect-sequence-title"><h2 id="ect-sequence-title">${c.sequenceTitle}</h2><p>${c.sequenceLead}</p><div><article><span>${c.cI}</span><strong>${ms(summary.sequence.cI.medianRt)}</strong><small>n = ${summary.sequence.cI.usableCount}</small></article><article><span>${c.iI}</span><strong>${ms(summary.sequence.iI.medianRt)}</strong><small>n = ${summary.sequence.iI.usableCount}</small></article><article><span>${c.adaptation}</span><strong>${ms(summary.adaptation)}</strong><small>${lang === 'zh' ? '僅供探索' : 'Exploratory only'}</small></article></div></section>
      <section class="result-limits"><h2>${c.limitsTitle}</h2><ul>${c.limits.map(item => `<li>${item}</li>`).join('')}</ul></section>
      <section class="result-science" aria-labelledby="ect-science-title"><p class="section-kicker">Science note</p><h2 id="ect-science-title">${c.scienceTitle}</h2><p>${c.science}</p><div class="result-sources"><a href="https://pubmed.ncbi.nlm.nih.gov/16982430/" target="_blank" rel="noopener noreferrer">${c.source} ↗</a><a href="https://doi.org/10.1016/j.neuron.2006.07.029" target="_blank" rel="noopener noreferrer">DOI ↗</a></div></section>
      <button class="experiment-primary" type="button" data-ect-retry>${c.retry}</button></div>`;
  }

  function apiCore() {
    return (typeof window !== 'undefined' && window.EmotionalConflictTask) || (typeof require === 'function' ? require('./emotional-conflict-task.js') : null);
  }
  function clearTimers() { timers.forEach(timer => clearTimeout(timer)); timers = []; }
  function later(callback, delay) { timers.push(setTimeout(callback, delay)); }
  function cleanup() { clearTimers(); if (teardown) teardown(); teardown = null; }

  function renderEmotionalConflict(container, lang = 'zh') {
    cleanup();
    const c = copy[lang] || copy.zh;
    const Core = apiCore();
    container.innerHTML = buildIntroMarkup(lang);
    let prediction = 'unsure';
    let mapping = 'A';
    let phase = 'practice';
    let trials = [];
    let results = [];
    let index = 0;
    let active = null;
    let onset = 0;

    function setDisabled(disabled) { container.querySelectorAll('[data-ect-response]').forEach(button => { button.disabled = disabled; }); }
    function finishTrial(key) {
      if (!active) return;
      clearTimers();
      const trial = active;
      active = null;
      setDisabled(true);
      const timedOut = key === null;
      const rt = timedOut ? null : Math.round(performance.now() - onset);
      const correct = !timedOut && key === trial.correctKey;
      if (phase === 'formal') results.push({ ...trial, response: key, rt, correct, timedOut });
      const stage = container.querySelector('[data-ect-stage]');
      if (stage) stage.innerHTML = phase === 'practice'
        ? `<p class="trial-feedback ${correct ? 'is-correct' : 'is-incorrect'}">${timedOut ? c.timeout : correct ? c.correct : c.incorrect}</p>`
        : '<span class="posner-fixation" aria-hidden="true">+</span>';
      later(nextTrial, phase === 'practice' ? 650 : 280);
    }
    function showStimulus(trial) {
      const stage = container.querySelector('[data-ect-stage]');
      if (!stage) return;
      stage.innerHTML = faceWordMarkup(trial, c, 'is-trial');
      active = trial;
      onset = performance.now();
      setDisabled(false);
      later(() => finishTrial(null), 1800);
    }
    function presentTrial(trial) {
      const stage = container.querySelector('[data-ect-stage]');
      if (!stage) return;
      stage.innerHTML = '<span class="posner-fixation" aria-hidden="true">+</span>';
      later(() => showStimulus(trial), 500 + Math.round(Math.random() * 250));
    }
    function nextTrial() {
      if (index >= trials.length) {
        if (phase === 'practice') {
          container.innerHTML = `<div class="page-shell experiment-page"><a class="back-link" href="#/lab">${c.back}</a><section class="experiment-transition"><p class="eyebrow">${c.practiceDone}</p><h1>${c.title}</h1><p>${c.formalIntro}</p><button class="experiment-primary" type="button" data-ect-formal>${c.formalStart}</button></section></div>`;
        } else container.innerHTML = buildResultsMarkup(lang, Core.summarizeTrials(results), prediction);
        return;
      }
      const progress = container.querySelector('[data-ect-progress]');
      if (progress) progress.textContent = `${index + 1} / ${trials.length}`;
      presentTrial(trials[index++]);
    }
    function start(nextPhase) {
      phase = nextPhase;
      index = 0;
      trials = Core.createTrials(nextPhase === 'practice' ? 2 : 8, mapping);
      container.innerHTML = buildTaskMarkup(lang, phase, trials.length, mapping);
      later(nextTrial, 650);
    }
    function onClick(event) {
      if (event.target.closest('[data-ect-start]')) {
        prediction = container.querySelector('input[name="ect-prediction"]:checked')?.value || 'unsure';
        mapping = Math.random() < 0.5 ? 'A' : 'B';
        results = [];
        container.innerHTML = buildKeyIntroMarkup(lang, mapping);
        return;
      }
      if (event.target.closest('[data-ect-begin]')) { start('practice'); return; }
      if (event.target.closest('[data-ect-formal]')) { start('formal'); return; }
      if (event.target.closest('[data-ect-retry]')) { renderEmotionalConflict(container, lang); return; }
      const button = event.target.closest('[data-ect-response]');
      if (button && !button.disabled) finishTrial(button.dataset.ectResponse);
    }
    function onKeydown(event) {
      if (!active || !['ArrowLeft', 'ArrowRight'].includes(event.code)) return;
      event.preventDefault();
      finishTrial(event.code === 'ArrowLeft' ? 'left' : 'right');
    }
    container.addEventListener('click', onClick);
    window.addEventListener('keydown', onKeydown);
    teardown = () => { container.removeEventListener('click', onClick); window.removeEventListener('keydown', onKeydown); active = null; };
  }

  return { copy, faceWordMarkup, buildIntroMarkup, buildKeyIntroMarkup, buildTaskMarkup, buildResultsMarkup, renderEmotionalConflict, cleanup };
});
