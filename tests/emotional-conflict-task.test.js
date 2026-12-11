const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Task = require('../emotional-conflict-task.js');
const UI = require('../emotional-conflict-ui.js');

function seeded(seed = 11) {
  let value = seed;
  return () => (value = (value * 16807) % 2147483647) / 2147483647;
}

test('ECT balances face x congruency cells and identities', () => {
  const trials = Task.createTrials(8, 'A', seeded());
  assert.equal(trials.length, 32);
  for (const face of Task.EXPRESSIONS) {
    for (const condition of Task.CONDITIONS) {
      const cell = trials.filter(trial => trial.face === face && trial.condition === condition);
      assert.equal(cell.length, 8);
      for (const identity of Task.IDENTITIES) assert.equal(cell.filter(trial => trial.identity === identity).length, 2);
    }
  }
});

test('ECT words and counterbalanced keys follow the face-rule design', () => {
  assert.equal(Task.wordFor('happy', 'congruent'), 'happy');
  assert.equal(Task.wordFor('happy', 'incongruent'), 'angry');
  assert.equal(Task.wordFor('angry', 'incongruent'), 'happy');
  assert.equal(Task.keyFor('happy', 'A'), 'left');
  assert.equal(Task.keyFor('happy', 'B'), 'right');
  assert.throws(() => Task.wordFor('sad', 'congruent'));
});

test('ECT trial order avoids long congruency runs and supplies all transition types', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const trials = Task.createTrials(8, 'A', seeded(seed));
    assert.ok(Task.longestConditionRun(trials) <= 3, `seed ${seed}`);
    const transitions = Task.transitionCounts(trials);
    for (const count of Object.values(transitions)) assert.ok(count >= 4, `${JSON.stringify(transitions)}`);
  }
});

function fake(condition, rt, correct = true, extra = {}) {
  return { condition, rt, correct: rt === null ? false : correct, timedOut: rt === null, ...extra };
}

test('ECT summary reports RT and accuracy conflict costs without using errors or extreme RTs', () => {
  const trials = [
    fake('congruent', 480), fake('congruent', 500), fake('congruent', 90), fake('congruent', 430, false),
    fake('incongruent', 600), fake('incongruent', 640), fake('incongruent', 700, false), fake('incongruent', null)
  ];
  const summary = Task.summarizeTrials(trials);
  assert.equal(summary.byCondition.congruent.medianRt, 490);
  assert.equal(summary.byCondition.incongruent.medianRt, 620);
  assert.equal(summary.conflictEffect, 130);
  assert.equal(summary.byCondition.incongruent.accuracy, 2 / 4);
  assert.equal(summary.byCondition.congruent.accuracy, 3 / 4);
  assert.equal(summary.accuracyCost, 0.25);
  assert.equal(summary.excludedRtCount, 1);
  assert.equal(summary.timeouts, 1);
});

test('ECT summary keeps cI and iI sequence estimates explicitly exploratory', () => {
  const trials = [
    fake('congruent', 450), fake('incongruent', 620),
    fake('incongruent', 560), fake('congruent', 470),
    fake('incongruent', 600), fake('incongruent', 540)
  ];
  const summary = Task.summarizeTrials(trials);
  assert.equal(summary.sequence.cI.medianRt, 610);
  assert.equal(summary.sequence.iI.medianRt, 550);
  assert.equal(summary.adaptation, 60);
  assert.match(UI.buildResultsMarkup('zh', summary), /僅供探索/);
});

test('ECT is wired into the lab and the two retired interactions are absent', () => {
  const root = path.resolve(__dirname, '..');
  const read = file => fs.readFileSync(path.join(root, file), 'utf8');
  const html = read('index.html');
  const app = read('app.js');
  const lab = read('interactive-lab.js');
  assert.ok(html.indexOf('emotional-conflict-task.js') > 0);
  assert.ok(html.indexOf('emotional-conflict-ui.js') > html.indexOf('emotional-conflict-task.js'));
  assert.match(app, /path === '\/lab\/emotional-conflict'/);
  assert.match(app, /EmotionalConflictUI\?\.cleanup\(\)/);
  assert.match(lab, /href="#\/lab\/emotional-conflict"/);
  assert.doesNotMatch(app + lab + html, /情緒選擇性停止訊號作業|情緒臉孔側翼作業|\/lab\/stop-signal|\/lab\/emotion-flanker/);
  assert.doesNotMatch(html, /stop-signal-task\.js|emotion-flanker-task\.js|emotion-flanker-ui\.js/);
});

test('ECT UI supports both languages, mobile buttons, keyboard responses, privacy and sources', () => {
  assert.deepEqual(Object.keys(UI.copy.zh).sort(), Object.keys(UI.copy.en).sort());
  for (const lang of ['zh', 'en']) {
    const intro = UI.buildIntroMarkup(lang);
    const task = UI.buildTaskMarkup(lang, 'formal', 32, 'A');
    assert.match(intro, /data-ect-start/);
    assert.match(intro, lang === 'zh' ? /不會上傳、儲存/ : /not uploaded, stored/);
    assert.match(intro, lang === 'zh' ? /AI 生成/ : /AI-generated/);
    assert.equal((task.match(/data-ect-response=/g) || []).length, 2);
  }
  const src = fs.readFileSync(path.resolve(__dirname, '..', 'emotional-conflict-ui.js'), 'utf8');
  assert.match(src, /ArrowLeft/);
  assert.match(src, /ArrowRight/);
  const results = UI.buildResultsMarkup('en', Task.summarizeTrials([]));
  assert.match(results, /pubmed\.ncbi\.nlm\.nih\.gov\/16982430/);
  assert.match(results, /10\.1016\/j\.neuron\.2006\.07\.029/);
  assert.doesNotMatch(results, /NaN|undefined/);
});

test('ECT implementation never sends or stores participant responses', () => {
  const src = fs.readFileSync(path.resolve(__dirname, '..', 'emotional-conflict-ui.js'), 'utf8') + fs.readFileSync(path.resolve(__dirname, '..', 'emotional-conflict-task.js'), 'utf8');
  assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|WebSocket/);
});
