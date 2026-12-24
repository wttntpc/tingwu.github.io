#!/usr/bin/env python3
"""Precompute the data for the "HHSA step by step" teaching demo (hhsa-steps.js / hhsa-steps-ui.js).

Run from the repository root:   python tools/make-hhsa-demo-data.py
Writes hhsa-demo-data.json (a few tens of KB). Needs numpy and scipy only.

What this is: a deliberately small, readable implementation of the two-layer idea behind Holo-Hilbert spectral
analysis (Huang et al., 2016): (1) empirical mode decomposition (EMD) of the signal into intrinsic mode functions
(IMFs); (2) Hilbert instantaneous amplitude and frequency of each IMF; (3) a second EMD (ensemble version, fixed seed) of each IMF's
amplitude envelope, giving amplitude-modulation (AM) components; (4) a carrier-frequency x AM-frequency map.
What it is NOT: the published HHSA toolbox. It uses plain sifting in layer 1, a basic ensemble in layer 2 (no CEEMDAN, no mode-mixing
treatment beyond that, no significance testing) and runs only on the clean synthetic signal below, so it shows the logic of
the method, not the performance of any real analysis. The code is written from scratch; no code from another
project is used.

Synthetic signal (fs = 128 Hz, 16 s):
    x(t) = [1 + 0.6 cos(2 pi * 1 t)] cos(2 pi * 10 t)  +  0.5 [1 + 0.5 cos(2 pi * 3 t)] cos(2 pi * 25 t)  +  noise
i.e. a 10 Hz carrier whose amplitude rises and falls at 1 Hz, plus a 25 Hz carrier modulated at 3 Hz.
"""
import json
import pathlib

import numpy as np
from scipy.interpolate import CubicSpline
from scipy.signal import argrelextrema, hilbert, medfilt

FS = 128
DURATION = 16
SEED = 20261224
ROOT = pathlib.Path(__file__).resolve().parent.parent
TRIM = int(0.75 * FS)  # seconds of each end ignored in the maps (Hilbert and spline end effects)


def make_signal():
    t = np.arange(DURATION * FS) / FS
    rng = np.random.default_rng(SEED)
    x = ((1 + 0.6 * np.cos(2 * np.pi * 1 * t)) * np.cos(2 * np.pi * 10 * t)
         + 0.5 * (1 + 0.5 * np.cos(2 * np.pi * 3 * t)) * np.cos(2 * np.pi * 25 * t)
         + 0.05 * rng.standard_normal(t.size))
    return t, x


def _envelope(x, idx):
    """Cubic-spline envelope through the extrema at `idx`, with the ends extended by mirroring."""
    n = x.size
    left = idx[:2][::-1]
    right = idx[-2:][::-1]
    xs = np.concatenate([-left, idx, 2 * (n - 1) - right])
    ys = np.concatenate([x[left], x[idx], x[right]])
    return CubicSpline(xs, ys)(np.arange(n))


def sift(x, max_iter=60, sd_stop=0.2):
    h = x.copy()
    for _ in range(max_iter):
        mx = argrelextrema(h, np.greater)[0]
        mn = argrelextrema(h, np.less)[0]
        if mx.size < 3 or mn.size < 3:
            return None
        mean = 0.5 * (_envelope(h, mx) + _envelope(h, mn))
        new = h - mean
        sd = np.sum((h - new) ** 2) / (np.sum(h ** 2) + 1e-12)
        h = new
        if sd < sd_stop * 0.05:
            break
    return h


def emd(x, max_imfs=6):
    imfs, residual = [], x.copy()
    for _ in range(max_imfs):
        imf = sift(residual)
        if imf is None:
            break
        imfs.append(imf)
        residual = residual - imf
    return np.array(imfs), residual


def inst_amp_freq(c):
    z = hilbert(c)
    amp = np.abs(z)
    phase = np.unwrap(np.angle(z))
    freq = np.gradient(phase) * FS / (2 * np.pi)
    return amp, medfilt(freq, 2 * int(FS / 8) + 1)


def eemd(x, trials=40, ratio=0.2, max_imfs=5, seed=1):
    """Ensemble EMD: average the IMFs of many noise-perturbed copies (fixed seed) to calm mode mixing."""
    rng = np.random.default_rng(seed)
    sd = x.std()
    acc = np.zeros((max_imfs, x.size))
    cnt = np.zeros(max_imfs)
    for _ in range(trials):
        imfs, _ = emd(x + ratio * sd * rng.standard_normal(x.size), max_imfs=max_imfs)
        for j, imf in enumerate(imfs):
            acc[j] += imf
            cnt[j] += 1
    return acc / np.maximum(cnt, 1)[:, None]


def dominant_freq(v):
    w = np.hanning(v.size)
    spec = np.abs(np.fft.rfft((v - v.mean()) * w))
    f = np.fft.rfftfreq(v.size, 1 / FS)
    return float(f[np.argmax(spec[1:]) + 1])


def holo_map(x, fc_edges, fam_edges):
    """Two-layer analysis. Layer 2 components are kept only if they hold at least ~4 cycles in the record
    (fAM >= 4 / duration) and are slower than half the carrier (a modulation cannot outrun its carrier)."""
    imfs, _ = emd(x)
    grid = np.zeros((len(fam_edges) - 1, len(fc_edges) - 1))
    count = np.zeros_like(grid)
    detail = []
    for i, imf in enumerate(imfs):
        amp, fc = inst_amp_freq(imf)
        fc_med = float(np.median(fc[TRIM:-TRIM]))
        if not (1 < fc_med < 45):
            continue
        record = {'imf': i, 'fc': fc_med, 'amp': amp, 'am': []}
        for j, c in enumerate(eemd(amp - amp.mean())):
            fdom = dominant_freq(c)
            if fdom < 4 / DURATION or fdom >= 0.5 * fc_med:
                continue
            a2, fam = inst_amp_freq(c)
            a2, fam, fc2 = a2[TRIM:-TRIM], fam[TRIM:-TRIM], fc[TRIM:-TRIM]
            ok = (fam > fam_edges[0]) & (fam < fam_edges[-1]) & (fc2 > fc_edges[0]) & (fc2 < fc_edges[-1])
            xi = np.digitize(fc2[ok], fc_edges) - 1
            yi = np.digitize(fam[ok], fam_edges) - 1
            np.add.at(grid, (yi, xi), a2[ok])
            np.add.at(count, (yi, xi), 1)
            record['am'].append({'j': j, 'fam': fdom, 'imf_c': c})
        detail.append(record)
    return grid / max(count.sum(), 1), detail, imfs


def rnd(a, d=3):
    return [round(float(v), d) for v in a]


def main():
    t, x = make_signal()
    fc_edges = np.arange(1, 40.01, 0.5)
    fam_edges = np.arange(0.0, 8.01, 0.2)
    grid, detail, imfs = holo_map(x, fc_edges, fam_edges)

    # FFT amplitude spectrum for the comparison panel (Hann window, amplitude corrected)
    w = np.hanning(x.size)
    spec = 2 * np.abs(np.fft.rfft(x * w)) / w.sum()
    f = np.fft.rfftfreq(x.size, 1 / FS)
    keep = f <= 40

    step = 2  # keep every 2nd sample for plotting (64 Hz is plenty for the shapes shown)
    tt = t[::step]
    main_imfs = [d for d in detail]
    out = {
        'meta': {
            'fs': FS, 'duration': DURATION, 'seed': SEED, 'trim': TRIM / FS,
            'truth': {'carriers': [10, 25], 'am': [1, 3]},
            'note': 'Synthetic signal; simplified two-layer EMD + Hilbert pipeline; see tools/make-hhsa-demo-data.py'
        },
        't': rnd(tt, 3),
        'signal': rnd(x[::step]),
        'imfs': [{'index': r['imf'], 'fc': round(r['fc'], 2), 'values': rnd(imfs[r['imf']][::step])} for r in main_imfs],
        'envelopes': [{'index': r['imf'], 'values': rnd(r['amp'][::step])} for r in main_imfs],
        'amComponents': [{'imf': r['imf'], 'j': a['j'], 'fam': round(a['fam'], 2), 'values': rnd(a['imf_c'][::step])}
                         for r in main_imfs for a in r['am']],
        'fft': {'freqs': rnd(f[keep], 3), 'amp': rnd(spec[keep], 4)},
        'holo': {
            'fc': rnd(0.5 * (fc_edges[:-1] + fc_edges[1:]), 2),
            'fam': rnd(0.5 * (fam_edges[:-1] + fam_edges[1:]), 2),
            'grid': [rnd(row, 4) for row in grid]
        }
    }
    path = ROOT / 'hhsa-demo-data.json'
    path.write_text(json.dumps(out, separators=(',', ':')), encoding='utf-8')
    print('wrote', path.name, round(path.stat().st_size / 1024, 1), 'KB')
    for r in main_imfs:
        print('IMF', r['imf'], 'carrier ~%.2f Hz' % r['fc'], '| AM components (Hz):', [round(a['fam'], 2) for a in r['am'][:3]])
    peak = np.unravel_index(np.argmax(grid), grid.shape)
    print('strongest cell: fc=%.1f Hz, fAM=%.1f Hz' % (out['holo']['fc'][peak[1]], out['holo']['fam'][peak[0]]))


if __name__ == '__main__':
    main()
