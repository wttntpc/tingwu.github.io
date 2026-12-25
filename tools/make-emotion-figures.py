"""Draw the concept figures of the emotion series (assets/*.svg).

Run from the repository root:  python tools/make-emotion-figures.py
Every curve comes from a formula. The figures illustrate concepts; they are not research data.
"""
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "assets"
INK, GREY, RED, MUTED, SOFT = "#1e3a5f", "#8a8f98", "#b5532f", "#5b6472", "#c9cdd3"


def save(name, w, h, title, body):
    (OUT / f"{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="t">\n'
        f'<title id="t">{title}</title>\n<rect width="{w}" height="{h}" fill="#fcfaf3"/>\n'
        f'<g font-family="Noto Sans TC, Microsoft JhengHei, sans-serif" font-size="17" fill="{INK}">\n' + "\n".join(body) + "\n</g></svg>\n",
        encoding="utf-8")


def text(x, y, s, fill=INK, anchor="middle", bold=False, size=None):
    return (f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" fill="{fill}"' + (' font-weight="700"' if bold else "")
            + (f' font-size="{size}"' if size else "") + f">{s}</text>")


def line(x1, y1, x2, y2, c=INK, w=1.5, dash=""):
    return f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}" stroke="{c}" stroke-width="{w}"' + (f' stroke-dasharray="{dash}"' if dash else "") + "/>"


def curve(f, x0, x1, X, Y, c, dash=""):
    pts = [x0 + (x1 - x0) * k / 200 for k in range(201)]
    d = " ".join(f"{'L' if k else 'M'}{X(p):.1f} {Y(f(p)):.1f}" for k, p in enumerate(pts))
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="3"' + (f' stroke-dasharray="{dash}"' if dash else "") + "/>"


def psychometric(name, head, mid, slope, note):
    logistic = lambda m, s: (lambda x: 1 / (1 + math.exp(-(x - m) / s)))
    X, Y = (lambda x: 58 + x * 2.75), (lambda y: 262 - y * 180)
    b = [text(180, 28, head, bold=True, size=19), text(20, 60, "判為開心（%）", MUTED, "start", size=15),
         line(58, 74, 58, 262), line(58, 262, 333, 262), line(58, Y(.5), 333, Y(.5), SOFT)]
    b += [text(X(v), 283, v, MUTED, size=15) for v in (0, 50, 100)] + [text(50, Y(v / 100) + 5, v, MUTED, "end", size=15) for v in (0, 50, 100)]
    b += [curve(logistic(50, 9), 0, 100, X, Y, GREY, "7 5"), curve(logistic(mid, slope), 0, 100, X, Y, RED),
          f'<circle cx="{X(50):.1f}" cy="{Y(.5):.1f}" r="5.5" fill="{GREY}"/>']
    if mid != 50:
        b.append(f'<circle cx="{X(mid):.1f}" cy="{Y(.5):.1f}" r="5.5" fill="{RED}"/>')
    b += [text(195, 308, "臉的開心成分（%）", size=16), text(195, 336, note, RED, bold=True, size=16)]
    save(name, 360, 350, head, b)


psychometric("psychometric-shift", "平移：傾向改變", 42, 9, "中點由 50% 移到 42%")
psychometric("psychometric-slope", "變平：分辨變差", 50, 20, "中點不變，斜率變緩")

# --- time course of one emotional response
X, Y = (lambda t: 34 + t * 4.2), (lambda y: 262 - y * 175)


def response(tau):
    return lambda t: .08 if t < 15 else (.08 + .87 * math.sin((t - 15) / 12 * math.pi / 2) if t < 27 else .08 + .87 * math.exp(-(t - 27) / tau))


save("emotion-time-course", 480, 330, "情緒反應的時間曲線", [
    text(20, 28, "情緒強度", MUTED, "start"), line(34, 42, 34, 262), line(34, 262, 456, 262), line(34, Y(.08), 456, Y(.08), SOFT, 1.5, "4 4"),
    line(X(15), 60, X(15), 262, SOFT, 1.5, "3 4"), line(X(27), 74, X(27), 262, SOFT, 1.5, "3 4"),
    curve(response(34), 0, 100, X, Y, RED), curve(response(6), 0, 100, X, Y, INK),
    text(X(27), 62, "高峰 peak", bold=True), text(X(48), 150, "恢復較慢", RED, "start", True), text(X(37), 208, "恢復較快", INK, "start", True),
    text(X(7), 238, "基準", MUTED, size=15), text(X(15), 284, "事件", INK), text(X(21) + 34, 284, "上升", MUTED), text(X(66), 284, "恢復時間 recovery →", MUTED),
    text(240, 316, "起點與高峰相同，只有恢復速度不同", MUTED, size=16)])

# --- valence x arousal
C = (240, 208)
words = [(325, 96, "興奮"), (362, 150, "開心"), (155, 96, "緊張"), (118, 150, "害怕"), (118, 282, "難過"), (180, 334, "疲倦、低落"), (325, 334, "平靜"), (362, 282, "放鬆")]
save("affect-circumplex", 480, 430, "效價與喚醒的二維示意圖", [
    f'<circle cx="{C[0]}" cy="{C[1]}" r="172" fill="none" stroke="{SOFT}" stroke-width="1.5"/>', line(50, C[1], 430, C[1]), line(C[0], 34, C[0], 384),
    text(C[0], 24, "激動（高喚醒 high arousal）", MUTED), text(C[0], 410, "平靜（低喚醒 low arousal）", MUTED),
    text(8, C[1] - 10, "不愉快", MUTED, "start"), text(474, C[1] - 10, "愉快", MUTED, "end"), text(400, C[1] + 24, "效價 valence →", MUTED, "end", size=15)]
    + [text(x, y, w, INK, bold=True, size=19) for x, y, w in words])

# --- residual arousal after exercise
X, Y = (lambda t: 34 + t * 4.2), (lambda y: 250 - y * 170)
actual, felt = (lambda t: math.exp(-(t / 48) ** 1.6)), (lambda t: math.exp(-(t / 24) ** 1.8))
save("residual-arousal", 480, 330, "運動後的殘餘激發", [
    f'<rect x="{X(36):.1f}" y="66" width="{X(74) - X(36):.1f}" height="184" fill="#f1d9cc"/>',
    text(20, 28, "激發程度 arousal", MUTED, "start"), line(34, 42, 34, 250), line(34, 250, 456, 250),
    curve(actual, 0, 100, X, Y, RED), curve(felt, 0, 100, X, Y, INK, "7 5"),
    text(X(18), 272, "① 都還激動", size=16), text(X(55), 272, "② 以為恢復了", RED, bold=True, size=16), text(X(88), 272, "③ 都恢復", size=16),
    text(X(43), 104, "身體實際的激發", RED, "start", True), text(X(3), 236, "自己覺得", INK, "start", True),
    text(240, 312, "運動結束後的時間 →", MUTED, size=16)])
