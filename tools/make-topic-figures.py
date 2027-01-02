"""Draw one figure for the entry article of each topic, plus the result panels of the single-workout article.

Run from the repository root:  python tools/make-topic-figures.py
Writes assets/topic-*.svg (Chinese) and assets/topic-*-en.svg (English).
The topic figures illustrate concepts; their curves come from formulas and are not research data.
The workout-* panels plot the published means and SDs in Wu et al. (2026), Tables 3 and 4,
https://doi.org/10.1016/j.actpsy.2026.107484
"""
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "assets"
INK, RED, MUTED, SOFT, BLUE = "#1e3a5f", "#b5532f", "#5b6472", "#c9cdd3", "#dfe7ee"


def save(name, lang, w, h, title, body):
    suffix = "" if lang == 0 else "-en"
    (OUT / f"{name}{suffix}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="t">\n'
        f'<title id="t">{title}</title>\n<rect width="{w}" height="{h}" fill="#fcfaf3"/>\n'
        f'<g font-family="Noto Sans TC, Microsoft JhengHei, sans-serif" font-size="16" fill="{INK}">\n' + "\n".join(body) + "\n</g></svg>\n",
        encoding="utf-8", newline="\n")


def text(x, y, s, fill=INK, anchor="middle", bold=False, size=None):
    return (f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" fill="{fill}"' + (' font-weight="700"' if bold else "")
            + (f' font-size="{size}"' if size else "") + f">{s}</text>")


def line(x1, y1, x2, y2, c=INK, w=1.5, dash=""):
    return f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}" stroke="{c}" stroke-width="{w}"' + (f' stroke-dasharray="{dash}"' if dash else "") + "/>"


def poly(points, c, w=3, dash=""):
    d = " ".join(f"{'L' if k else 'M'}{x:.1f} {y:.1f}" for k, (x, y) in enumerate(points))
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"' + (f' stroke-dasharray="{dash}"' if dash else "") + "/>"


def bar(x, y, w, h, fill, stroke=INK):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="5" fill="{fill}" stroke="{stroke}" stroke-width="1.3"/>'


def emotion_timescale(L):
    """Emotion, mood and symptoms differ in how long they last."""
    T = [("同樣說「心情變好」，問的可能是不同的事", "“Feeling better” can mean different things"),
         ("情緒", "Emotion"), ("由某件事引發、較短暫", "brief, about something"),
         ("心情", "Mood"), ("較久、沒有特定對象", "longer, not about one thing"),
         ("憂鬱、焦慮症狀", "Depressive or anxiety symptoms"), ("長期運動研究常看的結果", "a common outcome of training studies"),
         ("較短", "shorter"), ("持續時間", "How long it lasts"), ("較長", "longer")]
    t = [x[L] for x in T]
    b = [text(240, 32, t[0], bold=True, size=18)]
    for y, x, w, name, note, fill in ((58, 40, 110, t[1], t[2], BLUE), (122, 110, 200, t[3], t[4], BLUE), (186, 200, 240, t[5], t[6], "#f3dfd5")):
        b += [bar(x, y, w, 16, fill, RED if fill != BLUE else INK), text(x, y + 36, name, anchor="start", bold=True) if x < 200 else text(440, y + 36, name, anchor="end", bold=True),
              text(x + (48 if L == 0 else 74 if x == 40 else 52), y + 36, note, MUTED, "start", size=15) if x < 200 else text(440, y + 56, note, MUTED, "end", size=15)]
    b += [line(40, 264, 440, 264), f'<path d="M432 259L441 264L432 269" fill="none" stroke="{INK}" stroke-width="1.5"/>',
          text(40, 286, t[7], MUTED, "start", size=15), text(240, 286, t[8], size=15), text(440, 286, t[9], MUTED, "end", size=15)]
    save("topic-emotion-timescale", L, 480, 302, t[0], b)


def method_resolution(L):
    """Common methods by temporal and spatial resolution (qualitative placement)."""
    T = [("每種方法看得清楚的地方不一樣", "Each method sees some things better than others"), ("空間", "Space"), ("粗", "coarse"), ("細", "fine"),
         ("時間：快", "Time: fast"), ("慢", "slow"), ("行為作業", "Behavior"), ("做得多快、多準", "speed and accuracy"),
         ("EEG", "EEG"), ("毫秒級的變化", "millisecond changes"), ("fMRI", "fMRI"), ("哪些區域參與", "which regions take part"),
         ("HRV", "HRV"), ("身體的自律調節", "autonomic regulation")]
    t = [x[L] for x in T]
    b = [text(240, 32, t[0], bold=True, size=18 if L == 0 else 17), line(60, 54, 60, 270), line(60, 270, 456, 270),
         text(50, 68, t[3], MUTED, "end", size=15), text(50, 268, t[2], MUTED, "end", size=15) if L == 0 else text(52, 290, t[2], MUTED, "end", size=15),
         text(60, 292, t[4], MUTED, "start", size=15), text(456, 292, t[5], MUTED, "end", size=15), text(50, 164, t[1], INK, "end", size=15)]
    for x, y, w, name, note, hot in ((78, 128, 168, t[8], t[9], 0), (264, 66, 182, t[10], t[11], 0), (78, 204, 168, t[6], t[7], 1), (264, 204, 182, t[12], t[13], 1)):
        b += [bar(x, y, w, 54, "#f3dfd5" if hot else BLUE, RED if hot else INK), text(x + w / 2, y + 22, name, bold=True), text(x + w / 2, y + 42, note, MUTED, size=14)]
    save("topic-method-resolution", L, 480, 306, t[0], b)


def eeg_chain(L):
    """From neurons to a number: where the EEG signal can change on the way."""
    T = [("腦波要經過五站，才會變成數字", "An EEG signal passes five stops to become a number"),
         ("大腦皮質", "Cortex"), ("許多神經元同步活動", "many neurons active together"),
         ("腦膜、頭骨與頭皮", "Skull and scalp"), ("訊號變弱、變模糊", "signal gets weaker and blurred"),
         ("電極", "Electrodes"), ("眼動、肌肉也會混進來", "eye and muscle activity mix in"),
         ("放大器與取樣", "Amplifier and sampling"), ("微伏等級，轉成數位訊號", "microvolts become digital values"),
         ("前處理與分析", "Cleaning and analysis"), ("每個選擇都會影響結果", "every choice affects the result")]
    t = [x[L] for x in T]
    b = [text(240, 32, t[0], bold=True, size=18 if L == 0 else 17)]
    for k in range(5):
        y = 54 + k * 54
        amp, noise = (15, 11, 9, 9, 9)[k], (0, 0, 5, 5, 0)[k]
        pts = [(330 + i, y + 21 - amp * math.sin(i / 7.5) * (1 if k == 0 else .8) - noise * math.sin(i * 1.9) * (.5 + .5 * math.sin(i / 11))) for i in range(0, 121)]
        b += [f'<circle cx="40" cy="{y + 21}" r="14" fill="{RED if k == 2 else INK}"/>', text(40, y + 26.5, str(k + 1), "#fcfaf3", bold=True),
              text(66, y + 17, t[1 + 2 * k], anchor="start", bold=True), text(66, y + 37, t[2 + 2 * k], MUTED, "start", size=14)]
        if k == 3:  # sampled points
            b += [f'<circle cx="{x:.1f}" cy="{yy:.1f}" r="1.8" fill="{INK}"/>' for x, yy in pts[::4]]
        else:
            b.append(poly(pts, RED if k == 2 else INK, 2))
        if k < 4:
            b.append(line(40, y + 37, 40, y + 59, SOFT, 2))
    save("topic-eeg-chain", L, 480, 336, t[0], b)


def hrv_intervals(L):
    """An ECG-like trace built from formulas, with three unequal RR intervals."""
    T = [("HRV 看的是「每一次間隔差多少」", "HRV is about how much each interval differs"), ("毫秒", "ms"),
         ("平均心率相同，間隔的變化也可能不同", "The same average heart rate can hide different variation"), ("R 波", "R peak")]
    t = [x[L] for x in T]
    rr = [820, 900, 760]
    peaks = [60]
    for v in rr:
        peaks.append(peaks[-1] + v * .145)
    def wave(x):
        y = 0
        for p in peaks:
            d = x - p
            y += 78 * math.exp(-(d / 2.3) ** 2) - 13 * math.exp(-((d + 6) / 2.2) ** 2) - 18 * math.exp(-((d - 6) / 2.4) ** 2) + 9 * math.exp(-((d + 22) / 6) ** 2) + 17 * math.exp(-((d - 34) / 9) ** 2)
        return y
    b = [text(240, 32, t[0], bold=True, size=18), poly([(20 + i / 2, 170 - wave(20 + i / 2)) for i in range(881)], INK, 2.2), text(60, 76, t[3], MUTED, size=15)]
    for k, v in enumerate(rr):
        x1, x2 = peaks[k], peaks[k + 1]
        b += [line(x1, 196, x1, 222, SOFT), line(x2, 196, x2, 222, SOFT), line(x1 + 3, 209, x2 - 3, 209, RED, 2), text((x1 + x2) / 2, 236, f"{v} {t[1]}", RED, bold=True)]
    b.append(text(240, 270, t[2], MUTED, size=15 if L == 0 else 14))
    save("topic-hrv-intervals", L, 480, 288, t[0], b)


def exercise_response(L):
    """Heart rate rises roughly linearly with intensity; blood lactate rises steeply at higher intensity."""
    T = [("強度增加時，身體的反應不是同步上升", "Body responses do not rise in step with intensity"), ("反應大小", "Response"), ("心率", "Heart rate"),
         ("血乳酸", "Blood lactate"), ("低", "low"), ("運動強度", "Exercise intensity"), ("高", "high")]
    t = [x[L] for x in T]
    X, Y = (lambda v: 50 + 390 * v), (lambda v: 262 - 190 * v)
    hr = [(X(v / 100), Y(.22 + .7 * v / 100)) for v in range(101)]
    la = [(X(v / 100), Y(.07 + .78 * (math.exp(4.6 * v / 100) - 1) / (math.exp(4.6) - 1))) for v in range(101)]
    b = [text(240, 32, t[0], bold=True, size=18 if L == 0 else 17), text(26, 60, t[1], MUTED, "start", size=15), line(50, 70, 50, 262), line(50, 262, 446, 262),
         poly(hr, INK), poly(la, RED), text(190, 128, t[2], INK, bold=True), text(372, 246, t[3], RED, bold=True),
         text(50, 286, t[4], MUTED, "start", size=15), text(245, 286, t[5], size=15), text(440, 286, t[6], MUTED, "end", size=15)]
    save("topic-exercise-response", L, 480, 302, t[0], b)


def workout_panel(name, L, head, unit, lo, hi, ticks, means, sds, sig):
    labels = (("靜坐閱讀", "低強度", "中強度", "高強度"), ("Reading", "Low", "Moderate", "High"))[L]
    Y = lambda v: 250 - 170 * (v - lo) / (hi - lo)
    b = [text(190, 28, head[L], bold=True, size=17), text(16, 56, unit[L], MUTED, "start", size=14), line(58, 72, 58, 250), line(58, 250, 364, 250)]
    for v in ticks:
        b += [line(53, Y(v), 58, Y(v)), text(48, Y(v) + 5, str(v), MUTED, "end", size=14)]
    for k, (m, s) in enumerate(zip(means, sds)):
        x, c = 98 + k * 76, MUTED if k == 0 else RED if k == 2 else INK
        b += [line(x, Y(m - s), x, Y(m + s), c, 2), line(x - 7, Y(m - s), x + 7, Y(m - s), c, 2), line(x - 7, Y(m + s), x + 7, Y(m + s), c, 2),
              f'<circle cx="{x}" cy="{Y(m):.1f}" r="7" fill="{c}"/>', text(x + 12, Y(m) + 5, f"{m:g}", c, "start", bold=True, size=14), text(x, 274, labels[k], size=14)]
        if sig[k]:
            b.append(text(x, Y(m + s) - 5, "*", c, bold=True, size=20))
    save(name, L, 380, 290, head[L], b)


for lang in (0, 1):
    emotion_timescale(lang); method_resolution(lang); eeg_chain(lang); hrv_intervals(lang); exercise_response(lang)
    workout_panel("workout-planning", lang, ("規劃：用最少步數解出的題數", "Planning: solved in fewest moves"), ("題（越高越好）", "Problems (higher is better)"),
                  0, 10, (0, 2, 4, 6, 8, 10), (3.55, 4.72, 5.55, 4.45), (2.03, 2.07, 2.10, 1.97), (0, 1, 1, 0))
    workout_panel("workout-stopping", lang, ("反應抑制：停下動作所需時間", "Inhibition: time needed to stop"), ("毫秒（越低越好）", "ms (lower is better)"),
                  200, 350, (200, 250, 300, 350), (306, 283, 259, 287), (40, 45, 49, 38), (0, 1, 1, 0))
