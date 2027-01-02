"""Build the island's small grayscale foliage atlas with NumPy and Pillow."""

import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

random.seed(178)
R = random.uniform
S = 512
atlas = Image.new("LA", (3 * S, 3 * S), (163, 0))


def leaf(x, y, a, length, width, light, fir=False):
    # Asymmetrical blade with a brighter rolled edge and a fine midrib.
    dx, dy = math.sin(a), math.cos(a)
    w = width * R(0.84, 1.14)
    lean = w * R(-0.5, 0.5)

    def at(t, side=0):
        p = w * side + lean * t * t
        return (x + t * length * dx + p * dy, y + t * length * dy - p * dx)

    coord = np.linspace(0, 1, 18)
    profile = np.sin(coord * math.pi) ** (0.58 if fir else 0.69) * (0.67 + 0.57 * coord)
    rim = [at(t, p) for t, p in zip(coord, profile)] + [at(t, -p) for t, p in zip(coord[::-1], profile[::-1])]
    box = tuple(int(f(v)) + d for f, d in [(min, -10), (max, 11)] for v in zip(*rim))
    m = Image.new("L", (box[2] - box[0], box[3] - box[1]))
    mask = ImageDraw.Draw(m)
    mask.polygon([(x - box[0], y - box[1]) for x, y in rim], fill=255)
    yy, xx = np.mgrid[box[1] : box[3], box[0] : box[2]]
    t = ((xx - x) * dx + (yy - y) * dy) / length
    u = ((xx - x) * dy - (yy - y) * dx - lean * t * t) / w
    val = light + 88 * (t - 0.5) - 15 * np.abs(u) - 14 * np.tanh(10 * u)
    val += 18 * np.exp(-(((u + 0.59) / 0.2) ** 2))
    if not fir:
        val += 24 * np.exp(-240 * u * u) * np.maximum(0, 1 - t)
    tex.paste(
        41,
        (box[0] + 1, box[1] + 5, box[2] + 1, box[3] + 5),
        m.filter(ImageFilter.GaussianBlur(5)).point(lambda p: p * 0.78),
    )
    tex.paste(Image.fromarray(val.clip(0, 255).astype("uint8")), box, m)
    cut.paste(255, box, m)


def spray(kind):
    if kind < 3:
        # Side pairs overlap the leaf below them. Leave scallops and small gaps.
        rows = [(0.87, 5), (0.73, 6), (0.52, 6), (0.33, 6), (0.15, 5), (0.033, 4)]
        for h, n in rows:
            for i in range(n):
                s = (2 * i + 1 - n) / n
                angle = 1.1 * s + R(-0.52, 0.52)
                if kind == 2:
                    angle += 0.26
                x = S * (0.5 + 0.40 * s + R(-0.028, 0.028))
                y = S * (h - 0.152 * abs(s) ** 2 + R(-0.066, 0.056))
                l = S * R(0.24, 0.36)
                x -= l * 0.79 * math.sin(angle)
                y -= l * 0.78 * math.cos(angle)
                leaf(x, y, angle, l, l * (0.306 if kind == 1 else 0.385), R(128, 222) + 16 * abs(s))
    else:
        for h, n in [(0.93, 3), (0.74, 3), (0.55, 3), (0.33, 3), (0.13, 2)]:
            for i in range(n):
                s = (2 * i + 1 - n) / n
                a = s * 0.76 + R(-0.19, 0.19)
                x, y = S * (0.5 + 0.43 * s), S * (h - 0.28 * abs(s) ** 2 + R(-0.065, 0.025))
                for j in (-3, 3, -2, 2, -1, 1, 0):
                    angle = a + 0.201 * j
                    l = S * R(0.27, 0.36)
                    leaf(
                        x - l * math.sin(a),
                        y - l * math.cos(a) - 12 * abs(j),
                        angle,
                        l * (1 - 0.042 * abs(j)),
                        l * 0.135,
                        R(136, 208) + 10 * (3 - abs(j)),
                        True,
                    )


def bark():
    y, x = np.mgrid[:S, :S] / S
    u = x + 0.014 * np.sin(15 * y + 19 * x) + 0.013 * np.sin(y * 6 - 27 * x)
    v = 158 + 22 * np.cos(44 * u) + 11 * np.cos(138 * u + 7 * y) + 7 * np.cos(201 * u)
    for i in range(30):
        s = R(0.018, 0.039)
        d = (u - R(0, 1)) ** 2 / s**2 + ((y - R(0, 1)) / R(0.08, 0.24)) ** 2
        v += np.exp(-d * 2) * 16 - 50 * np.exp(-d * 12)
    tex.paste(Image.fromarray(v.clip(0, 255).astype("uint8")))


for tile in range(9):
    tex = Image.new("L", (S, S), 161)
    cut = Image.new("L", (S, S), 255 if tile >= 5 else 0)
    if tile < 5:
        spray(tile)
        # Keep the silhouette inside the tile, even on the lowest mip levels.
        size = 0.89 if tile < 3 else 0.93
        width = round(size * S)
        x = (S - width) // 2
        inset = Image.new("L", (S, S), 0)
        inset.paste(cut.resize((width, width)), (x, x))
        shade = Image.new("L", (S, S), 167)
        shade.paste(tex.resize((width, width)), (x, x))
        cut, tex = inset, shade
    elif tile == 5:
        bark()
    elif tile == 6:
        for j in range(10, -1, -1):
            for i in range(-2, 21):
                leaf((i + j % 2 * 0.5) * 28, j * 54 - 56, R(-0.24, 0.24), R(69, 85), R(15, 23), R(127, 212))
    elif tile == 7:
        for j in range(6, -1, -1):
            for i in range(-1, 7):
                leaf((i + j % 2 * 0.5) * 92, j * 94 - 103, R(-0.22, 0.22), R(125, 167), 57, R(142, 188))
    atlas.paste(Image.merge("LA", (tex, cut)), (tile % 3 * S, tile // 3 * S))
atlas.resize((576, 576), Image.Resampling.LANCZOS).save(Path("site/models/canopy.webp"), quality=82, method=6)


# Broad leaves. A stem forks into unequal fans, leaving sky between the tips.
random.seed(708)
broad = Image.new("LA", (2 * S, 2 * S), (162, 0))
for tile in range(4):
    tex = Image.new("L", (S, S), 159)
    cut = Image.new("L", (S, S), 255 if tile == 3 else 0)
    if tile == 3:
        for j in range(11, -1, -1):
            for i in range(-2, 14):
                a = 0.65 * math.sin(i * 1.65 + j * 0.75) + R(-0.42, 0.42)
                leaf(i * 44 + R(-25, 25), j * 51 - 93 + R(-28, 28), a, R(70, 132), R(24, 39), R(120, 204))
    else:
        sprays = [
            (0.49, 0.67, R(-0.36, 0.36)),
            (0.26, 0.5, -0.78),
            (0.73, 0.52, 0.87),
            (0.32, 0.31, -1.2),
            (0.65, 0.34, 0.87),
            (0.50, 0.38, 0.22),
            (0.44, 0.23, -0.25),
            (0.35, 0.56, -0.79),
            (0.61, 0.43, 0.67),
            (0.51, 0.31, -0.07),
        ]
        for x, y, angle in sprays:
            x += R(-0.046, 0.046)
            y += R(-0.075, 0.075)
            if tile == 1:
                angle += 0.43
            if tile == 2:
                angle -= 0.4
            size = R(0.172, 0.26)
            for side in [-1, 1, 0]:
                a = angle + side * R(0.72, 1.16)
                l = size * (R(0.68, 0.92) if side else 1)
                leaf(x * S, y * S, a, l * S, l * S * R(0.29, 0.405), R(119, 225))
        cut = cut.filter(ImageFilter.GaussianBlur(1))
        # Fade any stray edges before downsampling.
        y, x = np.mgrid[:S, :S] / S
        mask = np.minimum.reduce([x, y, 1 - x, 1 - y])
        cut = Image.fromarray((np.asarray(cut) * np.clip((mask - 0.035) * 18, 0, 1)).astype("uint8"))
    broad.paste(Image.merge("LA", (tex, cut)), (tile % 2 * S, tile // 2 * S))
broad.resize((384, 384), Image.Resampling.LANCZOS).save(Path("site/models/sprigs.webp"), quality=74, method=6)
