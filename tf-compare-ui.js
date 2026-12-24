(function exposeTfCompareUI(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TfCompareUI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createTfCompareUIApi() {
  const dep = (name, file) => (typeof require === 'function' ? require(file) : globalThis[name]);
  const Core = () => dep('TfCompare', './tf-compare.js');
  let teardown = null;

  const copy = {
    zh: {
      back: '← 返回互動實驗室', eyebrow: 'Signal intuition · 06', title: 'FFT、短時傅立葉、小波：<br>差別在「窗」',
      lead: '同一段訊號，三種看法。先在 FFT 看到「有哪些頻率」，再用兩張時間－頻率地圖看「什麼時候出現」，並比較固定長度的窗和隨頻率縮放的窗，各自換掉了什麼。',
      caveat: '這是概念示範：使用合成訊號與固定的隨機雜訊，不是真實 EEG，也不能用來決定分析參數。',
      controlsTitle: '調整訊號與窗', signalTitle: '選一種訊號',
      signals: [['steady', '兩個頻率同時出現'], ['switch', '兩個頻率先後出現'], ['burst', '穩定節律＋短暫爆發'], ['chirp', '頻率逐漸升高']],
      noise: '雜訊', win: 'STFT 窗長', cycles: '小波週期數', sec: '秒', hz: 'Hz', cyc: '週期',
      signalTitle2: '① 時間序列', signalLead: '4 秒、取樣率 128 Hz。只看波形，很難看出裡面有幾個頻率、各在何時出現。',
      fftTitle: '② FFT：整段紀錄的頻率成分', fftLead: '把整段 4 秒當成一個整體，只回答「有哪些頻率、多強」，不回答「何時」。試著在「同時出現」與「先後出現」之間切換：頻譜的兩個峰幾乎一樣。',
      stftTitle: '③ 短時傅立葉（STFT）：窗長固定', stftLead: '用固定長度的窗一段一段做傅立葉。窗越短，時間越準、頻率越模糊；窗越長則相反。所有頻率共用同一個窗。',
      wavTitle: '④ Morlet 小波：窗長隨頻率縮放', wavLead: '固定的是「窗內有幾個週期」。頻率越高，窗越短、時間越準；頻率越低，窗越長、頻率越準。這是它和 STFT 唯一的差別。',
      mapNote: '兩張地圖用同一個顏色刻度（顏色代表振幅），可以直接比較。虛線之外是邊緣區：窗已超出紀錄，數值不可靠。',
      axis: { time: '時間（秒）', freq: '頻率（Hz）', amp: '振幅' },
      legend: { signal: '訊號', fft: 'FFT 振幅', edge: '邊緣區界線' },
      scaleLabel: '振幅', readTitle: '兩種窗的解析度（半高全寬，約略值）',
      readHead: ['頻率', 'STFT 時間／頻率', '小波 時間／頻率'],
      readNote: 'STFT 的窗與頻率無關；小波的時間寬度隨頻率縮小。數值是依窗形狀換算的近似值，用來比較趨勢，不是精確界線。',
      canTitle: '可以說', can: ['FFT 告訴你整段紀錄含有哪些頻率，卻無法分辨它們是同時存在還是先後出現。', '時間－頻率分析用「窗」換取時間資訊，代價是頻率變模糊：時間與頻率解析度無法同時變好。', 'Morlet 小波等同於窗寬為 週期數 ÷ (2π f) 的高斯窗傅立葉：高頻看時間較清楚，低頻看頻率較清楚。'],
      cannotTitle: '不能說', cannot: ['沒有哪一個「最好」：窗長與週期數是依研究問題做的取捨，應事前決定並寫進方法。', '這是合成訊號，不代表真實 EEG；真實資料還有 1/f 背景、偽影與個體差異。', '小波不是「更準確」的傅立葉，它只是改變了不同頻率的窗長。'],
      readingTitle: '延伸閱讀', readingPost: 'FFT 與小波分析：從整段頻譜到 EEG 時間－頻率地圖',
      refs: ['Cohen, M. X. (2019). A better way to define and describe Morlet wavelets for time-frequency analysis. <i>NeuroImage, 199</i>, 81–86. <a href="https://doi.org/10.1016/j.neuroimage.2019.05.048" target="_blank" rel="noopener noreferrer">https://doi.org/10.1016/j.neuroimage.2019.05.048</a>'],
      privacy: '所有計算都在你的瀏覽器中進行，沒有任何資料被上傳。',
      alt: { time: '合成訊號的時間序列', fft: 'FFT 振幅頻譜', stft: 'STFT 時間頻率圖', wav: '小波時間頻率圖' }
    },
    en: {
      back: '← Back to the Interactive Lab', eyebrow: 'Signal intuition · 06', title: 'FFT, short-time Fourier, wavelet:<br>the difference is the window',
      lead: 'One signal, three views. FFT shows which frequencies are present; two time-frequency maps show when. Compare a fixed-length window with a window that shrinks as frequency rises, and see what each one gives up.',
      caveat: 'A concept demonstration: synthetic signals with fixed pseudo-random noise, not real EEG, and not a way to choose analysis parameters.',
      controlsTitle: 'Adjust the signal and the windows', signalTitle: 'Pick a signal',
      signals: [['steady', 'Two frequencies at once'], ['switch', 'Two frequencies in turn'], ['burst', 'Steady rhythm + short burst'], ['chirp', 'Frequency rising']],
      noise: 'Noise', win: 'STFT window', cycles: 'Wavelet cycles', sec: 's', hz: 'Hz', cyc: 'cycles',
      signalTitle2: '① Time series', signalLead: '4 s at 128 Hz. From the waveform alone it is hard to tell how many frequencies there are or when each one occurs.',
      fftTitle: '② FFT: frequency content of the whole record', fftLead: 'The 4 s are treated as one block, so FFT answers which frequencies and how strong, not when. Switch between "at once" and "in turn": the two peaks look almost the same.',
      stftTitle: '③ Short-time Fourier (STFT): fixed window', stftLead: 'Fourier analysis in successive windows of one fixed length. A shorter window gives better timing and blurrier frequency; a longer one does the opposite. Every frequency shares the same window.',
      wavTitle: '④ Morlet wavelet: window scales with frequency', wavLead: 'What stays fixed is the number of cycles in the window. Higher frequencies get a shorter window (better timing); lower frequencies get a longer one (better frequency precision). That is the only difference from STFT.',
      mapNote: 'Both maps share one colour scale (colour is amplitude), so they can be compared directly. Beyond the dashed lines is the edge zone: the window extends past the record and values are unreliable.',
      axis: { time: 'Time (s)', freq: 'Frequency (Hz)', amp: 'Amplitude' },
      legend: { signal: 'Signal', fft: 'FFT amplitude', edge: 'Edge-zone boundary' },
      scaleLabel: 'Amplitude', readTitle: 'Resolution of the two windows (full width at half maximum, approximate)',
      readHead: ['Frequency', 'STFT time / frequency', 'Wavelet time / frequency'],
      readNote: 'The STFT window does not depend on frequency; the wavelet time width shrinks as frequency rises. Values are approximations from the window shape, for comparing trends rather than exact limits.',
      canTitle: 'What you can say', can: ['FFT tells you which frequencies the whole record contains, but cannot tell whether they coexist or take turns.', 'Time-frequency analysis buys timing with a window, and pays in frequency blur: time and frequency resolution cannot both improve.', 'A Morlet wavelet equals Fourier analysis with a Gaussian window of width cycles ÷ (2π f): timing is sharper at high frequencies, frequency is sharper at low ones.'],
      cannotTitle: 'What you cannot say', cannot: ['No setting is "best": window length and cycle count are trade-offs set by the research question, decided beforehand and reported in the methods.', 'These are synthetic signals, not real EEG, which also has a 1/f background, artifacts and individual differences.', 'A wavelet is not a "more accurate" Fourier transform; it only changes the window length at each frequency.'],
      readingTitle: 'Further reading', readingPost: 'FFT and wavelets: from a whole-record spectrum to an EEG time-frequency map',
      refs: ['Cohen, M. X. (2019). A better way to define and describe Morlet wavelets for time-frequency analysis. <i>NeuroImage, 199</i>, 81–86. <a href="https://doi.org/10.1016/j.neuroimage.2019.05.048" target="_blank" rel="noopener noreferrer">https://doi.org/10.1016/j.neuroimage.2019.05.048</a>'],
      privacy: 'All calculation happens in your browser. Nothing is uploaded.',
      alt: { time: 'Time series of the synthetic signal', fft: 'FFT amplitude spectrum', stft: 'STFT time-frequency map', wav: 'Wavelet time-frequency map' }
    }
  };

  const fmt = (v, d = 2) => (Number.isFinite(v) ? v.toFixed(d).replace(/\.?0+$/, '') : '–');
  const PW = 640; const PH = 250; const M = { l: 52, r: 14, t: 12, b: 40 };
  const PLOT_W = PW - M.l - M.r; const PLOT_H = PH - M.t - M.b;

  function axesMarkup(c, T, fMax, fMin) {
    const x = t => M.l + (t / T) * PLOT_W; const y = f => M.t + (1 - (f - fMin) / (fMax - fMin)) * PLOT_H;
    const xt = [0, 1, 2, 3, 4].map(v => `<line class="hh-grid" x1="${x(v)}" x2="${x(v)}" y1="${M.t}" y2="${M.t + PLOT_H}"/><text x="${x(v)}" y="${PH - M.b + 15}" text-anchor="middle">${v}</text>`).join('');
    const yt = [1, 10, 20, 30, 40].map(v => `<line class="hh-grid" x1="${M.l}" x2="${PW - M.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${M.l - 6}" y="${y(v) + 3.5}" text-anchor="end">${v}</text>`).join('');
    return { x, y, svg: `${xt}${yt}<text x="${M.l + PLOT_W / 2}" y="${PH - 6}" text-anchor="middle">${c.axis.time}</text><text transform="translate(12 ${M.t + PLOT_H / 2}) rotate(-90)" text-anchor="middle">${c.axis.freq}</text>` };
  }

  function mapMarkup(c, kind, result) {
    const Tf = Core(); const { params } = result; const T = Tf.DURATION; const fMin = Tf.FREQS[0]; const fMax = Tf.FREQS[Tf.FREQS.length - 1];
    const ax = axesMarkup(c, T, fMax, fMin);
    const edge = [];
    if (kind === 'stft') {
      const w = Math.min(params.win / 2, T / 2);
      edge.push(`<line class="tf-edge" x1="${ax.x(w)}" x2="${ax.x(w)}" y1="${M.t}" y2="${M.t + PLOT_H}"/><line class="tf-edge" x1="${ax.x(T - w)}" x2="${ax.x(T - w)}" y1="${M.t}" y2="${M.t + PLOT_H}"/>`);
    } else {
      const left = []; const right = [];
      for (const f of Tf.FREQS) { const w = Math.min(Tf.edgeWidth('wavelet', f, params), T / 2); left.push(`${ax.x(w).toFixed(1)},${ax.y(f).toFixed(1)}`); right.push(`${ax.x(T - w).toFixed(1)},${ax.y(f).toFixed(1)}`); }
      edge.push(`<polyline class="tf-edge" points="${left.join(' ')}"/><polyline class="tf-edge" points="${right.join(' ')}"/>`);
    }
    const label = kind === 'stft' ? c.alt.stft : c.alt.wav;
    const cl = (M.l / PW) * 100; const ct = (M.t / PH) * 100; const cw = (PLOT_W / PW) * 100; const ch = (PLOT_H / PH) * 100;
    return `<div class="tf-map"><svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${label}" class="hhsa-chart tf-axes"><title>${label}</title><rect x="${M.l}" y="${M.t}" width="${PLOT_W}" height="${PLOT_H}" fill="none" class="tf-frame"/>${ax.svg}${edge.join('')}</svg>`
      + `<canvas class="tf-canvas" data-tf-map="${kind}" style="left:${cl.toFixed(3)}%;top:${ct.toFixed(3)}%;width:${cw.toFixed(3)}%;height:${ch.toFixed(3)}%" aria-hidden="true"></canvas></div>`
      + `<div class="tf-scale" aria-hidden="true"><span>0</span><i></i><span>${fmt(result.max, 1)}</span><em>${c.scaleLabel}</em></div>`;
  }

  function timeChart(c, result) {
    const Tf = Core(); const x = result.x; let peak = 1.2; for (const v of x) peak = Math.max(peak, Math.abs(v));
    const top = Math.ceil(peak * 2) / 2; const X = i => M.l + (i / (Tf.N - 1)) * PLOT_W; const Y = v => M.t + (1 - (v + top) / (2 * top)) * PLOT_H;
    const pts = Array.from(x, (v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
    const xt = [0, 1, 2, 3, 4].map(v => `<line class="hh-grid" x1="${M.l + (v / 4) * PLOT_W}" x2="${M.l + (v / 4) * PLOT_W}" y1="${M.t}" y2="${M.t + PLOT_H}"/><text x="${M.l + (v / 4) * PLOT_W}" y="${PH - M.b + 15}" text-anchor="middle">${v}</text>`).join('');
    const yt = [-top, 0, top].map(v => `<line class="hh-grid" x1="${M.l}" x2="${PW - M.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${M.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${fmt(v, 1)}</text>`).join('');
    return `<svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${c.alt.time}" class="hhsa-chart"><title>${c.alt.time}</title>${xt}${yt}<polyline class="tf-line" points="${pts}"/>`
      + `<text x="${M.l + PLOT_W / 2}" y="${PH - 6}" text-anchor="middle">${c.axis.time}</text><text transform="translate(12 ${M.t + PLOT_H / 2}) rotate(-90)" text-anchor="middle">${c.axis.amp}</text></svg>`;
  }

  function fftChart(c, result) {
    const { freqs, amp } = result.spectrum; let peak = 0.6; for (const a of amp) peak = Math.max(peak, a);
    const top = Math.ceil(peak * 10 * 1.1) / 10; const X = f => M.l + (f / 40) * PLOT_W; const Y = a => M.t + (1 - a / top) * PLOT_H;
    const pts = freqs.map((f, i) => `${X(f).toFixed(1)},${Y(amp[i]).toFixed(1)}`).join(' ');
    const xt = [0, 10, 20, 30, 40].map(v => `<line class="hh-grid" x1="${X(v)}" x2="${X(v)}" y1="${M.t}" y2="${M.t + PLOT_H}"/><text x="${X(v)}" y="${PH - M.b + 15}" text-anchor="middle">${v}</text>`).join('');
    const yt = [0, top / 2, top].map(v => `<line class="hh-grid" x1="${M.l}" x2="${PW - M.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${M.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${fmt(v, 2)}</text>`).join('');
    return `<svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${c.alt.fft}" class="hhsa-chart"><title>${c.alt.fft}</title>${xt}${yt}<polyline class="tf-line tf-line-fft" points="${pts}"/>`
      + `<text x="${M.l + PLOT_W / 2}" y="${PH - 6}" text-anchor="middle">${c.axis.freq}</text><text transform="translate(12 ${M.t + PLOT_H / 2}) rotate(-90)" text-anchor="middle">${c.axis.amp}</text></svg>`;
  }

  function readoutMarkup(c, result) {
    const Tf = Core(); const { params } = result;
    const rows = [5, 10, 20, 30].map(f => { const r = Tf.resolution(f, params.win, params.cycles);
      return `<tr><th scope="row">${f} ${c.hz}</th><td>${fmt(r.stft.dt)} ${c.sec} / ${fmt(r.stft.df)} ${c.hz}</td><td>${fmt(r.wavelet.dt)} ${c.sec} / ${fmt(r.wavelet.df)} ${c.hz}</td></tr>`; }).join('');
    return `<table class="tf-table"><thead><tr>${c.readHead.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table><p class="tf-note">${c.readNote}</p>`;
  }

  function partsMarkup(lang, result) {
    const c = copy[lang] || copy.zh;
    return { time: timeChart(c, result), fft: fftChart(c, result), stft: mapMarkup(c, 'stft', result), wav: mapMarkup(c, 'wavelet', result), readout: readoutMarkup(c, result) };
  }

  function controlMarkup(c, key, limits, value, unit) {
    return `<div class="hhsa-control"><label for="tf-${key}">${c[key]}</label><input id="tf-${key}" data-tf="${key}" type="range" min="${limits[0]}" max="${limits[1]}" step="${limits[2]}" value="${value}"><output id="tf-${key}-out" for="tf-${key}">${value}${unit ? ` ${unit}` : ''}</output></div>`;
  }

  function buildTfMarkup(lang = 'zh', input = {}) {
    const c = copy[lang] || copy.zh; const Tf = Core(); const params = Tf.normalizeParams(input); const result = Tf.analyze(params); const p = partsMarkup(lang, result);
    const buttons = c.signals.map(([id, label]) => `<button type="button" data-tf-signal="${id}" aria-pressed="${id === params.signal}">${label}</button>`).join('');
    return `<div class="page-shell experiment-page hhsa-page tf-page"><a class="back-link" href="#/lab">${c.back}</a>
      <header class="experiment-header"><p class="eyebrow">${c.eyebrow}</p><h1>${c.title}</h1><p>${c.lead}</p></header>
      <p class="demo-caveat">⚠️ ${c.caveat}</p>
      <section class="hhsa-controls" aria-labelledby="tf-controls-title"><h2 id="tf-controls-title">${c.controlsTitle}</h2>
        <div class="hhsa-presets" role="group" aria-label="${c.signalTitle}"><span>${c.signalTitle}</span>${buttons}</div>
        ${controlMarkup(c, 'win', Tf.LIMITS.win, params.win, c.sec)}${controlMarkup(c, 'cycles', Tf.LIMITS.cycles, params.cycles, c.cyc)}${controlMarkup(c, 'noise', Tf.LIMITS.noise, params.noise, '')}
      </section>
      <section class="hhsa-figure"><h2>${c.signalTitle2}</h2><p>${c.signalLead}</p><div id="tf-time">${p.time}</div></section>
      <section class="hhsa-figure"><h2>${c.fftTitle}</h2><p>${c.fftLead}</p><div id="tf-fft">${p.fft}</div></section>
      <section class="hhsa-figure"><h2>${c.stftTitle}</h2><p>${c.stftLead}</p><div id="tf-stft">${p.stft}</div></section>
      <section class="hhsa-figure"><h2>${c.wavTitle}</h2><p>${c.wavLead}</p><div id="tf-wav">${p.wav}</div><p class="tf-note">${c.mapNote}</p></section>
      <section class="hhsa-readout-wrap"><h2>${c.readTitle}</h2><div id="tf-readout">${p.readout}</div></section>
      <section class="hhsa-claims"><div><h2>${c.canTitle}</h2><ul>${c.can.map(i => `<li>${i}</li>`).join('')}</ul></div><div><h2>${c.cannotTitle}</h2><ul>${c.cannot.map(i => `<li>${i}</li>`).join('')}</ul></div></section>
      <section class="hhsa-reading"><h2>${c.readingTitle}</h2><ul><li><a href="#/post/fft-wavelet-eeg-time-frequency">${c.readingPost}</a></li>${c.refs.map(r => `<li>${r}</li>`).join('')}</ul></section>
      <aside class="experiment-privacy"><strong>${lang === 'zh' ? '資料隱私' : 'Data privacy'}</strong><p>${c.privacy}</p></aside></div>`;
  }

  // Colour map: paper-white to deep teal, linear in amplitude so brightness is directly comparable.
  function drawMap(canvas, map, max) {
    const rows = map.length; const cols = map[0].length;
    canvas.width = cols; canvas.height = rows;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const img = ctx.createImageData(cols, rows);
    const lo = [250, 247, 240]; const hi = [14, 78, 96];
    for (let r = 0; r < rows; r += 1) {
      for (let col = 0; col < cols; col += 1) {
        const v = Math.min(1, map[rows - 1 - r][col] / max); const k = (r * cols + col) * 4;
        img.data[k] = lo[0] + (hi[0] - lo[0]) * v; img.data[k + 1] = lo[1] + (hi[1] - lo[1]) * v; img.data[k + 2] = lo[2] + (hi[2] - lo[2]) * v; img.data[k + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function paintCanvases(container, result) {
    if (!container.querySelector) return;
    container.querySelectorAll('canvas[data-tf-map]').forEach(canvas => drawMap(canvas, canvas.dataset.tfMap === 'stft' ? result.stft : result.wavelet, result.max));
  }

  function cleanup() { if (teardown) teardown(); teardown = null; }

  function renderTfCompare(container, lang = 'zh') {
    cleanup();
    const Tf = Core(); let params = Tf.normalizeParams({}); let frame = null;
    container.innerHTML = buildTfMarkup(lang, params);
    const c = copy[lang] || copy.zh;
    const paint = () => {
      frame = null; const result = Tf.analyze(params); const p = partsMarkup(lang, result);
      const set = (id, html) => { const node = container.querySelector(id); if (node) node.innerHTML = html; };
      set('#tf-time', p.time); set('#tf-fft', p.fft); set('#tf-stft', p.stft); set('#tf-wav', p.wav); set('#tf-readout', p.readout);
      paintCanvases(container, result);
    };
    const schedule = () => { if (frame === null) frame = (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : fn => setTimeout(fn, 0))(paint); };
    const sync = () => {
      for (const [key, unit] of [['win', c.sec], ['cycles', c.cyc], ['noise', '']]) {
        const input = container.querySelector(`#tf-${key}`); const out = container.querySelector(`#tf-${key}-out`);
        if (input) input.value = params[key]; if (out) out.textContent = `${params[key]}${unit ? ` ${unit}` : ''}`;
      }
      container.querySelectorAll('[data-tf-signal]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tfSignal === params.signal)));
    };
    const onInput = event => {
      const key = event.target && event.target.dataset && event.target.dataset.tf; if (!key) return;
      params = Tf.normalizeParams({ ...params, [key]: Number(event.target.value) }); sync(); schedule();
    };
    const onClick = event => {
      const b = event.target.closest && event.target.closest('[data-tf-signal]'); if (!b) return;
      params = Tf.normalizeParams({ ...params, signal: b.dataset.tfSignal }); sync(); schedule();
    };
    container.addEventListener('input', onInput); container.addEventListener('click', onClick);
    teardown = () => { container.removeEventListener('input', onInput); container.removeEventListener('click', onClick); if (frame !== null && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame); };
    paintCanvases(container, Tf.analyze(params));
  }

  return { copy, partsMarkup, buildTfMarkup, drawMap, renderTfCompare, cleanup };
});
