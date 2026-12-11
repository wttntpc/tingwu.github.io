const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const UI = require('../lab-games-ui.js');
const FaceTask = require('../face-judgment-task.js');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const lab = fs.readFileSync(path.join(root, 'interactive-lab.js'), 'utf8');
const CJK = /[\u3400-\u9fff]/;

function faceSummary() {
  const trials = [];
  for (const level of FaceTask.LEVELS) {
    const happy = Math.round(4 / (1 + Math.exp(-12 * (level - 0.55))));
    for (let i = 0; i < 4; i++) trials.push({ level, response: i < happy ? 'happy' : 'sad', rt: 500 });
  }
  return FaceTask.summarizeTrials(trials);
}

test('the facial-expression judgment game remains routed and loaded', () => {
  assert.match(app, /path === '\/lab\/face-judgment'\) window\.LabGamesUI\.renderFaceJudgment\(app, lang\)/);
  assert.match(app, /window\.LabGamesUI\?\.cleanup\(\)/);
  for (const file of ['face-images.js', 'face-judgment-task.js', 'lab-games-ui.js']) {
    assert.match(html, new RegExp(`<script src="${file.replace('.', '\\.')}\\?v=[^"]+" defer></script>`), `${file} not loaded`);
  }
  assert.match(lab, /href="#\/lab\/face-judgment"/);
});

test('the face intro explains the task, local data, AI-generated faces, and validation limits', () => {
  for (const lang of ['zh', 'en']) {
    const markup = UI.buildFaceIntroMarkup(lang);
    assert.match(markup, /data-face-start/);
    assert.match(markup, lang === 'zh' ? /不會上傳、儲存/ : /not uploaded, stored/);
    assert.match(markup, lang === 'zh' ? /AI 生成的虛構人物/ : /AI-generated images of fictional people/);
    assert.match(markup, lang === 'zh' ? /未經驗證/ : /not been validated/);
    assert.match(markup, lang === 'zh' ? /不是研究作業/ : /not a research task/);
  }
});

test('English face pages contain no Chinese characters', () => {
  assert.doesNotMatch(UI.buildFaceIntroMarkup('en'), CJK);
  assert.doesNotMatch(UI.buildFaceResultsMarkup('en', faceSummary(), 'mid'), CJK);
  assert.doesNotMatch(JSON.stringify(UI.copy.en.face), CJK);
});

test('face results show labelled axes, a balance point, and a cautious interpretation', () => {
  const markup = UI.buildFaceResultsMarkup('zh', faceSummary(), 'late');
  assert.match(markup, /<svg class="curve-chart"/);
  assert.match(markup, /回答「開心」的比例/);
  assert.match(markup, /臉部表情（0% = 最難過，100% = 最開心）/);
  for (const tick of ['0%', '25%', '50%', '75%', '100%']) assert.ok(markup.includes(`>${tick}</text>`), `tick ${tick}`);
  assert.match(markup, /curve-fit/);
  assert.match(markup, /curve-pse/);
  assert.match(markup, /不是固定特質/);
  assert.match(markup, /https:\/\/doi\.org\/10\.1177\/0963721417704405/);
});

test('face results without a crossing say so rather than inventing one', () => {
  const allHappy = FaceTask.summarizeTrials(FaceTask.LEVELS.flatMap(level => [1, 2, 3, 4].map(() => ({ level, response: 'happy', rt: 400 }))));
  const markup = UI.buildFaceResultsMarkup('zh', allHappy, 'unsure');
  assert.match(markup, /無法估計分界點/);
  assert.doesNotMatch(markup, /curve-pse/);
});

test('the remaining face game never sends or stores data', () => {
  const src = fs.readFileSync(path.join(root, 'lab-games-ui.js'), 'utf8') + fs.readFileSync(path.join(root, 'face-judgment-task.js'), 'utf8');
  assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|WebSocket/);
});
