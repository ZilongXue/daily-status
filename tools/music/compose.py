"""唱片机的六张唱片：谱子写在这里，用 fluidsynth + MuseScore_General（MIT）的真实乐器采样渲染成 mp3。

  apt install fluidsynth musescore-general-soundfont ffmpeg ; pip install mido
  python3 compose.py [曲名 ...]        # 输出到 site/music/*.mp3，不写曲名就全部重做

前四首是原创；canon（帕赫贝尔）和 prelude（巴赫 BWV 846）是公有领域作品，编曲和演奏数据也是这里写的。
音符写成 "音名:拍数"，r = 休止，例如 "C5:1.5 Eb5:.5 r:1"。
"""
import random, subprocess, sys, tempfile
from pathlib import Path
import mido

SF = "/usr/share/sounds/sf3/MuseScore_General.sf3"
OUT = Path(__file__).resolve().parents[2] / "site" / "music"
TPB = 480
PC = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def n(name):
    p, rest = PC[name[0]], name[1:]
    while rest[0] in "#b":
        p += 1 if rest[0] == "#" else -1
        rest = rest[1:]
    return p + 12 * (int(rest) + 1)


def line(s):
    out = []
    for w in s.replace("|", " ").split():
        k, d = w.split(":")
        out.append((None if k == "r" else n(k), float(d)))
    return out


def beats(s, want):
    got = sum(d for _, d in line(s))
    assert abs(got - want) < 1e-6, f"拍数不对：{got} != {want}\n{s}"
    return s


class Song:
    def __init__(self, bpm, seed=1, slow_end=0):
        self.bpm, self.tracks, self.r, self.slow = bpm, [], random.Random(seed), slow_end

    def track(self, program, vol=90, pan=64, reverb=50, drums=False):
        t = {"ch": 9 if drums else [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11][len(self.tracks)], "program": program, "vol": vol, "pan": pan, "rev": reverb, "notes": []}
        self.tracks.append(t)
        return t

    def note(self, t, at, dur, pitch, vel, loose=0.012):
        at = max(0, at + self.r.uniform(-loose, loose))
        t["notes"].append((at, max(0.05, dur), pitch, max(1, min(127, int(vel + self.r.uniform(-5, 5))))))

    def melody(self, t, at, s, vel=70, legato=1.0, shift=0):
        for p, d in line(s):
            if p is not None:
                # 乐句里高一点的音稍微重一点，听起来像在"唱"
                self.note(t, at, d * legato, p + shift, vel + (p - 72) * 0.5)
            at += d
        return at

    def save(self, path):
        m = mido.MidiFile(ticks_per_beat=TPB)
        end = max(a + d for t in self.tracks for a, d, *_ in t["notes"])
        tempo = mido.MidiTrack()
        m.tracks.append(tempo)
        tempo.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(self.bpm), time=0))
        last = 0
        for i in range(self.slow * 2):  # 结尾慢慢放慢
            b = end - self.slow + i / 2
            tk = int(b * TPB)
            tempo.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(self.bpm * (1 - 0.32 * (i + 1) / (self.slow * 2))), time=tk - last))
            last = tk
        for t in self.tracks:
            tr, ch = mido.MidiTrack(), t["ch"]
            m.tracks.append(tr)
            tr.append(mido.Message("program_change", channel=ch, program=t["program"]))
            for c, v in ((7, t["vol"]), (10, t["pan"]), (91, t["rev"]), (93, 0)):
                tr.append(mido.Message("control_change", channel=ch, control=c, value=v))
            ev = []
            for a, d, p, v in t["notes"]:
                ev += [(int(a * TPB), 1, p, v), (int((a + d) * TPB), 0, p, 0)]
            last = 0
            for tk, on, p, v in sorted(ev):
                tr.append(mido.Message("note_on" if on else "note_off", channel=ch, note=p, velocity=v, time=tk - last))
                last = tk
        m.save(path)


def chordset(d):
    return {k: [n(x) for x in v.split()] for k, v in d.items()}


# ------------------------------------------------------------------ 1. 海边的下午：波萨诺瓦（尼龙吉他 + 颤音琴 + 长笛）
def seaside():
    s = Song(118, 1, 4)
    gt, vib, fl, bs, dr = s.track(24, 82, 46, 40), s.track(11, 84, 78, 60), s.track(73, 70, 70, 70), s.track(32, 88, 64, 20), s.track(40, 52, 64, 30, True)
    V = chordset({
        "Fmaj9": "F2 A3 C4 E4 G4", "Dm9": "D2 F3 A3 C4 E4", "Gm9": "G2 Bb3 D4 F4 A4", "C13": "C2 Bb3 D4 E4 A4", "Am7": "A2 G3 C4 E4",
        "D7b9": "D2 F#3 C4 Eb4", "Gm7": "G2 F3 Bb3 D4", "C7": "C2 Bb3 E4 G4", "F69": "F2 A3 D4 G4", "Bbmaj7": "Bb2 A3 D4 F4",
        "Bbm6": "Bb2 G3 Db4 F4", "Abdim": "Ab2 B3 D4 F4"})
    A1 = "Fmaj9 Fmaj9 Dm9 Dm9 Gm9 C13 Am7/D7b9 Gm7/C7".split()
    A2 = "Fmaj9 Fmaj9 Dm9 Dm9 Gm9 C13 F69 F69".split()
    B = "Bbmaj7 Bbm6 Am7 D7b9 Gm7 C7 Am7/Abdim Gm7/C7".split()
    head = "r:.5 C5:.5 D5:.5 E5:1 C5:.5 A4:1 | r:.5 G4:.5 A4:2 r:1 | r:.5 A4:.5 C5:.5 E5:1 D5:.5 C5:1 | r:.5 A4:.5 D5:2 r:1 | r:.5 G4:.5 Bb4:.5 D5:1 F5:.5 D5:1 | r:.5 Bb4:.5 A4:1.5 G4:.5 r:1 |"
    a1 = beats(head + "E5:1.5 C5:.5 Eb5:1 D5:.5 C5:.5 | Bb4:1.5 A4:.5 G4:1 r:1", 32)
    a2 = beats(head + "G4:.5 A4:.5 C5:.5 A4:2.5 | r:4", 32)
    b = beats("F5:1.5 D5:.5 F5:1 A5:1 | G5:1.5 F5:.5 Db5:2 | E5:1.5 C5:.5 E5:1 G5:1 | F#5:1.5 Eb5:.5 C5:2 | D5:1.5 Bb4:.5 D5:1 F5:1 | E5:1.5 D5:.5 Bb4:2 | C5:1 E5:1 D5:1 B4:1 | Bb4:1 D5:1 C5:.5 Bb4:.5 G4:1", 32)
    form = A2[6:] + A2[6:] + A1 + A2 + B + A2 + B + A2 + A2[6:]
    for i, c in enumerate(form):
        at, parts = i * 4, c.split("/")
        last = i >= len(form) - 2
        pick = lambda x: V[parts[0] if x < 2 or len(parts) == 1 else parts[1]]
        if last and i == len(form) - 1:
            for k, p in enumerate(V["F69"] + [n("C5")]):
                s.note(gt, at + k * 0.09, 4, p + (12 if k == 0 else 0), 58)
            s.note(bs, at, 4, n("F2"), 62)
            continue
        for h in ((0, 1.5, 3) if i % 2 == 0 else (1, 2.5)):
            for k, p in enumerate(pick(h)[1:]):
                s.note(gt, at + h + k * 0.012, 0.95, p, 56 if h else 62)
        r1, r2 = pick(0)[0], pick(2)[0]
        fifth = lambda c, r: r + (6 if c == "Abdim" else 7 if r < n("A2") else -5)
        for o, d, p, v in ((0, 1.4, r1, 78), (1.5, .45, fifth(parts[0], r1), 62), (2, 1.4, r2 if len(parts) > 1 else fifth(parts[0], r1), 74), (3.5, .45, r2, 60)):
            s.note(bs, at + o, d, p, v)
        if i >= 2:
            for e in range(8):
                s.note(dr, at + e / 2, .2, 70, 40 if e % 2 else 27)
            for h in ((0, 1.5, 3) if i % 2 == 0 else (1, 2.5)):
                s.note(dr, at + h, .2, 37, 34)
            for h in (0, 1.5, 2, 3.5):
                s.note(dr, at + h, .2, 36, 32 if h % 2 else 42)
    at = 4 * 4
    for part, who, v in ((a1, vib, 74), (a2, vib, 76), (b, fl, 72), (a2, vib, 76), (b, fl, 74), (a2, vib, 74)):
        s.melody(who, at, part, v, 1.15 if who is vib else .95)
        at += 32
    return s


# ------------------------------------------------------------------ 2. 炉火旁：钢琴圆舞曲，后半段加弦乐
def hearth():
    s = Song(94, 2, 9)
    pn, lh, st = s.track(0, 92, 70, 62), s.track(0, 74, 56, 62), s.track(48, 46, 64, 90)
    V = chordset({"G": "G2 B3 D4", "D/F#": "F#2 A3 D4", "Em": "E2 G3 B3", "Bm": "B2 F#3 D4", "C": "C3 G3 E4", "G/B": "B2 G3 D4", "Am7": "A2 G3 C4", "D7": "D3 A3 C4",
                  "Em/D": "D3 G3 B3", "Am": "A2 A3 C4 E4", "Em/G": "G2 G3 B3 E4", "F#m7b5": "F#2 A3 C4 E4", "B7": "B2 A3 D#4", "Dsus": "D3 G3 C4", "G2": "G2 B3 D4"})
    A = "G D/F# Em Bm C G/B Am7 D7 G D/F# Em Bm C D7 G G".split()
    B = "Em Em/D C G/B Am Em/G F#m7b5 B7 Em Em/D C G/B Am7 Dsus D7 D7".split()
    a = beats("B4:2 D5:1 | A4:3 | G4:2 B4:1 | F#4:3 | E4:1 G4:1 C5:1 | B4:2 G4:1 | A4:2 C5:1 | A4:1 F#4:1 D4:1 | B4:2 D5:1 | A4:2 D5:1 | G5:2 F#5:1 | D5:3 | E5:1 D5:1 C5:1 | A4:1 B4:1 C5:1 | G4:5 r:1", 48)
    a_ = beats("B4:2 D5:1 | A4:2 G4:.5 A4:.5 | G4:2 B4:1 | F#4:2 D5:1 | E5:1 G5:1 C6:1 | B5:2 G5:1 | A5:2 E5:1 | F#5:1 D5:1 C5:1 | B4:2 D5:1 | A4:2 D5:1 | G5:2 F#5:1 | D5:2 B4:1 | E5:1 D5:1 C5:1 | A4:1 B4:1 C5:1 | G4:5 r:1", 48)
    b = beats("G5:2 F#5:1 | E5:2 B4:1 | C5:1 E5:1 G5:1 | D5:3 | C5:2 B4:1 | B4:2 G4:1 | A4:1 C5:1 E5:1 | D#5:3 | G5:2 F#5:1 | E5:2 G5:1 | A5:1 G5:1 E5:1 | D5:2 B4:1 | C5:1 E5:1 A5:1 | G5:3 | F#5:3 | D5:1 C5:1 A4:1", 48)
    form = ["G", "D/F#", "Em", "D7"] + A + B + A + ["C", "D7", "G", "G"]
    for i, c in enumerate(form):
        at, v = i * 3, V[c]
        if i == len(form) - 1:
            break
        if i == len(form) - 2:
            for k, p in enumerate([n("G2"), n("D3"), n("B3"), n("G4"), n("D5"), n("G5")]):
                s.note(lh if k < 3 else pn, at + k * .16, 6, p, 46)
            continue
        s.note(lh, at, 2.9, v[0], 56)
        if 20 <= i < 36:  # 中段左手改成分解
            for k, p in enumerate((v[1], v[2], v[-1] + (12 if len(v) < 4 else 0), v[2])):
                s.note(lh, at + 1 + k * .5, 1.2, p if k != 2 else v[2] + (0 if len(v) > 3 else 0), 40)
        else:
            for o in (1, 2):
                for p in v[1:]:
                    s.note(lh, at + o, .9, p, 42 if o == 1 else 38)
        if i >= 20:
            for p in v[1:]:
                s.note(st, at, 3.05, p, 52, 0)
            s.note(st, at, 3.05, v[0] + (12 if v[0] < n("C3") else 0), 50, 0)
    s.melody(pn, 12, a, 64, 1.05)
    s.melody(pn, 60, b, 70, 1.05)
    s.melody(pn, 108, a_, 66, 1.05)
    s.melody(pn, 156, "E5:1 D5:1 C5:1 A4:1 B4:1 C5:1", 52, 1.05)
    return s


# ------------------------------------------------------------------ 3. 落雪：钢片琴 + 竖琴 + 很轻的弦乐
def snow():
    s = Song(78, 3, 6)
    ce, box, hp, st = s.track(8, 92, 70, 84), s.track(10, 56, 84, 90), s.track(46, 84, 48, 76), s.track(49, 50, 64, 95)
    V = chordset({"Eb": "Eb3 Bb3 D4 G4", "Gm7": "G2 D3 Bb3 F4", "Ab": "Ab2 Eb3 C4 G4", "Bb": "Bb2 F3 D4 F4", "Cm7": "C3 G3 Bb3 Eb4", "Bbsus": "Bb2 F3 Eb4 F4",
                  "Bb/Ab": "Ab2 F3 Bb3 D4", "Fm7": "F2 C3 Ab3 Eb4", "Bb7": "Bb2 F3 Ab3 D4", "Eb7": "Eb3 Bb3 Db4 G4", "Abm6": "Ab2 Eb3 Cb4 F4", "End": "Eb3 Bb3 Eb4 G4"})
    A = ["Eb", "Gm7", "Ab", "Bb", "Cm7", "Gm7", "Ab", "Bbsus/Bb"]
    B1 = ["Ab", "Bb/Ab", "Gm7", "Cm7", "Fm7", "Bb7", "Eb", "Eb7"]
    B2 = ["Ab", "Abm6", "Gm7", "Cm7", "Fm7", "Bb7", "End", "End"]
    a1 = beats("G5:1.5 F5:.5 Bb5:2 | D5:3 r:1 | C5:1 Eb5:1 G5:1.5 F5:.5 | D5:3 F5:1 | Eb5:1.5 G5:.5 C6:2 | Bb5:2 D5:2 | C5:1 Eb5:1 G5:1 C6:1 | Bb5:2 F5:1 D5:1", 32)
    a2 = beats("G5:1.5 F5:.5 Bb5:2 | D6:2 Bb5:1 G5:1 | C6:1.5 Bb5:.5 G5:1 Eb5:1 | F5:3 D5:1 | Eb5:1 G5:1 C6:1.5 D6:.5 | Bb5:3 G5:1 | C5:1 Eb5:1 Bb5:1 G5:1 | F5:2 D5:2", 32)
    b1 = beats("C6:2 Bb5:1 G5:1 | F5:3 D5:1 | Bb5:2 F5:1 D5:1 | G5:3 Eb5:1 | Ab5:1.5 G5:.5 F5:1 C5:1 | D5:1 F5:1 Ab5:1 Bb5:1 | G5:4 | Bb4:1 Db5:1 Eb5:1 G5:1", 32)
    b2 = beats("C6:2 Bb5:1 G5:1 | F5:2 Eb5:1 Cb5:1 | D5:2 F5:1 Bb5:1 | G5:3 Eb5:1 | C5:1 Eb5:1 Ab5:2 | G5:1 F5:1 D5:2 | Eb5:4 | r:4", 32)
    form = ["Eb", "Ab"] + A + A + B1 + B2 + ["End"]
    for i, c in enumerate(form):
        at, parts = i * 4, c.split("/") if c == "Bbsus/Bb" else [c]
        if i == len(form) - 1:
            for k, p in enumerate("Eb3 Bb3 Eb4 G4 Bb4 Eb5 G5 Bb5 Eb6".split()):
                s.note(hp, at + k * .17, 4, n(p), 54 - k * 2)
            s.note(ce, at + 1.7, 3, n("Eb6"), 44)
            continue
        for e in range(8):
            v = V[parts[0] if e < 4 or len(parts) == 1 else parts[1]]
            s.note(hp, at + e / 2, 1.6, [v[0], v[1], v[2], v[3], v[2] + 12 if v[2] < n("C4") else v[2], v[3], v[2], v[1]][e], 58 if e == 0 else 44)
        if i >= 10:
            for j, pt in enumerate(parts):
                v = V[pt]
                for p in v[1:] + [v[0] + 12]:
                    s.note(st, at + j * 2, 4.05 / len(parts), p, 50, 0)
    at = 8
    for k, part in enumerate((a1, a2, b1, b2)):
        s.melody(ce, at, part, 72, 1.3)
        if k in (1, 3):
            s.melody(box, at, part, 54, 1.3, 12)
        at += 32
    return s


# ------------------------------------------------------------------ 4. 晚安，小岛：吉他分解和弦 + 电钢琴
def goodnight():
    s = Song(70, 4, 6)
    gt, ep, pd = s.track(24, 92, 48, 56), s.track(4, 86, 76, 70), s.track(89, 34, 64, 90)
    V = chordset({"C": "C3 G3 C4 E4", "G/B": "B2 G3 B3 D4", "Am7": "A2 G3 C4 E4", "Em7": "E2 G3 B3 D4", "F": "F2 A3 C4 F4", "C/E": "E2 G3 C4 E4", "Dm7": "D3 A3 C4 F4", "G": "G2 G3 B3 D4", "Am": "A2 A3 C4 E4", "Am/C": "C3 A3 C4 E4"})
    A1 = "C G/B Am7 Em7 F C/E Dm7 G".split()
    A2 = "C G/B Am7 Em7 F G C C".split()
    B = "Am Em7 F C Dm7 Am/C F G".split()
    a1 = beats("E5:2 G5:1 E5:1 | D5:3 r:1 | C5:2 E5:1 C5:1 | B4:3 r:1 | A4:1 C5:1 F5:1.5 E5:.5 | E5:2 C5:2 | D5:1.5 E5:.5 F5:1 A4:1 | B4:3 r:1", 32)
    a2 = beats("E5:2 G5:1 C6:1 | B5:2 G5:1 D5:1 | C5:1 E5:1 A5:2 | G5:3 r:1 | F5:1.5 E5:.5 C5:1 A4:1 | B4:1 D5:1 G5:1 F5:1 | E5:4 | r:4", 32)
    b = beats("A5:2 G5:1 E5:1 | G5:3 r:1 | F5:1.5 G5:.5 A5:1 C5:1 | E5:3 r:1 | D5:1 F5:1 A5:1 G5:1 | E5:2 C5:2 | A4:1 C5:1 F5:1 E5:1 | D5:3 r:1", 32)
    form = ["C", "F"] + A1 + A2 + B + A2 + ["C"]
    for i, c in enumerate(form):
        at, v = i * 4, V[c]
        if i == len(form) - 1:
            for k, p in enumerate("C3 G3 C4 E4 G4 C5".split()):
                s.note(gt, at + k * .15, 4, n(p), 50)
            s.note(ep, at + 1, 3, n("E5"), 44)
            continue
        for e, k in enumerate((0, 2, 1, 3, 2, 3, 1, 2)):
            s.note(gt, at + e / 2, 1.9 if k == 0 else 1.1, v[k], 68 if e == 0 else 50 + (4 if k == 3 else 0))
        if i >= 10:
            for p in v[1:]:
                s.note(pd, at, 4.1, p, 48, 0)
    for k, part in enumerate((a1, a2, b, a2)):
        s.melody(ep, 8 + k * 32, part, 66, 1.05)
    return s


# ------------------------------------------------------------------ 5. 卡农（帕赫贝尔）：三个声部隔 8 拍依次进来，换成钢琴、吉他、钢片琴
def canon():
    s = Song(60, 5, 5)
    v1, v2, v3, bs, hp = s.track(0, 84, 64, 60), s.track(24, 84, 40, 56), s.track(8, 70, 88, 76), s.track(32, 78, 64, 30), s.track(46, 64, 58, 70)
    eq = lambda notes, d: " ".join(f"{x}:{d}" for x in notes.split())
    fast = lambda row: " ".join(f"{x}:{d}" for x, d in zip(row.split(), [.25, .125, .125, .25, .125, .125] + [.125] * 8))
    vs = [
        eq("F#5 E5 D5 C#5 B4 A4 B4 C#5", 1),
        eq("D5 C#5 B4 A4 G4 F#4 G4 E4", 1),
        eq("D5 F#5 A5 G5 F#5 D5 F#5 E5 D5 B4 D5 A5 G5 B5 A5 G5", .5),
        eq("F#5 D5 E5 C#6 D6 F#6 A6 A5 B5 G5 A5 F#5 D5 D6", .5) + " D6:.75 C#6:.25",
        eq("D6 C#6 D6 D5 C#5 A5 E5 F#5 D5 D6 C#6 B5 C#6 F#6 A6 B6 G6 F#6 E6 G6 F#6 E6 D6 C#6 B5 A5 G5 F#5 E5 G5 F#5 E5", .25),
        eq("D5 E5 F#5 G5 A5 E5 A5 G5 F#5 B5 A5 G5 A5 G5 F#5 E5 D5 B4 B5 C#6 D6 C#6 B5 A5 G5 F#5 E5 B5 A5 B5 A5 G5", .25),
        " ".join(map(fast, ("A5 F#5 G5 A5 F#5 G5 A5 A4 B4 C#5 D5 E5 F#5 G5", "F#5 D5 E5 F#5 F#4 G4 A4 B4 A4 G4 A4 F#4 G4 A4",
                            "G4 B4 A4 G4 F#4 E4 F#4 E4 D4 E4 F#4 G4 A4 B4", "G4 B4 A4 B4 C#5 D5 A4 B4 C#5 D5 E5 F#5 G5 A5"))),
        vs0 := eq("F#5 E5 D5 C#5 B4 A4 B4 C#5", 1),
    ]
    for v in vs:
        beats(v, 8)
    ground = "D3 A2 B2 F#2 G2 D2 G2 A2".split()
    chord = ["A3 D4 F#4", "A3 C#4 E4", "B3 D4 F#4", "A3 C#4 F#4", "G3 B3 D4", "A3 D4 F#4", "G3 B3 D4", "A3 C#4 E4"]
    blocks = 1 + len(vs) + 2
    for b in range(blocks):
        for i in range(8):
            s.note(bs, b * 8 + i, .95, n(ground[i]), 62)
            for k, p in enumerate(chord[i].split()):
                s.note(hp, b * 8 + i + k * .25, 1, n(p), 40)
    for who, delay, sh, vel in ((v1, 1, 0, 62), (v2, 2, -12, 64), (v3, 3, 0, 52)):
        for i, v in enumerate(vs):
            s.melody(who, (delay + i) * 8, v, vel, 1.1, sh)
    end = blocks * 8
    for k, p in enumerate("D2 A2 D3 F#3 A3 D4 F#4 A4 D5".split()):
        s.note(hp if k % 2 else v2, end + k * .11, 4, n(p), 50)
    s.note(bs, end, 4, n("D2"), 60)
    s.note(v1, end, 4, n("D5"), 54)
    s.note(v3, end + 1, 3, n("D6"), 42)
    return s


# ------------------------------------------------------------------ 6. C 大调前奏曲（巴赫 BWV 846）：一架钢琴
def prelude():
    s = Song(68, 6, 6)
    pn = s.track(0, 96, 62, 66)
    bars = """C4 E4 G4 C5 E5|C4 D4 A4 D5 F5|B3 D4 G4 D5 F5|C4 E4 G4 C5 E5|C4 E4 A4 E5 A5|C4 D4 F#4 A4 D5|B3 D4 G4 D5 G5|B3 C4 E4 G4 C5|A3 C4 E4 G4 C5
|D3 A3 D4 F#4 C5|G3 B3 D4 G4 B4|G3 Bb3 E4 G4 C#5|F3 A3 D4 A4 D5|F3 Ab3 D4 F4 B4|E3 G3 C4 G4 C5|E3 F3 A3 C4 F4|D3 F3 A3 C4 F4|G2 D3 G3 B3 F4|C3 E3 G3 C4 E4
|C3 G3 Bb3 C4 E4|F2 F3 A3 C4 E4|F#2 C3 A3 C4 Eb4|Ab2 F3 B3 C4 D4|G2 F3 G3 B3 D4|G2 E3 G3 C4 E4|G2 D3 G3 C4 F4|G2 D3 G3 B3 F4|G2 Eb3 A3 C4 F#4|G2 E3 G3 C4 G4
|G2 D3 G3 C4 F4|G2 D3 G3 B3 F4|C2 C3 G3 Bb3 E4""".replace("\n", "").split("|")
    assert len(bars) == 32
    # 力度跟着和声走：第 5–7 小节、第 22–29 小节往上推，其余收着
    dyn = [0, 2, 3, 0, 8, 7, 5, 2, 0, 3, 2, 6, 3, 5, 1, -2, -1, 1, -1, 2, 3, 7, 8, 7, 8, 9, 10, 12, 10, 7, 5, 3]
    for i, b in enumerate(bars):
        c = [n(x) for x in b.split()]
        for half in (0, 2):
            at, v = i * 4 + half, 52 + dyn[i] - (3 if half else 0)
            s.note(pn, at, 2, c[0], v + 4)
            s.note(pn, at + .25, 1.75, c[1], v - 2)
            for k, j in enumerate((2, 3, 4, 2, 3, 4)):
                s.note(pn, at + .5 + k * .25, .5, c[j], v + (3 if j == 4 else -3))
    for i, row in enumerate(("C2 C3 F3 A3 C4 F4 C4 A3 C4 A3 F3 A3 F3 D3 F3 D3", "C2 B2 G3 B3 D4 F4 D4 B3 D4 B3 G3 B3 D3 F3 E3 D3")):
        for k, x in enumerate(row.split()):
            s.note(pn, (32 + i) * 4 + k * .25, 4 - k * .25 if k < 2 else .6, n(x), 52 - i * 5 - k * .5)
    for x in "C2 C3 E4 G4 C5".split():
        s.note(pn, 34 * 4, 4, n(x), 44)
    return s


SONGS = {f.__name__: f for f in (seaside, hearth, snow, goodnight, canon, prelude)}

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for name in sys.argv[1:] or SONGS:
        with tempfile.TemporaryDirectory() as tmp:
            mid, wav = f"{tmp}/a.mid", f"{tmp}/a.wav"
            SONGS[name]().save(mid)
            subprocess.run(["fluidsynth", "-ni", "-q", "-g", "0.7", "-r", "44100", "-o", "synth.reverb.room-size=0.55", "-o", "synth.reverb.level=0.6", "-o", "synth.chorus.active=0", "-F", wav, SF, mid], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            # 去掉低频轰鸣，高频收一点（像唱片），六首拉到一样响，尾巴的空白剪掉
            af = "highpass=f=45,lowpass=f=12500,equalizer=f=3200:t=q:w=1:g=-1.5,loudnorm=I=-19:TP=-3.5:LRA=9,areverse,silenceremove=start_periods=1:start_threshold=-58dB,afade=t=in:d=1.2,areverse"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", af, "-ar", "32000", "-c:a", "libmp3lame", "-b:a", "64k", "-map_metadata", "-1", str(OUT / f"{name}.mp3")], check=True)
        d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size", "-of", "csv=p=0", str(OUT / f"{name}.mp3")], capture_output=True, text=True).stdout.strip()
        print(name, d)
