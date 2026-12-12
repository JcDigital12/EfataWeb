"""Banda sonora completa (30 s), todo en código: música + efectos sincronizados con src/timing.json.
Uso: python3 scripts/audio.py  ->  public/banda.wav"""
import numpy as np, wave, os, json

HERE = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(os.path.join(HERE, "..", "src", "timing.json")))
FPS = 60
SR = 48000
DUR = T["total"] / FPS
N = int(SR * DUR)
BPM = 120
BEAT = 60 / BPM
BEAT_IN = T["music"]["beatIn"] / FPS   # entra el ritmo (demo)
LOGO = T["music"]["logo"] / FPS         # golpe final con el logo
rng = np.random.default_rng(7)

def midi(m): return 440 * 2 ** ((m - 69) / 12)

def lowpass(x, cutoff):
    """Filtro de un polo; cutoff puede ser un número o un arreglo (barrido)."""
    c = np.broadcast_to(np.asarray(cutoff, float), x.shape)
    a = np.exp(-2 * np.pi * c / SR)
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc = (1 - a[i]) * x[i] + a[i] * acc; y[i] = acc
    return y

def env(n, a, r):
    e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr)
    return e

def saw(f, tt, detune=0.0):
    ph = (f * (1 + detune)) * tt
    return 2 * (ph - np.floor(ph + 0.5))

class Bus:
    def __init__(self): self.L = np.zeros(N); self.R = np.zeros(N)
    def add(self, sig, start, pan=0.0, gain=1.0):
        s = int(round(start * SR))
        if s >= N: return
        if s < 0: sig = sig[-s:]; s = 0
        e = min(N, s + len(sig)); sig = sig[: e - s] * gain
        self.L[s:e] += sig * (1 - pan); self.R[s:e] += sig * (1 + pan)

music, sfx = Bus(), Bus()

# ---------------- Música ----------------
CH = {"C": [48, 55, 60, 64, 67], "G": [43, 55, 59, 62, 67], "Am": [45, 57, 60, 64, 69], "F": [41, 53, 60, 65, 69], "Cmaj9": [36, 48, 55, 59, 62, 64, 71]}
ROOT = {"C": 36, "G": 31, "Am": 33, "F": 29}
# intro oscura hasta BEAT_IN; luego C G Am F en bloques de 2 s; el último acorde se estira hasta el logo
blocks = [("Am", 0.0, 2.0), ("Am", 2.0, 2.0), ("F", 4.0, BEAT_IN - 4.0)]
pos = BEAT_IN; seq = ["C", "G", "Am", "F"]; i = 0
while pos < LOGO - 0.01:
    d = min(2.0, LOGO - pos)
    if LOGO - (pos + d) < 1.0: d = LOGO - pos
    blocks.append((seq[i % 4], pos, d)); pos += d; i += 1
# colchón (pad) con "bombeo" al ritmo del bombo
pump = np.ones(N)
tt_all = np.arange(N) / SR
for b in np.arange(BEAT_IN, LOGO, BEAT):
    s = int(b * SR); n = int(0.35 * SR); e = min(N, s + n)
    pump[s:e] *= 1 - 0.45 * np.exp(-np.arange(e - s) / SR * 10)
pad = np.zeros(N)
for c, st, d in blocks:
    n = int((d + 0.6) * SR); tt = np.arange(n) / SR
    sig = sum(saw(midi(m), tt, dt) for m in CH[c] for dt in (-0.004, 0.004)) / (len(CH[c]) * 2)
    cut = np.linspace(500, 900, n) if st < BEAT_IN else np.linspace(1200, 2000, n)
    sig = lowpass(sig, cut) * env(n, 0.3, 0.6)
    s = int(st * SR); e = min(N, s + n); pad[s:e] += sig[: e - s]
    # bajo profundo con la raíz del acorde (desde que entra el ritmo)
    if st >= BEAT_IN - 0.01:
        nb = int(d * SR); tb = np.arange(nb) / SR
        bass = np.sin(2 * np.pi * midi(ROOT[c]) * tb) + 0.3 * np.sin(2 * np.pi * midi(ROOT[c] + 12) * tb)
        music.add(bass * env(nb, 0.01, 0.15), st, gain=0.22)
music.add(pad * pump, 0, gain=0.3)

# acorde final del logo: grande y brillante, con campanas
n = int((DUR - LOGO + 0.2) * SR); tt = np.arange(n) / SR
fin = sum(saw(midi(m), tt, d) for m in CH["Cmaj9"] for d in (-0.005, 0.005)) / 14
fin = lowpass(fin, 2400) * np.exp(-tt / 2.4) * env(n, 0.01, 1.0)
music.add(fin, LOGO, gain=0.55)
bell = sum(np.sin(2 * np.pi * midi(m) * tt) * np.exp(-tt / (1.2 + k * 0.3)) for k, m in enumerate([72, 76, 79, 83, 88]))
music.add(bell * 0.1, LOGO + 0.02, pan=0.2)

# bombo y hi-hat desde BEAT_IN hasta el logo
for b in np.arange(BEAT_IN, LOGO - 0.05, BEAT):
    n = int(0.35 * SR); tt = np.arange(n) / SR
    f = 50 + 95 * np.exp(-tt * 30)
    music.add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9), b, gain=0.6)
for k, b in enumerate(np.arange(BEAT_IN + BEAT / 2, LOGO - 0.05, BEAT / 2)):
    n = int(0.06 * SR); hat = rng.standard_normal(n); hat = hat - lowpass(hat, 6500)
    music.add(hat * np.exp(-np.arange(n) / SR * 70), b, pan=0.3, gain=0.1 if k % 2 == 0 else 0.05)
# palmada suave en los tiempos 2 y 4 desde la mitad
for b in np.arange(BEAT_IN + 5 * BEAT * 4 / 4 + BEAT, LOGO - 0.05, BEAT * 2):
    n = int(0.18 * SR); cl = rng.standard_normal(n); cl = lowpass(cl - lowpass(cl, 900), 5000)
    music.add(cl * np.exp(-np.arange(n) / SR * 22), b, pan=-0.1, gain=0.22)
# pulso "tic" en el gancho: tensión antes de que entre el ritmo
for b in np.arange(0.25, BEAT_IN - 0.1, BEAT / 2):
    n = int(0.05 * SR); tt = np.arange(n) / SR
    music.add(np.sin(2 * np.pi * 1760 * tt) * np.exp(-tt * 90), b, pan=-0.3, gain=0.05)
# arpegio brillante desde los 10 s
arp = [72, 76, 79, 84, 79, 76]
for k, b in enumerate(np.arange(10.0, LOGO - 0.05, BEAT / 2)):
    n = int(0.4 * SR); tt = np.arange(n) / SR
    music.add(np.sin(2 * np.pi * midi(arp[k % 6]) * tt) * np.exp(-tt * 7), b, pan=0.4 * (-1) ** k, gain=0.06)
# subida (riser) los 2.5 s antes del logo
n = int(2.5 * SR); tt = np.arange(n) / SR
riser = lowpass(rng.standard_normal(n), np.linspace(400, 6000, n)) * (tt / 2.5) ** 2
music.add(riser, LOGO - 2.5, gain=0.16)

# ---------------- Efectos ----------------
def fr(x): return x / FPS

def whoosh():
    n = int(0.55 * SR); tt = np.arange(n) / SR
    shape = np.where(tt < 0.25, (tt / 0.25) ** 2, np.exp(-(tt - 0.25) * 9))
    cut = np.where(tt < 0.25, 300 + 4200 * (tt / 0.25) ** 2, 4500 * np.exp(-(tt - 0.25) * 6) + 300)
    sig = lowpass(rng.standard_normal(n), cut)
    sig = sig - lowpass(sig, 150)
    return sig * shape / (np.max(np.abs(sig * shape)) + 1e-9)
W = whoosh()
for x in T["sfx"]["whoosh"]:
    # el punto más alto del whoosh cae justo en el corte (4 cuadros después de la marca)
    sfx.add(W, fr(x + 4) - 0.25, pan=0.0, gain=0.32)

def pop(pitch=1.0):
    n = int(0.09 * SR); tt = np.arange(n) / SR
    f = (520 + 700 * np.exp(-tt * 60)) * pitch
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 45)
for k, x in enumerate(T["sfx"]["pop"]):
    sfx.add(pop(1 + 0.06 * (k % 4)), fr(x), pan=0.15 * (-1) ** k, gain=0.22)

def click():
    n = int(0.08 * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt * 160) * 0.6 + rng.standard_normal(n) * np.exp(-tt * 400) * 0.35
for x in T["sfx"]["click"]:
    sfx.add(click(), fr(x), gain=0.5)

def key():
    n = int(0.04 * SR); tt = np.arange(n) / SR
    s = rng.standard_normal(n); s = s - lowpass(s, 1800)
    return s * np.exp(-tt * 140) + np.sin(2 * np.pi * (1100 + rng.random() * 400) * tt) * np.exp(-tt * 200) * 0.4
for start, dur in T["sfx"]["typing"]:
    t0 = fr(start)
    while t0 < fr(start) + dur:
        sfx.add(key(), t0, pan=(rng.random() - 0.5) * 0.3, gain=0.09 + rng.random() * 0.04)
        t0 += 0.055 + rng.random() * 0.045

# contador: un tic cada vez que suben ~10 visitas, al ritmo del ease-out del número
for x in T["sfx"]["counter"]:
    for k, val in enumerate(range(10, 200, 10)):
        t = 1 - (1 - val / 199) ** (1 / 3)
        n = int(0.03 * SR); tt = np.arange(n) / SR
        tic = np.sin(2 * np.pi * (1400 + k * 40) * tt) * np.exp(-tt * 180)
        sfx.add(tic, fr(x) + t * 1.0, pan=0.1, gain=0.12)

def ding():
    n = int(0.9 * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1568 * tt) + 0.5 * np.sin(2 * np.pi * 2349 * tt) + 0.25 * np.sin(2 * np.pi * 3136 * tt)) * np.exp(-tt * 6) * env(n, 0.003, 0.1)
for k, x in enumerate(T["sfx"]["ding"]):
    sfx.add(ding(), fr(x), pan=(k - 1) * 0.35, gain=0.07)

def impact():
    n = int(2.2 * SR); tt = np.arange(n) / SR
    boom = np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-tt * 12)) / SR) * np.exp(-tt * 2.2)
    hit = lowpass(rng.standard_normal(n), 2500) * np.exp(-tt * 18)
    shimmer = (rng.standard_normal(n) - lowpass(rng.standard_normal(n), 6000)) * np.exp(-tt * 2.5) * 0.15
    return boom * 0.9 + hit * 0.5 + shimmer
for x in T["sfx"]["impact"]:
    sfx.add(impact(), fr(x), gain=0.5)

# ---------------- Mezcla ----------------
M = np.stack([music.L, music.R], 1); S = np.stack([sfx.L, sfx.R], 1)
M /= np.max(np.abs(M)) + 1e-9
mix = M * 0.8 + S
mix = np.tanh(mix * 1.1) / np.tanh(1.1)   # saturación suave para que todo quede "pegado"
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.86
fade = np.ones(N); nf = int(1.2 * SR); fade[-nf:] = np.linspace(1, 0, nf)
mix *= fade[:, None]

def write(path, data):
    data = np.clip(data, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((data * 32767).astype("<i2").tobytes())

out = os.path.join(HERE, "..", "public", "banda.wav")
write(out, mix)
print("ok", out, f"{DUR:.2f}s")
