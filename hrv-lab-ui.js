(function exposeHrvLabUI(root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HrvLabUI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createHrvLabUIApi(root) {
  const Core = () => (typeof require === 'function' ? require('./hrv-lab.js') : root.HrvLab);
  let teardown = null;

  const REFS = [
    'Billman, G. E. (2013). The LF/HF ratio does not accurately measure cardiac sympatho-vagal balance. <em>Frontiers in Physiology, 4</em>, Article 26. <a href="https://doi.org/10.3389/fphys.2013.00026" target="_blank" rel="noopener">https://doi.org/10.3389/fphys.2013.00026</a>',
    'Brennan, M., Palaniswami, M., & Kamen, P. (2001). Do existing measures of Poincaré plot geometry reflect nonlinear features of heart rate variability? <em>IEEE Transactions on Biomedical Engineering, 48</em>(11), 1342–1347. <a href="https://doi.org/10.1109/10.959330" target="_blank" rel="noopener">https://doi.org/10.1109/10.959330</a>',
    'Laborde, S., Mosley, E., & Thayer, J. F. (2017). Heart rate variability and cardiac vagal tone in psychophysiological research: Recommendations for experiment planning, data analysis, and data reporting. <em>Frontiers in Psychology, 8</em>, Article 213. <a href="https://doi.org/10.3389/fpsyg.2017.00213" target="_blank" rel="noopener">https://doi.org/10.3389/fpsyg.2017.00213</a>',
    'Lehrer, P. M., & Gevirtz, R. (2014). Heart rate variability biofeedback: How and why does it work? <em>Frontiers in Psychology, 5</em>, Article 756. <a href="https://doi.org/10.3389/fpsyg.2014.00756" target="_blank" rel="noopener">https://doi.org/10.3389/fpsyg.2014.00756</a>',
    'Quigley, K. S., Gianaros, P. J., Norman, G. J., Jennings, J. R., Berntson, G. G., & de Geus, E. J. C. (2024). Publication guidelines for human heart rate and heart rate variability studies in psychophysiology—Part 1: Physiological underpinnings and foundations of measurement. <em>Psychophysiology, 61</em>(9), e14604. <a href="https://doi.org/10.1111/psyp.14604" target="_blank" rel="noopener">https://doi.org/10.1111/psyp.14604</a>',
    'Task Force of the European Society of Cardiology and the North American Society of Pacing and Electrophysiology. (1996). Heart rate variability: Standards of measurement, physiological interpretation, and clinical use. <em>European Heart Journal, 17</em>(3), 354–381. <a href="https://doi.org/10.1093/oxfordjournals.eurheartj.a014868" target="_blank" rel="noopener">https://doi.org/10.1093/oxfordjournals.eurheartj.a014868</a>'
  ];

  const PRESETS = {
    natural: { hr: 65, breath: 15, rsa: 40, slow: 10, noise: 8, artifact: 'none', correct: false },
    slow: { hr: 65, breath: 6, rsa: 60, slow: 10, noise: 8, artifact: 'none', correct: false },
    missed: { hr: 65, breath: 15, rsa: 40, slow: 10, noise: 8, artifact: 'missed', correct: false },
    fixed: { hr: 65, breath: 15, rsa: 40, slow: 10, noise: 8, artifact: 'missed', correct: true }
  };

  const copy = {
    zh: {
      back: '← 返回互動實驗室', eyebrow: 'Signal intuition · 08',
      title: 'HRV 指標怎麼來？<br>一串心跳間期，三種看法',
      lead: '用一段模擬的 5 分鐘心跳間期，看 SDNN、RMSSD、頻譜功率與 Poincaré 圖怎麼從同一串數字算出來，以及呼吸與錯誤的間期如何改變它們。',
      caveat: '模擬示意：間期由簡單公式加固定亂數產生，不是任何人的真實資料，也沒有正常值或判斷標準，不能用來評估自己的健康或自律神經。偽影校正只用一條簡單規則，不等於研究用軟體的方法。',
      tryTitle: '先試這四個情境', tryLead: '按鈕會一次設好參數，看完下方四張圖的變化，再自己拉滑桿。',
      presets: [['natural', '自然呼吸（基準）', '每分鐘 15 次呼吸，呼吸帶動的起伏出現在 0.25 Hz，也就是高頻（HF）帶，HF 功率遠大於 LF。'],
        ['slow', '慢呼吸：6 次／分', '呼吸掉到 0.1 Hz，起伏改落在低頻（LF）帶，LF/HF 暴增；RMSSD 反而下降，因為相鄰兩拍的差變小。這裡手動把起伏幅度加大（慢呼吸常讓幅度變大，Lehrer & Gevirtz, 2014），本示範不會自動模擬。'],
        ['missed', '3 次漏偵測（未校正）', '偵測器漏掉三次心跳，兩個間期併成一個。SDNN、RMSSD 與頻譜功率都大幅膨脹，Poincaré 圖出現遠離主體的點。'],
        ['fixed', '同上，開啟校正', '簡單規則找出並取代那三筆，指標幾乎回到基準。真實資料的門檻取捨沒這麼單純。']],
      controlsTitle: '調整參數', hr: '平均心率', breath: '呼吸頻率', rsa: '呼吸帶動的起伏幅度', slow: '0.1 Hz 慢節律幅度', noise: '隨機雜訊 SD',
      units: { hr: '次/分', breath: '次/分', rsa: 'ms', slow: 'ms', noise: 'ms' },
      artifactTitle: '偽影', artifacts: [['none', '無'], ['missed', '漏偵測 ×3'], ['ectopic', '早期搏動 ×3']], correct: '自動校正（簡單規則）',
      slowNote: '0.1 Hz 慢節律類似血壓反射帶來的緩慢起伏；呼吸調到 6 次／分時兩者頻率重疊。',
      tachoTitle: '1. 心跳間期序列', tachoLead: '每個點是一次心跳到下一次心跳的間隔（RR，毫秒）。呼吸讓它一起一落。圖只畫前 60 秒；所有指標都用完整 5 分鐘計算。',
      legend: { raw: '原始間期', used: '用於計算的間期', art: '加入的偽影', fix: '被校正取代' },
      statusClean: n => `共 ${n} 個間期，沒有加入偽影。`, statusArt: n => `共 ${n} 個間期；含偽影，未校正，下方指標會被拉歪。`, statusFix: (n, k) => `共 ${n} 個間期；校正規則找到並取代了 ${k} 筆。`,
      timeTitle: '2. 時域：把間期當成一堆數字', timeLead: '有的指標只看整體分散程度，有的只看相鄰兩拍的差。',
      stats: [['hr', '平均心率', '次/分', '60000 ÷ 平均 RR。'], ['sdnn', 'SDNN', 'ms', '所有間期的標準差，反映整段記錄的總變異，會隨記錄長度改變。'],
        ['rmssd', 'RMSSD', 'ms', '相鄰間期差的均方根，偏重拍與拍之間的快速變化。'], ['pnn50', 'pNN50', '%', '相鄰間期差超過 50 ms 的比例。']],
      freqTitle: '3. 頻域：這些起伏的節奏有多快？', freqLead: '把間期內插成等間隔序列、去掉趨勢後做頻譜。曲線愈高，代表那個節奏的功率愈大；底色是慣用的 LF（0.04–0.15 Hz）與 HF（0.15–0.40 Hz）。',
      freqHead: ['項目', '範圍', '數值'], lfRow: 'LF 功率', hfRow: 'HF 功率', ratioRow: 'LF/HF', peakRow: '頻譜主峰', peakText: (hz, bpm) => `${hz} Hz，相當於每分鐘 ${bpm} 次`,
      freqNote: '主峰會跟著呼吸頻率走：把呼吸調到 6 次／分，主峰就移進 LF 帶。所以 LF/HF 不能直接解讀成「交感／副交感平衡」（Billman, 2013）。',
      poincTitle: '4. Poincaré 圖：這一拍對下一拍', poincLead: '橫軸是一個間期，縱軸是下一個間期。橢圓短軸 SD1 反映拍間的快速變化（約等於 RMSSD ÷ √2），長軸 SD2 反映較慢的變化（Brennan et al., 2001）。',
      poincStats: ['SD1', 'SD2'], axis: { time: '時間 (秒)', rr: 'RR 間期 (ms)', freq: '頻率 (Hz)', psd: '功率 (ms²/Hz)', rrn: 'RRₙ (ms)', rrn1: 'RRₙ₊₁ (ms)' },
      alt: { tacho: '心跳間期序列圖，橫軸時間（秒），縱軸 RR 間期（毫秒）', spec: '頻譜圖，橫軸頻率（赫茲），縱軸功率譜密度，LF 與 HF 頻帶以底色標示', poinc: 'Poincaré 圖，橫軸為一個 RR 間期，縱軸為下一個 RR 間期，橢圓標示 SD1 與 SD2' },
      bandLf: 'LF', bandHf: 'HF',
      canTitle: '可以說的', cannotTitle: '不能說的',
      can: ['同一串間期可以用三種方式讀：整體分散（SDNN）、拍間變化（RMSSD、SD1）、起伏的節奏（頻譜）。', '呼吸頻率會直接改變 HF 與 LF 的分布，也會改變 RMSSD，所以記錄時要控制或報告呼吸（Laborde et al., 2017）。', '只要幾個錯誤的間期，指標就會嚴重失真，所以先檢查與校正間期，再計算指標。'],
      cannot: ['這是模擬，數值不代表任何人，也沒有「正常範圍」。', '沒有模擬姿勢、年齡、情緒、血壓反射等真實因素；0.1 Hz 慢節律只是固定幅度的正弦波。', '簡單校正規則不是研究用演算法；真實的偽影（尤其是光學式脈搏訊號）更難處理。', 'LF/HF 不是交感／副交感平衡的測量，本示範也不判斷任何生理狀態。'],
      readingTitle: '延伸閱讀', readingPosts: [['hrv-learning-map', 'HRV 學習地圖'], ['hrv-bbi-rri-ibi-nni', '從一次心跳開始：BBI、RRI、IBI 與 NNI'], ['hrv-dvc-preprocessing-imputation', 'HRV 前處理與插補']],
      refsTitle: '參考文獻（APA 7th）', privacy: '所有計算都在你的瀏覽器中進行，沒有任何資料被上傳，也沒有使用任何真實受試者的資料。',
      peakNone: '–'
    },
    en: {
      back: '← Back to the Interactive Lab', eyebrow: 'Signal intuition · 08',
      title: 'Where do HRV numbers come from?<br>One interval series, three views',
      lead: 'Using a simulated five-minute series of beat-to-beat intervals, see how SDNN, RMSSD, spectral power and the Poincaré plot are all computed from the same numbers, and how breathing and wrong intervals change them.',
      caveat: 'A simulated illustration: the intervals come from a simple formula plus a fixed random seed. They are nobody’s real data, there are no norms or cut-offs, and the page cannot assess your health or autonomic function. The artifact correction is one simple rule, not the method of research software.',
      tryTitle: 'Start with these four situations', tryLead: 'Each button sets the parameters at once. Watch the four figures below change, then drag the sliders yourself.',
      presets: [['natural', 'Natural breathing (baseline)', 'Fifteen breaths a minute puts the breathing-linked swing at 0.25 Hz, inside the high-frequency (HF) band, so HF power far exceeds LF.'],
        ['slow', 'Slow breathing: 6 per minute', 'Breathing drops to 0.1 Hz, so the swing lands in the low-frequency (LF) band and LF/HF explodes. RMSSD actually falls because neighbouring beats differ less. The swing is enlarged by hand here (slow breathing often enlarges it; Lehrer & Gevirtz, 2014); the demo does not simulate that by itself.'],
        ['missed', '3 missed beats (uncorrected)', 'The detector misses three beats, so two intervals merge into one. SDNN, RMSSD and spectral power balloon, and the Poincaré plot gains points far from the main cloud.'],
        ['fixed', 'Same, correction on', 'The simple rule finds and replaces those three intervals and the numbers return close to baseline. Real data make the threshold trade-off less tidy.']],
      controlsTitle: 'Adjust the parameters', hr: 'Mean heart rate', breath: 'Breathing rate', rsa: 'Breathing-linked swing amplitude', slow: '0.1 Hz slow rhythm amplitude', noise: 'Random noise SD',
      units: { hr: 'bpm', breath: '/min', rsa: 'ms', slow: 'ms', noise: 'ms' },
      artifactTitle: 'Artifacts', artifacts: [['none', 'None'], ['missed', 'Missed beats ×3'], ['ectopic', 'Premature beats ×3']], correct: 'Auto-correct (simple rule)',
      slowNote: 'The 0.1 Hz slow rhythm stands in for the slow swing driven by blood-pressure regulation; at 6 breaths a minute the two share a frequency.',
      tachoTitle: '1. The interval series', tachoLead: 'Each dot is the time from one heartbeat to the next (RR, milliseconds). Breathing makes it rise and fall. Only the first 60 s are drawn; every metric uses the full five minutes.',
      legend: { raw: 'Raw intervals', used: 'Intervals used for the metrics', art: 'Inserted artifact', fix: 'Replaced by correction' },
      statusClean: n => `${n} intervals, no artifacts inserted.`, statusArt: n => `${n} intervals; artifacts present and uncorrected, so the metrics below are distorted.`, statusFix: (n, k) => `${n} intervals; the correction rule found and replaced ${k}.`,
      timeTitle: '2. Time domain: the intervals as a pile of numbers', timeLead: 'Some metrics look only at the overall spread, others only at the difference between neighbouring beats.',
      stats: [['hr', 'Mean heart rate', 'bpm', '60000 ÷ mean RR.'], ['sdnn', 'SDNN', 'ms', 'Standard deviation of all intervals: the total variability of the record, which changes with record length.'],
        ['rmssd', 'RMSSD', 'ms', 'Root mean square of differences between neighbouring intervals; it emphasises fast beat-to-beat change.'], ['pnn50', 'pNN50', '%', 'Share of neighbouring differences larger than 50 ms.']],
      freqTitle: '3. Frequency domain: how fast are those swings?', freqLead: 'The intervals are interpolated to an even grid, detrended and turned into a spectrum. A taller curve means more power at that rhythm; shading marks the conventional LF (0.04–0.15 Hz) and HF (0.15–0.40 Hz) bands.',
      freqHead: ['Item', 'Range', 'Value'], lfRow: 'LF power', hfRow: 'HF power', ratioRow: 'LF/HF', peakRow: 'Spectral peak', peakText: (hz, bpm) => `${hz} Hz, equal to ${bpm} breaths per minute`,
      freqNote: 'The peak follows the breathing rate: set breathing to 6 per minute and the peak moves into the LF band. That is why LF/HF cannot be read directly as “sympathovagal balance” (Billman, 2013).',
      poincTitle: '4. Poincaré plot: this beat against the next', poincLead: 'The horizontal axis is one interval, the vertical axis the next. The short axis of the ellipse, SD1, reflects fast beat-to-beat change (about RMSSD ÷ √2); the long axis, SD2, reflects slower change (Brennan et al., 2001).',
      poincStats: ['SD1', 'SD2'], axis: { time: 'Time (s)', rr: 'RR interval (ms)', freq: 'Frequency (Hz)', psd: 'Power (ms²/Hz)', rrn: 'RRₙ (ms)', rrn1: 'RRₙ₊₁ (ms)' },
      alt: { tacho: 'Interval series: time in seconds on the horizontal axis, RR interval in milliseconds on the vertical axis', spec: 'Spectrum: frequency in hertz on the horizontal axis, power spectral density on the vertical axis, LF and HF bands shaded', poinc: 'Poincaré plot: one RR interval against the next, with an ellipse showing SD1 and SD2' },
      bandLf: 'LF', bandHf: 'HF',
      canTitle: 'What you can say', cannotTitle: 'What you cannot say',
      can: ['One interval series can be read three ways: overall spread (SDNN), beat-to-beat change (RMSSD, SD1) and the rhythm of the swings (spectrum).', 'Breathing rate reshuffles HF and LF and also changes RMSSD, so breathing has to be controlled or reported (Laborde et al., 2017).', 'A handful of wrong intervals is enough to distort every metric, so check and correct the intervals before computing anything.'],
      cannot: ['This is a simulation: the numbers represent nobody and there is no “normal range”.', 'Posture, age, emotion, baroreflex dynamics and other real factors are not simulated; the 0.1 Hz rhythm is just a fixed-amplitude sine.', 'The simple correction rule is not a research algorithm; real artifacts, especially in optical pulse signals, are harder.', 'LF/HF does not measure sympathovagal balance, and this demo makes no claim about any physiological state.'],
      readingTitle: 'Further reading', readingPosts: [['hrv-learning-map', 'HRV learning map'], ['hrv-bbi-rri-ibi-nni', 'From one heartbeat: BBI, RRI, IBI and NNI'], ['hrv-dvc-preprocessing-imputation', 'HRV preprocessing and imputation']],
      refsTitle: 'References (APA 7th)', privacy: 'All calculation happens in your browser. Nothing is uploaded, and no real participant data are used.',
      peakNone: '–'
    }
  };

  const fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d) : '–');
  const fmtK = v => (Math.abs(v) >= 1000 ? `${fmt(v / 1000, v % 1000 === 0 ? 0 : 1)}k` : fmt(v, 0));
  const PW = 640; const PH = 250; const M = { l: 58, r: 14, t: 12, b: 40 };
  const PLOT_W = PW - M.l - M.r; const PLOT_H = PH - M.t - M.b;

  function niceAxis(lo, hi, maxTicks = 5) {
    const raw = Math.max(hi - lo, 1e-6);
    const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000].find(s => raw / s <= maxTicks) || raw;
    const a = Math.floor(lo / step) * step; const b = Math.ceil(hi / step) * step; const ticks = [];
    for (let v = a; v <= b + step / 2; v += step) ticks.push(Number(v.toFixed(6)));
    return { lo: a, hi: b, ticks };
  }
  const cumulative = rr => { let t = 0; return rr.map(v => (t += v / 1000)); };

  function tachoChart(c, r) {
    const T = 60; const vis = (times, vals) => vals.map((v, i) => [times[i], v]).filter(p => p[0] <= T);
    const raw = vis(r.rawTimes, r.raw); const used = vis(r.times, r.rr);
    const all = raw.concat(used).map(p => p[1]); const ax = niceAxis(Math.min(...all) - 20, Math.max(...all) + 20, 5);
    const X = t => M.l + (t / T) * PLOT_W; const Y = v => M.t + (1 - (v - ax.lo) / (ax.hi - ax.lo)) * PLOT_H;
    const xt = [0, 10, 20, 30, 40, 50, 60].map(v => `<line class="hh-grid" x1="${X(v)}" x2="${X(v)}" y1="${M.t}" y2="${M.t + PLOT_H}"/><text x="${X(v)}" y="${PH - M.b + 15}" text-anchor="middle">${v}</text>`).join('');
    const yt = ax.ticks.map(v => `<line class="hh-grid" x1="${M.l}" x2="${PW - M.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${M.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${v}</text>`).join('');
    const line = pts => pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    const art = r.injected.filter(i => r.rawTimes[i] <= T).map(i => `<circle class="hrv-art" cx="${X(r.rawTimes[i]).toFixed(1)}" cy="${Y(r.raw[i]).toFixed(1)}" r="4.5"/>`).join('');
    const fix = r.flagged.filter(i => r.times[i] <= T).map(i => `<circle class="hrv-fix" cx="${X(r.times[i]).toFixed(1)}" cy="${Y(r.rr[i]).toFixed(1)}" r="6.5"/>`).join('');
    const dots = used.map(p => `<circle class="hrv-beat" cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="1.9"/>`).join('');
    return `<svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${c.alt.tacho}" class="hhsa-chart"><title>${c.alt.tacho}</title>${xt}${yt}<polyline class="hrv-raw" points="${line(raw)}"/><polyline class="tf-line" points="${line(used)}"/>${dots}${art}${fix}`
      + `<text x="${M.l + PLOT_W / 2}" y="${PH - 6}" text-anchor="middle">${c.axis.time}</text><text transform="translate(13 ${M.t + PLOT_H / 2}) rotate(-90)" text-anchor="middle">${c.axis.rr}</text></svg>`;
  }

  function spectrumChart(c, r) {
    const { freqs, psd } = r.spectrum; const ax = niceAxis(0, Math.max(...psd) * 1.05, 4);
    const X = f => M.l + (f / 0.5) * PLOT_W; const Y = v => M.t + (1 - v / ax.hi) * PLOT_H; const B = Core().BANDS;
    const band = (b, cls, label) => `<rect class="${cls}" x="${X(b[0])}" y="${M.t}" width="${X(b[1]) - X(b[0])}" height="${PLOT_H}"/><text class="hrv-band-label" x="${(X(b[0]) + X(b[1])) / 2}" y="${M.t + 14}" text-anchor="middle">${label}</text>`;
    const xt = [0, 0.1, 0.2, 0.3, 0.4, 0.5].map(v => `<line class="hh-grid" x1="${X(v)}" x2="${X(v)}" y1="${M.t}" y2="${M.t + PLOT_H}"/><text x="${X(v)}" y="${PH - M.b + 15}" text-anchor="${v === 0.5 ? 'end' : 'middle'}">${v}</text>`).join('');
    const yt = ax.ticks.map(v => `<line class="hh-grid" x1="${M.l}" x2="${PW - M.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${M.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${fmtK(v)}</text>`).join('');
    const pts = freqs.map((f, i) => `${X(f).toFixed(1)},${Y(psd[i]).toFixed(1)}`).join(' ');
    return `<svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${c.alt.spec}" class="hhsa-chart"><title>${c.alt.spec}</title>${band(B.lf, 'hrv-band-lf', c.bandLf)}${band(B.hf, 'hrv-band-hf', c.bandHf)}${xt}${yt}<polyline class="tf-line tf-line-fft" points="${pts}"/>`
      + `<text x="${M.l + PLOT_W / 2}" y="${PH - 6}" text-anchor="middle">${c.axis.freq}</text><text transform="translate(13 ${M.t + PLOT_H / 2}) rotate(-90)" text-anchor="middle">${c.axis.psd}</text></svg>`;
  }

  function poincareChart(c, r) {
    const P = r.poincare; const SZ = 300; const Mq = { l: 60, r: 16, t: 14, b: 44 }; const W = Mq.l + SZ + Mq.r; const H = Mq.t + SZ + Mq.b;
    const all = P.x.concat(P.y); const ax = niceAxis(Math.min(...all) - 20, Math.max(...all) + 20, 5); const k = SZ / (ax.hi - ax.lo);
    const X = v => Mq.l + (v - ax.lo) * k; const Y = v => Mq.t + SZ - (v - ax.lo) * k;
    const grid = ax.ticks.map(v => `<line class="hh-grid" x1="${X(v)}" x2="${X(v)}" y1="${Mq.t}" y2="${Mq.t + SZ}"/><text x="${X(v)}" y="${H - Mq.b + 15}" text-anchor="middle">${v}</text><line class="hh-grid" x1="${Mq.l}" x2="${Mq.l + SZ}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${Mq.l - 6}" y="${Y(v) + 3.5}" text-anchor="end">${v}</text>`).join('');
    const pts = P.x.map((v, i) => `<circle class="hrv-dot" cx="${X(v).toFixed(1)}" cy="${Y(P.y[i]).toFixed(1)}" r="2.3"/>`).join('');
    const cx = X(P.center); const cy = Y(P.center);
    const ell = `<ellipse class="hrv-ellipse" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(P.sd2 * k).toFixed(1)}" ry="${(P.sd1 * k).toFixed(1)}" transform="rotate(-45 ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${c.alt.poinc}" class="hhsa-chart hrv-poincare-svg"><title>${c.alt.poinc}</title>${grid}<line class="hrv-identity" x1="${X(ax.lo)}" y1="${Y(ax.lo)}" x2="${X(ax.hi)}" y2="${Y(ax.hi)}"/>${pts}${ell}`
      + `<text x="${Mq.l + SZ / 2}" y="${H - 6}" text-anchor="middle">${c.axis.rrn}</text><text transform="translate(13 ${Mq.t + SZ / 2}) rotate(-90)" text-anchor="middle">${c.axis.rrn1}</text></svg>`;
  }

  function statsMarkup(c, r) {
    const v = { hr: fmt(r.time.meanHR, 1), sdnn: fmt(r.time.sdnn, 1), rmssd: fmt(r.time.rmssd, 1), pnn50: fmt(r.time.pnn50, 1) };
    return `<div class="hrv-stats">${c.stats.map(([id, name, unit, note]) => `<div class="hrv-stat"><span class="hrv-stat-label">${name}</span><strong>${v[id]}<small> ${unit}</small></strong><span class="hrv-stat-note">${note}</span></div>`).join('')}</div>`;
  }

  function freqMarkup(c, r) {
    const s = r.spectrum; const B = Core().BANDS; const bpm = Math.round(s.peakHz * 60);
    const rows = [[c.lfRow, `${B.lf[0]}–${B.lf[1]} Hz`, `${fmt(s.lf, 0)} ms²`], [c.hfRow, `${B.hf[0]}–${B.hf[1]} Hz`, `${fmt(s.hf, 0)} ms²`], [c.ratioRow, '–', fmt(s.lfhf, 2)], [c.peakRow, '–', c.peakText(fmt(s.peakHz, 2), bpm)]];
    return `<table class="tf-table"><thead><tr>${c.freqHead.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('')}</tbody></table><p class="tf-note">${c.freqNote}</p>`;
  }

  function poincStatsMarkup(c, r) {
    return `<div class="hrv-stats hrv-stats-two">${[[c.poincStats[0], r.poincare.sd1], [c.poincStats[1], r.poincare.sd2]].map(([n, v]) => `<div class="hrv-stat"><span class="hrv-stat-label">${n}</span><strong>${fmt(v, 1)}<small> ms</small></strong></div>`).join('')}</div>`;
  }

  function statusText(c, r) {
    const n = r.rr.length;
    if (r.params.correct) return c.statusFix(n, r.flagged.length);
    return r.params.artifact === 'none' ? c.statusClean(n) : c.statusArt(n);
  }

  function partsMarkup(lang, r) {
    const c = copy[lang] || copy.zh;
    return { tacho: tachoChart(c, r), status: statusText(c, r), stats: statsMarkup(c, r), spec: spectrumChart(c, r), freq: freqMarkup(c, r), poinc: poincareChart(c, r), poincStats: poincStatsMarkup(c, r) };
  }

  function controlMarkup(c, key, limits, value) {
    const unit = c.units[key];
    return `<div class="hhsa-control"><label for="hrv-${key}">${c[key]}</label><input id="hrv-${key}" data-hrv="${key}" type="range" min="${limits[0]}" max="${limits[1]}" step="${limits[2]}" value="${value}"><output id="hrv-${key}-out" for="hrv-${key}">${value} ${unit}</output></div>`;
  }

  function buildHrvMarkup(lang = 'zh', input = {}) {
    const c = copy[lang] || copy.zh; const H = Core(); const params = H.normalizeParams(input); const r = H.analyze(params); const p = partsMarkup(lang, r);
    const presets = c.presets.map(([id, label, text]) => `<div class="hrv-preset"><button type="button" data-hrv-preset="${id}">${label}</button><p>${text}</p></div>`).join('');
    const arts = c.artifacts.map(([id, label]) => `<button type="button" data-hrv-artifact="${id}" aria-pressed="${id === params.artifact}">${label}</button>`).join('');
    return `<div class="page-shell experiment-page hhsa-page tf-page hrv-page"><a class="back-link" href="#/lab">${c.back}</a>
      <header class="experiment-header"><p class="eyebrow">${c.eyebrow}</p><h1>${c.title}</h1><p>${c.lead}</p></header>
      <p class="demo-caveat">⚠️ ${c.caveat}</p>
      <section class="hrv-try" aria-labelledby="hrv-try-title"><h2 id="hrv-try-title">${c.tryTitle}</h2><p>${c.tryLead}</p><div class="hrv-preset-grid">${presets}</div></section>
      <section class="hhsa-controls" aria-labelledby="hrv-controls-title"><h2 id="hrv-controls-title">${c.controlsTitle}</h2>
        ${controlMarkup(c, 'hr', H.LIMITS.hr, params.hr)}${controlMarkup(c, 'breath', H.LIMITS.breath, params.breath)}${controlMarkup(c, 'rsa', H.LIMITS.rsa, params.rsa)}${controlMarkup(c, 'slow', H.LIMITS.slow, params.slow)}${controlMarkup(c, 'noise', H.LIMITS.noise, params.noise)}
        <p class="tf-note">${c.slowNote}</p>
        <div class="hhsa-presets" role="group" aria-label="${c.artifactTitle}"><span>${c.artifactTitle}</span>${arts}<button type="button" data-hrv-correct aria-pressed="${params.correct}">${c.correct}</button></div>
      </section>
      <section class="hhsa-figure"><h2>${c.tachoTitle}</h2><p>${c.tachoLead}</p><div id="hrv-tacho">${p.tacho}</div>
        <ul class="hhsa-legend"><li><i class="hh-key hrv-key-raw"></i>${c.legend.raw}</li><li><i class="hh-key"></i>${c.legend.used}</li><li><i class="hh-key hh-key-point hrv-key-art"></i>${c.legend.art}</li><li><i class="hh-key hh-key-est hrv-key-fix"></i>${c.legend.fix}</li></ul>
        <p class="tf-note" id="hrv-status" aria-live="polite">${p.status}</p></section>
      <section class="hhsa-figure"><h2>${c.timeTitle}</h2><p>${c.timeLead}</p><div id="hrv-stats">${p.stats}</div></section>
      <section class="hhsa-figure"><h2>${c.freqTitle}</h2><p>${c.freqLead}</p><div id="hrv-spec">${p.spec}</div><div id="hrv-freq">${p.freq}</div></section>
      <section class="hhsa-figure"><h2>${c.poincTitle}</h2><p>${c.poincLead}</p><div class="hrv-poinc-row"><div class="hrv-poincare" id="hrv-poinc">${p.poinc}</div><div id="hrv-poinc-stats">${p.poincStats}</div></div></section>
      <section class="hhsa-claims"><div><h2>${c.canTitle}</h2><ul>${c.can.map(i => `<li>${i}</li>`).join('')}</ul></div><div><h2>${c.cannotTitle}</h2><ul>${c.cannot.map(i => `<li>${i}</li>`).join('')}</ul></div></section>
      <section class="hhsa-reading"><h2>${c.readingTitle}</h2><ul>${c.readingPosts.map(([id, label]) => `<li><a href="#/post/${id}">${label}</a></li>`).join('')}</ul><h3 class="hrv-refs-title">${c.refsTitle}</h3><ul>${REFS.map(x => `<li>${x}</li>`).join('')}</ul></section>
      <aside class="experiment-privacy"><strong>${lang === 'zh' ? '資料隱私' : 'Data privacy'}</strong><p>${c.privacy}</p></aside></div>`;
  }

  function cleanup() { if (teardown) teardown(); teardown = null; }

  function renderHrvLab(container, lang = 'zh') {
    cleanup();
    const H = Core(); let params = H.normalizeParams({}); let frame = null; const c = copy[lang] || copy.zh;
    container.innerHTML = buildHrvMarkup(lang, params);
    const paint = () => {
      frame = null; const p = partsMarkup(lang, H.analyze(params));
      const set = (id, html) => { const node = container.querySelector(id); if (node) node.innerHTML = html; };
      set('#hrv-tacho', p.tacho); set('#hrv-status', p.status); set('#hrv-stats', p.stats); set('#hrv-spec', p.spec); set('#hrv-freq', p.freq); set('#hrv-poinc', p.poinc); set('#hrv-poinc-stats', p.poincStats);
    };
    const schedule = () => { if (frame === null) frame = (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : fn => setTimeout(fn, 0))(paint); };
    const sync = () => {
      for (const key of ['hr', 'breath', 'rsa', 'slow', 'noise']) {
        const input = container.querySelector(`#hrv-${key}`); const out = container.querySelector(`#hrv-${key}-out`);
        if (input) input.value = params[key]; if (out) out.textContent = `${params[key]} ${c.units[key]}`;
      }
      container.querySelectorAll('[data-hrv-artifact]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.hrvArtifact === params.artifact)));
      const corr = container.querySelector('[data-hrv-correct]'); if (corr) corr.setAttribute('aria-pressed', String(params.correct));
    };
    const onInput = event => {
      const key = event.target && event.target.dataset && event.target.dataset.hrv; if (!key) return;
      params = H.normalizeParams({ ...params, [key]: Number(event.target.value) }); sync(); schedule();
    };
    const onClick = event => {
      const el = event.target.closest && event.target.closest('button'); if (!el) return;
      if (el.dataset.hrvPreset) params = H.normalizeParams(PRESETS[el.dataset.hrvPreset]);
      else if (el.dataset.hrvArtifact) params = H.normalizeParams({ ...params, artifact: el.dataset.hrvArtifact });
      else if ('hrvCorrect' in el.dataset) params = H.normalizeParams({ ...params, correct: !params.correct });
      else return;
      sync(); schedule();
    };
    container.addEventListener('input', onInput); container.addEventListener('click', onClick);
    teardown = () => { container.removeEventListener('input', onInput); container.removeEventListener('click', onClick); if (frame !== null && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame); };
  }

  return { copy, PRESETS, REFS, partsMarkup, buildHrvMarkup, renderHrvLab, cleanup, niceAxis };
});
