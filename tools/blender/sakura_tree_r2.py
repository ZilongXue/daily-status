"""Bake four cutout cherry bouquets. Run with system Python + Pillow, output dir site/models."""

import math
from pathlib import Path
import random
import sys
from PIL import Image, ImageDraw

rng = random.Random(312)
rand = rng.uniform
tau = math.tau
S = 3
N = 384
atlas = Image.new("RGBA", (2 * N, 2 * N))


def tint(c, k):
    return tuple(min(255, round(ch * k)) for ch in c)


def flower(x, y, r, k):
    # Paint five cupped, notched petals with a blush at the throat.
    phase = rand(0, tau)
    tilt = rand(0.68, 1)
    base = rng.choice([(255, 240, 229), (255, 236, 234), (255, 255, 246), (255, 223, 231)])
    for i in range(5):
        a = phase + i * tau / 5
        c, s = math.cos(a), math.sin(a)
        size = r * rand(0.92, 1.09)

        def xy(u, v):
            return ((x + size * (u * c - v * s)) * S, (y + size * (u * s + v * c) * tilt) * S)

        petal = [
            (0, 0),
            (0.56, -0.36),
            (0.79, -0.34),
            (0.94, -0.22),
            (1, -0.1),
            (0.91, 0),
            (1, 0.1),
            (0.96, 0.22),
            (0.81, 0.35),
            (0.53, 0.37),
        ]
        light = k * (0.99 - 0.038 * s)
        draw.polygon([xy(u, v) for u, v in petal], tint(base, light))
        for j in range(7):
            f = 0.73 - j * 0.08
            col = (255, base[1] - 7 - j * 12, base[2] - 4 - j * 9)
            draw.polygon([xy(u * f, v * f) for u, v in petal], tint(col, light))
        draw.line([xy(0.1, 0), xy(0.35, 0.06)], fill=tint((255, 207, 118), k), width=S)
        draw.ellipse([xy(0.35, 0.06), tuple(t + S * 2 for t in xy(0.35, 0.06))], (255, 242, 161))


for tile in range(4):
    canvas = Image.new("RGBA", (S * N, S * N))
    draw = ImageDraw.Draw(canvas)
    count = [39, 29, 19, 4][tile]
    for j in reversed(range(count)):
        a = 2.4 * j + rand(-0.24, 0.24)
        d = (j / count) ** 0.6 * (0.78 if tile == 3 else 1)
        x, y = 192 + 135 * math.cos(a) * d, 192 + 120 * math.sin(a) * d
        flower(
            x,
            y,
            min(182 - 135 * d, rand(31, 52) * (1.7 if tile == 3 else 1.23 if tile == 2 else 1)),
            rand(0.94, 1.07) * (1 - 0.095 * d),
        )
    canvas = canvas.resize((N, N), Image.Resampling.LANCZOS)
    # Keep mip colours warm all the way into transparent texels.
    rgb = Image.new("RGB", canvas.size, (255, 203, 207))
    rgb.paste(canvas, mask=canvas.getchannel("A"))
    rgb.putalpha(canvas.getchannel("A"))
    atlas.paste(rgb, (tile % 2 * N, tile // 2 * N))

atlas.save(Path(sys.argv[1]) / "sk3_tree.webp", quality=93, exact=True, method=6)
