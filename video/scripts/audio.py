"""Genera la música de fondo (30 s) y el sonido de clic, todo en código.
Uso: python3 scripts/audio.py  -> public/musica.wav, public/clic.wav"""
import numpy as np, wave, os

SR = 48000
DUR = 30.0
BPM = 120
BEAT = 60 / BPM
N = int(SR * DUR)
t = np.arange(N) / SR
rng = np.random.default_rng(7)

def midi(m): return 440 * 2 ** ((m - 69) / 12)

def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc; y[i] = acc
    return y

def env_adsr(n, a, r):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e

def saw(f, tt, detune=0.0):
    ph = (f * (1 + detune)) * tt
    return 2 * (ph - np.floor(ph + 0.5))

L = np.zeros(N); R = np.zeros(N)
def add(sig, start, pan=0.0, gain=1.0):
    s = int(start * SR)
    if s >= N: return
    e = min(N, s + len(sig)); sig = sig[: e - s] * gain
    L[s:e] += sig * (1 - pan)
    R[s:e] += sig * (1 + pan)

# Acordes (2 s cada uno): C, G, Am, F ... ; intro en Am oscuro
CH = {"C": [48, 55, 60, 64, 67], "G": [43, 55, 59, 62, 67], "Am": [45, 57, 60, 64, 69], "F": [41, 53, 60, 65, 69], "Cmaj9": [36, 48, 55, 59, 62, 64, 71]}
prog = ["Am", "Am", "F"] + ["C", "G", "Am", "F"] * 2 + ["C", "G"]  # 5 s de intro + 10 acordes = 25 s
pos = 0.0
for i, c in enumerate(prog):
    dur = [2.0, 2.0, 1.0][i] if i < 3 else 2.0
    n = int(dur * SR) + int(0.6 * SR)
    tt = np.arange(n) / SR
    sig = sum(saw(midi(m), tt, d) for m in CH[c] for d in (-0.004, 0.004)) / (len(CH[c]) * 2)
    cutoff = 700 if pos < 5 else 1500
    sig = lowpass(sig, cutoff) * env_adsr(n, 0.35, 0.6)
    add(sig, pos, gain=0.32)
    pos += dur
# Acorde final del logo (25 s): grande y brillante, decae
n = int(5.0 * SR); tt = np.arange(n) / SR
fin = sum(saw(midi(m), tt, d) for m in CH["Cmaj9"] for d in (-0.005, 0.005)) / 14
fin = lowpass(fin, 2200) * np.exp(-tt / 2.2) * env_adsr(n, 0.02, 1.5)
add(fin, 25.0, gain=0.5)
bell = sum(np.sin(2 * np.pi * midi(m) * tt) * np.exp(-tt / (1.2 + k * 0.3)) for k, m in enumerate([72, 76, 79, 83]))
add(bell * 0.12, 25.0, pan=0.2)

# Bombo suave y hi-hat desde 5 s (entra la demo) hasta 25 s
for b in np.arange(5.0, 25.0, BEAT):
    n = int(0.35 * SR); tt = np.arange(n) / SR
    f = 52 + 90 * np.exp(-tt * 30)
    kick = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
    add(kick, b, gain=0.55)
for b in np.arange(5.0 + BEAT / 2, 25.0, BEAT):
    n = int(0.06 * SR)
    hat = rng.standard_normal(n); hat = hat - lowpass(hat, 6000)
    add(hat * np.exp(-np.arange(n) / SR * 70), b, pan=0.3, gain=0.09)
# Pulso de corcheas tipo "tick" en el gancho (0–5 s): tensión
for b in np.arange(0.5, 5.0, BEAT / 2):
    n = int(0.05 * SR); tt = np.arange(n) / SR
    add(np.sin(2 * np.pi * 1760 * tt) * np.exp(-tt * 90), b, pan=-0.3, gain=0.05)
# Arpegio brillante 10–25 s
arp = [72, 76, 79, 84, 79, 76]
k = 0
for b in np.arange(10.0, 25.0, BEAT / 2):
    n = int(0.4 * SR); tt = np.arange(n) / SR
    add(np.sin(2 * np.pi * midi(arp[k % 6]) * tt) * np.exp(-tt * 7), b, pan=0.4 * (-1) ** k, gain=0.06); k += 1
# Subida (riser) antes del logo 22.5–25 s
n = int(2.5 * SR); tt = np.arange(n) / SR
noise = rng.standard_normal(n); riser = lowpass(noise, 3000) * (tt / 2.5) ** 2
add(riser, 22.5, gain=0.12)

mix = np.stack([L, R], 1)
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.89
fade = np.ones(N); fade[-int(1.5 * SR):] = np.linspace(1, 0, int(1.5 * SR))
mix *= fade[:, None]

def write(path, data):
    data = np.clip(data, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((data * 32767).astype("<i2").tobytes())

here = os.path.join(os.path.dirname(__file__), "..", "public")
write(os.path.join(here, "musica.wav"), mix)
# Clic ligero: transitorio corto + "tic" agudo
n = int(0.08 * SR); tt = np.arange(n) / SR
click = (np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt * 160) * 0.6 + rng.standard_normal(n) * np.exp(-tt * 400) * 0.35)
click = np.stack([click, click], 1) * 0.5
write(os.path.join(here, "clic.wav"), click)
print("ok")
