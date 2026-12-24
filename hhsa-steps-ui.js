(function exposeHhsaStepsUI(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HhsaStepsUI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createHhsaStepsUIApi() {
  // Step-by-step walk through a simplified two-layer HHSA pipeline. All numbers come from hhsa-demo-data.json,
  // precomputed by tools/make-hhsa-demo-data.py on a synthetic signal. Nothing here is computed from real EEG.
  const REF = 'Huang, N. E., Hu, K., Yang, A. C. C., Chang, H.-C., Jia, D., Liang, W.-K., Yeh, J. R., Kao, C.-L., Juan, C.-H., Peng, C. K., Meijer, J. H., Wang, Y.-H., Long, S. R., & Wu, Z. (2016). On Holo-Hilbert spectral analysis: A full informational spectral representation for nonlinear and non-stationary data. <i>Philosophical Transactions of the Royal Society A, 374</i>(2065), Article 20150206. <a href="https://doi.org/10.1098/rsta.2015.0206" target="_blank" rel="noopener noreferrer">https://doi.org/10.1098/rsta.2015.0206</a>';
  const REFS = [
    REF,
    'Huang, N. E., Shen, Z., Long, S. R., Wu, M. C., Shih, H. H., Zheng, Q., Yen, N.-C., Tung, C. C., & Liu, H. H. (1998). The empirical mode decomposition and the Hilbert spectrum for nonlinear and non-stationary time series analysis. <i>Proceedings of the Royal Society A, 454</i>(1971), 903–995. <a href="https://doi.org/10.1098/rspa.1998.0193" target="_blank" rel="noopener noreferrer">https://doi.org/10.1098/rspa.1998.0193</a>',
    'Wu, Z., & Huang, N. E. (2009). Ensemble empirical mode decomposition: A noise-assisted data analysis method. <i>Advances in Adaptive Data Analysis, 1</i>(1), 1–41. <a href="https://doi.org/10.1142/S1793536909000047" target="_blank" rel="noopener noreferrer">https://doi.org/10.1142/S1793536909000047</a>'
  ];

  const copy = {
    zh: {
      back: '← 返回互動實驗室', eyebrow: 'Signal intuition · 07', title: 'HHSA 怎麼一步一步<br>找出「誰調變誰」？',
      lead: '用一段已知答案的合成訊號，走過兩層分解的完整流程：從看不出所以然的波形，到一張「載波 × 調幅」地圖。每一步只回答一個問題。',
      caveat: '這是簡化示意：使用合成訊號與預先算好的結果，流程是兩層 EMD＋希爾伯特轉換（第二層用集合 EMD、固定亂數種子），不是 HHSA 工具箱，也沒有顯著性檢定或模態混合處理。不能用來判斷真實 EEG。',
      stepsLabel: '分析流程', prev: '← 上一步', next: '下一步 →', stepOf: (n, m) => `第 ${n} 步，共 ${m} 步`,
      steps: [
        { name: '訊號', q: '這段波形裡有什麼？' },
        { name: '第一層 EMD', q: '能不能把不同節律分開？' },
        { name: '包絡與頻率', q: '每個節律的強弱怎麼起伏？' },
        { name: '第二層 EMD', q: '強弱的起伏本身有節奏嗎？' },
        { name: '載波 × 調幅', q: '全部放在一張圖上，答案是什麼？' }
      ],
      s1: '這是 16 秒的合成訊號。它由兩個節律疊加而成，各自的強弱都在規律起伏，外加少量雜訊。光看波形，很難說出裡面有幾個節律、強弱各以多快的速度起伏。',
      s1reveal: '答案：10 Hz 節律以 1 Hz 起伏；25 Hz 節律以 3 Hz 起伏（振幅較小）。',
      s2: '經驗模態分解（EMD）不預設任何頻率，直接從資料裡一層一層「剝」出振盪成分，叫本質模態函數（IMF）。這裡前兩個 IMF 分別落在約 25 Hz 與 10 Hz，後面的是低頻殘餘，這個示範不用。',
      s3: '對每個 IMF 做希爾伯特轉換，可以得到每一刻的瞬時振幅（包絡，橘線）與瞬時頻率。包絡就是這個節律「有多強」隨時間的變化。選一個節律看看。（紀錄兩端 0.75 秒有轉換的邊緣效應，圖中略去。）',
      s4: '把包絡（扣掉平均）當成一條新訊號，再做一次 EMD，得到「調幅成分」。只保留在紀錄中至少有約 4 個週期、且比載波慢一半以上的成分；其餘多半是雜訊或趨勢。',
      s5: '把每個調幅成分的（載波頻率、調幅頻率、強度）累積成一張圖。FFT 只看到載波與兩側的旁帶，卻說不出「誰在被調變、調變多快」；這張圖直接標出：10 Hz 被 1 Hz 調變，25 Hz 被 3 Hz 調變。',
      pickIMF: '選擇節律', imfLabel: hz => `約 ${hz} Hz 的 IMF`, hzUnit: 'Hz',
      legend: { signal: '訊號 / IMF', env: '包絡（瞬時振幅）', am: '調幅成分', set: '設定值（答案）' },
      amFound: (fam) => `約 ${fam} Hz`, noAm: '沒有符合條件的調幅成分。',
      axis: { time: '時間（秒）', amp: '振幅', freq: '頻率（Hz）', fc: '載波頻率 fc（Hz）', fam: '調幅頻率 fAM（Hz）' },
      fftTitle: 'FFT：載波與旁帶', fftLead: '調幅會在載波兩側長出旁帶，所以 FFT 上看到的是一串峰，看不出誰調變誰。',
      holoTitle: '載波 × 調幅地圖', holoLead: '顏色越深，表示該（載波，調幅）組合的強度越高。空心圓是答案。',
      extraTitle: '圖上還有一些較淡的區塊', extra: '這是 EMD 常見的現象：雜訊與低頻殘餘也會被分出成分。真實分析要用重複樣本或統計檢定判斷，不能只憑「看起來有一塊」。',
      scaleLabel: '相對強度（平方根刻度，讓較弱的區塊看得見）',
      canTitle: '可以說', can: ['HHSA 的核心是兩層分解：先分出載波，再分析每個載波的包絡，所以同時得到載波頻率與調幅頻率。', '在這段乾淨的合成訊號裡，流程能找回設定的兩組（載波，調幅）。', 'FFT 把這種訊號表示成載波加旁帶，資訊是同一份，但「誰調變誰」要靠額外詮釋。'],
      cannotTitle: '不能說', cannot: ['這不是 HHSA 工具箱的結果，也不代表它在真實 EEG 上的表現：真實資料有雜訊、非平穩背景與模態混合。', '圖上較淡的區塊不一定是真的調幅，需要顯著性檢定與重複驗證。', '不能因為在圖上看到耦合，就推論生理機制或因果。'],
      readingTitle: '延伸閱讀', readingPost: '從 EMD、瞬時頻率到 HHSA：如何看見腦波的振幅調變？', readingLab: '互動示範：誰在調變誰？（振幅調變與包絡）',
      privacy: '所有圖形都在你的瀏覽器中繪製，沒有任何資料被上傳。', loading: '載入中', loadError: '示範資料載入失敗，請重新整理頁面。',
      alt: { sig: '合成訊號時間序列', env: 'IMF 與包絡', am: '調幅成分', fft: 'FFT 振幅頻譜', holo: '載波乘調幅地圖' }
    },
    en: {
      back: '← Back to the Interactive Lab', eyebrow: 'Signal intuition · 07', title: 'How HHSA finds<br>who modulates whom, step by step',
      lead: 'A synthetic signal with a known answer, walked through the full two-layer pipeline: from a waveform that makes no sense to a carrier × AM-frequency map. Each step answers one question.',
      caveat: 'A simplified illustration: synthetic signal and precomputed results. The pipeline is two layers of EMD plus the Hilbert transform (ensemble EMD with a fixed seed in layer 2). It is not the HHSA toolbox, and has no significance testing or mode-mixing treatment. Do not use it to judge real EEG.',
      stepsLabel: 'Pipeline', prev: '← Previous', next: 'Next →', stepOf: (n, m) => `Step ${n} of ${m}`,
      steps: [
        { name: 'Signal', q: 'What is in this waveform?' },
        { name: 'Layer 1 EMD', q: 'Can the rhythms be separated?' },
        { name: 'Envelope & frequency', q: 'How does each rhythm rise and fall?' },
        { name: 'Layer 2 EMD', q: 'Does that rise and fall have a rhythm?' },
        { name: 'Carrier × AM', q: 'Everything on one map: what is the answer?' }
      ],
      s1: 'A 16 s synthetic signal made of two rhythms, each with a regularly rising and falling strength, plus a little noise. From the waveform alone it is hard to say how many rhythms there are or how fast each one waxes and wanes.',
      s1reveal: 'The answer: a 10 Hz rhythm modulated at 1 Hz, and a smaller 25 Hz rhythm modulated at 3 Hz.',
      s2: 'Empirical mode decomposition (EMD) assumes no frequencies. It peels oscillatory components out of the data layer by layer, called intrinsic mode functions (IMFs). The first two IMFs here sit near 25 Hz and 10 Hz; the rest are slow remnants this demo ignores.',
      s3: 'The Hilbert transform of each IMF gives the instantaneous amplitude (the envelope, orange) and instantaneous frequency at every moment. The envelope is how strong that rhythm is over time. Pick a rhythm. (The first 0.75 s of the record has transform edge effects and is left out of the plots.)',
      s4: 'Treat the envelope (minus its mean) as a new signal and run EMD again to get amplitude-modulation components. Only components with at least about 4 cycles in the record and slower than half the carrier are kept; the rest are mostly noise or trend.',
      s5: 'Each AM component adds (carrier frequency, AM frequency, strength) to one map. FFT shows the carrier and its sidebands but cannot say who is modulated or how fast; this map marks it directly: 10 Hz modulated at 1 Hz, 25 Hz modulated at 3 Hz.',
      pickIMF: 'Choose a rhythm', imfLabel: hz => `IMF near ${hz} Hz`, hzUnit: 'Hz',
      legend: { signal: 'Signal / IMF', env: 'Envelope (instantaneous amplitude)', am: 'AM component', set: 'Set value (the answer)' },
      amFound: (fam) => `about ${fam} Hz`, noAm: 'No AM component met the criteria.',
      axis: { time: 'Time (s)', amp: 'Amplitude', freq: 'Frequency (Hz)', fc: 'Carrier frequency fc (Hz)', fam: 'AM frequency fAM (Hz)' },
      fftTitle: 'FFT: carriers and sidebands', fftLead: 'Amplitude modulation grows sidebands around the carrier, so FFT shows a cluster of peaks and cannot say who modulates whom.',
      holoTitle: 'Carrier × AM map', holoLead: 'Darker means a stronger (carrier, AM) pair. Open circles mark the answer.',
      extraTitle: 'There are some fainter blobs too', extra: 'Common with EMD: noise and slow remnants also yield components. Real analyses use repeated samples or statistical tests to decide; "it looks like a blob" is not enough.',
      scaleLabel: 'Relative strength (square-root scale so weaker blobs stay visible)',
      canTitle: 'What you can say', can: ['HHSA is two layers of decomposition: separate the carriers first, then analyse each carrier\'s envelope, so you get carrier frequency and AM frequency together.', 'On this clean synthetic signal the pipeline recovers both set (carrier, AM) pairs.', 'FFT represents such a signal as a carrier plus sidebands: the same information, but "who modulates whom" needs extra interpretation.'],
      cannotTitle: 'What you cannot say', cannot: ['This is not output from the HHSA toolbox and says nothing about its performance on real EEG, which has noise, a nonstationary background and mode mixing.', 'Fainter blobs are not necessarily real modulation; they need significance testing and replication.', 'Seeing coupling on a map does not justify claims about physiological mechanisms or causes.'],
      readingTitle: 'Further reading', readingPost: 'From EMD and Instantaneous Frequency to HHSA: How Can We See Amplitude Modulation in Brain Waves?', readingLab: 'Interactive demo: who modulates whom? (amplitude modulation and the envelope)',
      privacy: 'All charts are drawn in your browser. Nothing is uploaded.', loading: 'Loading', loadError: 'The demo data could not be loaded. Please refresh the page.',
      alt: { sig: 'Time series of the synthetic signal', env: 'IMF and its envelope', am: 'AM components', fft: 'FFT amplitude spectrum', holo: 'Carrier by AM-frequency map' }
    }
  };

  const PW = 640; const PH = 230; const M = { l: 52, r: 14, t: 12, b: 40 };
  const PLOT_W = PW - M.l - M.r; const PLOT_H = PH - M.t - M.b;
  const fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d).replace(/\.?0+$/, '') : '–');
  const niceTicks = (lo, hi, n = 4) => { const out = []; for (let i = 0; i <= n; i += 1) out.push(lo + ((hi - lo) * i) / n); return out; };

  // Line chart: series = [{ values, cls }], window [t0, t1] seconds, symmetric y range.
  function lineChart(c, data, series, t0, t1, label, extra = '') {
    const t = data.t; const i0 = t.findIndex(v => v >= t0); let i1 = t.findIndex(v => v > t1); if (i1 < 0) i1 = t.length;
    let peak = 0.5; for (const s of series) for (let i = i0; i < i1; i += 1) peak = Math.max(peak, Math.abs(s.values[i]));
    const top = Math.ceil(peak * 4) / 4;
    const X = v => M.l + ((v - t0) / (t1 - t0)) * PLOT_W; const Y = v => M.t + (1 - (v + top) / (2 * top)) * PLOT_H;
    const lines = series.map(s => `<polyline class="${s.cls}" points="${t.slice(i0, i1).map((tv, k) => `${X(tv).toFixed(1)},${Y(s.values[i0 + k]).toFixed(1)}`).join(' ')}"/>`).join('');
    const xt = niceTicks(t0, t1, 4).map(v => `<line class="hh-grid" x1="${X(v)}" x2="${X(v)}" y1="${M.t}" y2="${M.t + PLOT_H}"/><text x="${X(v)}" y="${PH - M.b + 15}" text-anchor="middle">${fmt(v, 1)}</text>`).join('');
    const yt = [-top, 0, top].map(v => `<line class="hh-grid" x1="${M.l}" x2="${PW - M.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${M.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${fmt(v, 2)}</text>`).join('');
    return `<svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${label}" class="hhsa-chart"><title>${label}</title>${xt}${yt}${lines}${extra}<text x="${M.l + PLOT_W / 2}" y="${PH - 6}" text-anchor="middle">${c.axis.time}</text><text transform="translate(12 ${M.t + PLOT_H / 2}) rotate(-90)" text-anchor="middle">${c.axis.amp}</text></svg>`;
  }

  const imfByHz = (data, hz) => data.imfs.reduce((best, imf) => (Math.abs(imf.fc - hz) < Math.abs(best.fc - hz) ? imf : best), data.imfs[0]);
  const carriers = data => [25, 10].map(hz => imfByHz(data, hz));
  const legendMarkup = items => `<ul class="hhsa-legend">${items.map(([cls, text]) => `<li><i class="hh-key ${cls}"></i>${text}</li>`).join('')}</ul>`;

  function stepContent(c, data, state) {
    const [hi, lo] = carriers(data);
    if (state.step === 1) {
      return `<p>${c.s1}</p>${lineChart(c, data, [{ values: data.signal, cls: 'tf-line' }], 0, 8, c.alt.sig)}<p class="tf-note">${c.s1reveal}</p>`;
    }
    if (state.step === 2) {
      return `<p>${c.s2}</p>${[hi, lo].map(imf => `<h3 class="hs-sub">${c.imfLabel(fmt(imf.fc, 0))}</h3>${lineChart(c, data, [{ values: imf.values, cls: 'tf-line' }], 0, 4, c.alt.env)}`).join('')}`;
    }
    const chosen = imfByHz(data, state.imfHz);
    const env = data.envelopes.find(e => e.index === chosen.index);
    const picker = `<div class="hhsa-presets" role="group" aria-label="${c.pickIMF}"><span>${c.pickIMF}</span>${[25, 10].map(hz => `<button type="button" data-hs-imf="${hz}" aria-pressed="${state.imfHz === hz}">${c.imfLabel(hz)}</button>`).join('')}</div>`;
    if (state.step === 3) {
      return `<p>${c.s3}</p>${picker}${lineChart(c, data, [{ values: chosen.values, cls: 'tf-line' }, { values: env.values, cls: 'hs-env' }], data.meta.trim, data.meta.trim + 4, c.alt.env)}${legendMarkup([['hs-key-sig', c.legend.signal], ['hs-key-env', c.legend.env]])}`;
    }
    if (state.step === 4) {
      const comps = data.amComponents.filter(a => a.imf === chosen.index);
      const charts = comps.length ? comps.map(a => `<h3 class="hs-sub">${c.legend.am}：${c.amFound(fmt(a.fam, 1))}</h3>${lineChart(c, data, [{ values: a.values, cls: 'hs-am' }], data.meta.trim, data.meta.trim + 8, c.alt.am)}`).join('') : `<p class="tf-note">${c.noAm}</p>`;
      return `<p>${c.s4}</p>${picker}${lineChart(c, data, [{ values: env.values.map((v, i, arr) => v - arr.reduce((s, x) => s + x, 0) / arr.length), cls: 'hs-env' }], data.meta.trim, data.meta.trim + 8, c.alt.env)}${charts}`;
    }
    return `<p>${c.s5}</p>`;
  }

  function fftChart(c, data) {
    const { freqs, amp } = data.fft; let peak = 0.3; for (const a of amp) peak = Math.max(peak, a);
    const top = Math.ceil(peak * 10 * 1.1) / 10; const X = f => M.l + (f / 40) * PLOT_W; const Y = a => M.t + (1 - a / top) * PLOT_H;
    const pts = freqs.map((f, i) => `${X(f).toFixed(1)},${Y(amp[i]).toFixed(1)}`).join(' ');
    const xt = [0, 10, 20, 30, 40].map(v => `<line class="hh-grid" x1="${X(v)}" x2="${X(v)}" y1="${M.t}" y2="${M.t + PLOT_H}"/><text x="${X(v)}" y="${PH - M.b + 15}" text-anchor="middle">${v}</text>`).join('');
    const yt = [0, top / 2, top].map(v => `<line class="hh-grid" x1="${M.l}" x2="${PW - M.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${M.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${fmt(v, 2)}</text>`).join('');
    return `<svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${c.alt.fft}" class="hhsa-chart"><title>${c.alt.fft}</title>${xt}${yt}<polyline class="tf-line tf-line-fft" points="${pts}"/><text x="${M.l + PLOT_W / 2}" y="${PH - 6}" text-anchor="middle">${c.axis.freq}</text><text transform="translate(12 ${M.t + PLOT_H / 2}) rotate(-90)" text-anchor="middle">${c.axis.amp}</text></svg>`;
  }

  function holoMarkup(c, data) {
    const FC = [1, 40]; const FAM = [0, 8];
    const x = v => M.l + ((v - FC[0]) / (FC[1] - FC[0])) * PLOT_W; const y = v => M.t + (1 - (v - FAM[0]) / (FAM[1] - FAM[0])) * PLOT_H;
    const xt = [1, 10, 20, 30, 40].map(v => `<line class="hh-grid" x1="${x(v)}" x2="${x(v)}" y1="${M.t}" y2="${M.t + PLOT_H}"/><text x="${x(v)}" y="${PH - M.b + 15}" text-anchor="middle">${v}</text>`).join('');
    const yt = [0, 2, 4, 6, 8].map(v => `<line class="hh-grid" x1="${M.l}" x2="${PW - M.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${M.l - 6}" y="${y(v) + 3.5}" text-anchor="end">${v}</text>`).join('');
    const truth = data.meta.truth.carriers.map((fc, i) => `<circle class="hs-truth" cx="${x(fc).toFixed(1)}" cy="${y(data.meta.truth.am[i]).toFixed(1)}" r="9"/>`).join('');
    const cl = (M.l / PW) * 100; const ct = (M.t / PH) * 100; const cw = (PLOT_W / PW) * 100; const ch = (PLOT_H / PH) * 100;
    return `<div class="tf-map"><svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${c.alt.holo}" class="hhsa-chart tf-axes"><title>${c.alt.holo}</title><rect x="${M.l}" y="${M.t}" width="${PLOT_W}" height="${PLOT_H}" fill="none" class="tf-frame"/>${xt}${yt}${truth}<text x="${M.l + PLOT_W / 2}" y="${PH - 6}" text-anchor="middle">${c.axis.fc}</text><text transform="translate(12 ${M.t + PLOT_H / 2}) rotate(-90)" text-anchor="middle">${c.axis.fam}</text></svg>`
      + `<canvas class="tf-canvas" data-hs-map="1" style="left:${cl.toFixed(3)}%;top:${ct.toFixed(3)}%;width:${cw.toFixed(3)}%;height:${ch.toFixed(3)}%" aria-hidden="true"></canvas></div>`
      + `<div class="tf-scale" aria-hidden="true"><span>0</span><i></i><span>1</span><em>${c.scaleLabel}</em></div>${legendMarkup([['hs-key-truth', c.legend.set]])}`;
  }

  function finalMarkup(c, data) {
    return `<div class="hs-final"><section><h3 class="hs-sub">${c.fftTitle}</h3><p class="tf-note">${c.fftLead}</p>${fftChart(c, data)}</section>`
      + `<section><h3 class="hs-sub">${c.holoTitle}</h3><p class="tf-note">${c.holoLead}</p>${holoMarkup(c, data)}<h3 class="hs-sub">${c.extraTitle}</h3><p class="tf-note">${c.extra}</p></section></div>`;
  }

  function buildStepsMarkup(lang, data, input = {}) {
    const c = copy[lang] || copy.zh; const state = { step: Math.min(5, Math.max(1, input.step || 1)), imfHz: input.imfHz === 10 ? 10 : 25 };
    const nav = c.steps.map((s, i) => `<li><button type="button" data-hs-step="${i + 1}" aria-current="${state.step === i + 1 ? 'step' : 'false'}"><b>${i + 1}</b><span>${s.name}</span></button></li>`).join('');
    const body = state.step === 5 ? stepContent(c, data, state) + finalMarkup(c, data) : stepContent(c, data, state);
    return `<div class="page-shell experiment-page hhsa-page tf-page hs-page"><a class="back-link" href="#/lab">${c.back}</a>
      <header class="experiment-header"><p class="eyebrow">${c.eyebrow}</p><h1>${c.title}</h1><p>${c.lead}</p></header>
      <p class="demo-caveat">⚠️ ${c.caveat}</p>
      <nav aria-label="${c.stepsLabel}"><ol class="hs-steps">${nav}</ol></nav>
      <section class="hhsa-figure" aria-live="polite"><p class="hs-count">${c.stepOf(state.step, 5)}</p><h2>${c.steps[state.step - 1].q}</h2><div id="hs-body">${body}</div>
        <div class="hs-pager"><button type="button" data-hs-go="-1"${state.step === 1 ? ' disabled' : ''}>${c.prev}</button><button type="button" data-hs-go="1"${state.step === 5 ? ' disabled' : ''}>${c.next}</button></div></section>
      <section class="hhsa-claims"><div><h2>${c.canTitle}</h2><ul>${c.can.map(i => `<li>${i}</li>`).join('')}</ul></div><div><h2>${c.cannotTitle}</h2><ul>${c.cannot.map(i => `<li>${i}</li>`).join('')}</ul></div></section>
      <section class="hhsa-reading"><h2>${c.readingTitle}</h2><ul><li><a href="#/post/hhsa-nonlinear-eeg">${c.readingPost}</a></li><li><a href="#/lab/hhsa">${c.readingLab}</a></li>${REFS.map(r => `<li>${r}</li>`).join('')}</ul></section>
      <aside class="experiment-privacy"><strong>${lang === 'zh' ? '資料隱私' : 'Data privacy'}</strong><p>${c.privacy}</p></aside></div>`;
  }

  function drawHolo(canvas, data) {
    const grid = data.holo.grid; const rows = grid.length; const cols = grid[0].length;
    let max = 0; for (const row of grid) for (const v of row) if (v > max) max = v;
    canvas.width = cols; canvas.height = rows; const ctx = canvas.getContext('2d'); if (!ctx) return;
    const img = ctx.createImageData(cols, rows); const lo = [250, 247, 240]; const hi = [14, 78, 96];
    for (let r = 0; r < rows; r += 1) for (let col = 0; col < cols; col += 1) {
      const v = Math.sqrt(Math.min(1, grid[rows - 1 - r][col] / (max || 1))); const k = (r * cols + col) * 4;
      img.data[k] = lo[0] + (hi[0] - lo[0]) * v; img.data[k + 1] = lo[1] + (hi[1] - lo[1]) * v; img.data[k + 2] = lo[2] + (hi[2] - lo[2]) * v; img.data[k + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  let teardown = null;
  function cleanup() { if (teardown) teardown(); teardown = null; }

  async function renderHhsaSteps(container, lang = 'zh') {
    cleanup(); const c = copy[lang] || copy.zh;
    container.innerHTML = `<div class="loading" role="status">${c.loading}<span>…</span></div>`;
    let data;
    try { const res = await fetch('hhsa-demo-data.json'); if (!res.ok) throw new Error(res.status); data = await res.json(); }
    catch (e) { container.innerHTML = `<div class="page-shell"><p class="demo-caveat">${c.loadError}</p></div>`; return; }
    let state = { step: 1, imfHz: 25 };
    const paint = (toTop = false) => {
      const y = typeof window !== 'undefined' ? window.scrollY : 0;
      container.innerHTML = buildStepsMarkup(lang, data, state);
      const canvas = container.querySelector('canvas[data-hs-map]'); if (canvas) drawHolo(canvas, data);
      if (typeof window === 'undefined') return;
      const nav = container.querySelector('.hs-steps');
      if (toTop && nav && nav.scrollIntoView) nav.scrollIntoView({ block: 'start' }); else window.scrollTo(0, y);
    };
    const onClick = event => {
      const t = event.target.closest && event.target.closest('[data-hs-step],[data-hs-go],[data-hs-imf]'); if (!t) return;
      const stepChange = Boolean(t.dataset.hsStep || t.dataset.hsGo);
      if (t.dataset.hsStep) state = { ...state, step: Number(t.dataset.hsStep) };
      else if (t.dataset.hsGo) state = { ...state, step: Math.min(5, Math.max(1, state.step + Number(t.dataset.hsGo))) };
      else state = { ...state, imfHz: Number(t.dataset.hsImf) };
      paint(stepChange);
    };
    container.addEventListener('click', onClick); teardown = () => container.removeEventListener('click', onClick); paint();
  }

  return { copy, buildStepsMarkup, drawHolo, renderHhsaSteps, cleanup, carriers };
});
