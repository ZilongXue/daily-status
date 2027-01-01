"""Original, periodic paint and relief. Run from the checkout with NumPy + Pillow."""

from pathlib import Path
import numpy as np
from PIL import Image

SITE = Path(__file__).resolve().parents[2] / "site"
R = np.random.default_rng(119)
N = 256
Y, X = np.mgrid[:N, :N] / N
TAU = np.pi * 2
layers = []


def sat(x):
    return np.clip(x, 0, 1)


def fade(x):
    t = sat(x)
    return t * t * (3 - 2 * t)


def noise(f, g=None, x=X, y=Y):
    g = g or f
    a = R.uniform(-1, 1, (g, f))
    u, v = x * f, y * g
    i, j = np.floor(u).astype(int), np.floor(v).astype(int)
    s, t = fade(u - i), fade(v - j)

    def row(k):
        return a[k % g, i % f] * (1 - s) + a[k % g, (i + 1) % f] * s

    return row(j) * (1 - t) + row(j + 1) * t


def daubs(count, length, width, angle=0, spread=1, clumps=1):
    # Little overlapping tapered strokes with one loaded edge. Wrap the brush
    # as well as the noise so details continue over all four borders.
    a, h = np.zeros_like(X), np.zeros_like(X)
    for _ in range(count):
        cx, cy = R.uniform(0, N, 2)
        tilt = angle + R.uniform(-spread, spread)
        for k in range(clumps):
            l, w = length * R.uniform(0.45, 1.3), width * R.uniform(0.55, 1.25)
            r = int(max(l, w)) + 2
            t = tilt + (k - (clumps - 1) / 2) * 0.65
            j, i = np.mgrid[-r : r + 1, -r : r + 1]
            u = (i * np.cos(t) + j * np.sin(t)) / l
            v = (j * np.cos(t) - i * np.sin(t)) / w
            if clumps > 1:
                u -= 0.55
            arc = v + 0.27 * (1 - u * u)
            shape = fade((1 - u * u - arc * arc * (1 + 0.43 * u)) * 3)
            y, x = (j + int(cy)) % N, (i + int(cx)) % N
            a[y, x] += shape * (R.uniform(-0.32, 0.86) - arc * 0.7 - 0.2 * u)
            h[y, x] = h[y, x] * (1 - 0.55 * shape) + shape * (0.74 - 0.2 * arc)
    return a, h


def finish(paint, h, rough, relief):
    # Positive height points out. Store surface slopes so mips average linearly.
    def slope(axis):
        return 0.5 + relief * (np.roll(h, 1, axis) - np.roll(h, -1, axis)) * 0.25

    layers.append(np.stack([0.5 * paint, slope(1), slope(0), rough, h]))


cloud = noise(4) * 0.58 + noise(9) * 0.32 + noise(20) * 0.19
fleck = noise(28) * 0.6 + noise(59) * 0.32 + noise(101) * 0.12
# Long cut oak. Growth lines bend around knots, with broken honey-coloured crests.
v = Y + 0.028 * noise(2, 6) + 0.013 * noise(4, 11) + 0.0035 * noise(8, 24)
knots = 0
for u0, v0 in [(0.32, 0.28), (0.74, 0.68), (0.12, 0.91)]:
    dx = ((X - u0 + 0.5) % 1 - 0.5) * 0.44
    dy = (v - v0 + 0.5) % 1 - 0.5
    r = np.hypot(dx, dy)
    v -= dy * 0.92 * np.exp(-r * r / 0.0027)
    knots += (0.35 * np.cos(590 * r) + 0.36) * np.exp(-r * r / 0.0006)
phase = TAU * (v * 12 + 0.36 * noise(2, 8, X, v) + 0.15 * noise(3, 18, X, v))
line = (0.5 + 0.5 * np.sin(phase)) ** 5
fiber = noise(5, 75, X, v) * 0.62 + noise(13, 110, X, v) * 0.26
wood = (
    0.22 * noise(3, 23, X, v)
    + 0.24 * fiber
    - 0.39 * line
    + 0.17 * np.sin(phase - 1.5)
    - knots
)
finish(1.11 + wood, 0.54 + wood * 0.54, 0.56 - wood * 0.19 + 0.055 * cloud, 1.85)
# Glaze pooling where the potter's brush turned back.
a, b = daubs(120, 26, 6, 1.4, 0.48)
p = cloud + 0.44 * noise(7, 4) + a * 0.25
finish(
    1.01 + 0.13 * p + 0.028 * fleck,
    0.48 + 0.21 * p + 0.08 * fleck + 0.1 * b,
    0.34 - 0.056 * p - 0.028 * b,
    0.72,
)
# Fired clay and limewash
a, b = daubs(320, 8, 4, 0, 1.2)
chips = fade((-fleck - 0.16) * 3)
finish(
    1 + 0.34 * cloud + 0.24 * a + 0.14 * fleck - 0.21 * chips,
    0.55 + 0.24 * cloud + 0.16 * b - 0.25 * chips,
    0.77 + 0.11 * chips - 0.06 * a,
    2.25,
)
a, b = daubs(97, 34, 9, -0.42, 0.6)
finish(
    0.99 + 0.11 * a + 0.12 * cloud,
    0.4 + 0.13 * cloud + 0.29 * b + 0.09 * fleck,
    0.87 - 0.063 * b + 0.06 * cloud,
    2,
)
# Polished brass, forged iron
for r in [0.25, 0.37]:
    p = noise(6, 53) * 0.18 + fleck * 0.15 + cloud * 0.6
    finish(1 + 0.24 * p, 0.45 + 0.42 * p, r + 0.115 * p, 1.15)
# Over/under weave
u, v = X * 23 + 0.15 * noise(5), Y * 23 + 0.15 * noise(6)
weave = np.cos(u * TAU) * np.cos(v * TAU) + 0.6 * (
    np.sin(u * TAU * 2) + np.sin(v * TAU * 2)
)
finish(
    0.99 + 0.135 * weave + 0.13 * cloud, 0.5 + 0.19 * weave, 0.89 + 0.07 * cloud, 1.3
)
# Cut ends. Fade rings at the border for a periodic repeat.
r = np.hypot(X - 0.49, Y - 0.52)
rings = np.sin(79 * r + cloud * 1.8 + fleck * 0.36)
p = (1 - fade((r - 0.43) * 15)) * (
    rings * 0.17 - 0.35 * fade((rings - 0.66) * 4) - 0.4 * np.exp(-r * r / 0.006)
)
finish(1.08 + p + 0.11 * cloud, 0.51 + p * 0.45, 0.66 - 0.18 * p, 2)


# Warped cells for raised loam clods.
def cells(nx, ny, warp, seed):
    x = (X + warp * noise(6) + 0.26 * warp * noise(17)) * nx
    y = (Y + warp * noise(5) + 0.21 * warp * noise(14)) * ny
    i, j = np.floor(x).astype(int), np.floor(y).astype(int)
    sites = np.random.default_rng(seed).uniform(0.09, 0.91, (3, ny, nx))
    d1 = d2 = np.full_like(X, 10.0)
    tint = 0
    for k in [-1, 0, 1]:
        for l in [-1, 0, 1]:
            u, v, c = sites[:, (j + l) % ny, (i + k) % nx]
            d = np.hypot(i + k + u - x, j + l + v - y)
            tint = np.where(d < d1, c - 0.5, tint)
            d2, d1 = np.minimum(d2, np.maximum(d, d1)), np.minimum(d1, d)
    return d1, d2 - d1, tint


# Broad chisel planes. Only short, intermittent shelves break the surface.
planes = noise(3, 4) * 0.65 + noise(6, 8) * 0.26 + 0.15 * noise(11, 13)
h = 0.53 + 0.30 * planes + 0.105 * noise(7, 17) + 0.04 * fleck
s = 1 + 0.34 * planes + 0.15 * noise(7, 16) + 0.16 * fleck
for i in range(24):
    u, v = R.random(2)
    x = (X - u + 0.5) % 1 - 0.5
    y = (Y - v + 0.5) % 1 - 0.5
    y += R.uniform(-0.42, 0.42) * x + 0.018 * noise(5) + 0.007 * noise(15)
    t = fade((1 - abs(x) / R.uniform(0.09, 0.31)) * 2.4)
    # Rolled shoulder followed by a soft wash of reflected light below.
    lip = t * np.exp(-(((y + 0.017) / 0.022) ** 2))
    nick = t * np.exp(-(((y - 0.004) / 0.013) ** 2))
    h += 0.21 * lip - 0.17 * nick
    s += 0.135 * lip - 0.218 * nick
a, b = daubs(78, 20, 6, -0.22, 0.45)
finish(s + 0.195 * a, h + 0.15 * b, 0.88 - 0.065 * cloud, 4.9)
# Moss cushions
a, b = daubs(520, 6, 3, 0, 3)
p = cloud + 0.47 * fleck + 0.28 * a
finish(1.0 + 0.47 * p, 0.4 + 0.25 * b + 0.28 * p, 0.9 - 0.07 * b, 1.36)
# Moist earth, fresh broken edges
d, e, c = cells(11, 14, 0.013, 11)
lump = fade((0.6 - d) * 2.1)
a, b = daubs(135, 7, 4, -0.2, 1)
p = 0.68 * c + 0.44 * cloud + 0.33 * fleck + 0.19 * a + 0.28 * (lump - 0.5)
finish(
    0.86 + p, 0.29 + 0.37 * lump + 0.25 * p + 0.12 * b, 0.49 + 0.27 * p + 0.09 * b, 1.9
)
# Soft meadow. Keep broad colour washes and narrow tuft strokes separate.
a, b = daubs(150, 8, 2.1, -1.4, 0.42, 3)
turf = noise(4) * 0.155 + noise(11) * 0.084 + 0.11 * fleck + 0.305 * a
finish(1 + turf, 0.44 + 0.34 * turf + 0.18 * b, 0.88 - 0.065 * b, 1.38)
# Overlapping sprays of pointed leaves. Each leaflet has a raised fold and
# a brighter upper half. Paint over earlier leaves, never add their values.
tone = np.full_like(X, 0.68)
h = np.full_like(X, 0.32)
for size in (21, 15, 10):
    for _ in range(72):
        cx, cy = R.uniform(0, N, 2)
        direction = R.uniform(0, TAU)
        for k in [-1, 1, 0]:
            t = direction + 0.96 * k
            l = size * R.uniform(0.67, 1.28)
            r = int(l) + 2
            y, x = np.mgrid[-r : r + 1, -r : r + 1]
            a = (x * np.cos(t) + y * np.sin(t)) / l
            b = (y * np.cos(t) - x * np.sin(t)) / l + 0.07 * (1 - a * a)
            width = 0.52 * sat(1 - a * a) ** 0.79
            m = fade((width - abs(b)) * l * 0.52)
            idx = (
                (y + int(cy + 0.78 * l * np.sin(t))) % N,
                (x + int(cx + 0.78 * l * np.cos(t))) % N,
            )
            s = (
                R.uniform(0.86, 1.19)
                + 0.17 * a
                - 0.33 * b
                + 0.07 * (1 - fade(abs(b) * 11))
            )
            tone[idx] += m * (s - tone[idx])
            h[idx] += m * (0.66 + 0.13 * a - 0.53 * abs(b) - h[idx])
finish(tone, h, 0.88 - 0.09 * h, 2.28)
# Water-polished pebble, lacquer and verdigris
vein = fade((0.1 - np.abs(cloud + 0.13 * fleck)) * 10)
finish(
    1 + 0.29 * cloud + 0.11 * fleck + 0.23 * vein,
    0.52 + 0.25 * cloud + 0.11 * fleck + 0.038 * vein,
    0.58 - 0.1 * cloud,
    2.0,
)
finish(1 + 0.16 * cloud, 0.5 + 0.25 * cloud, 0.26 - 0.13 * cloud, 1.5)
finish(
    0.98 + 0.37 * cloud + 0.19 * fleck,
    0.53 + 0.28 * cloud + 0.1 * fleck,
    0.39 + 0.23 * cloud + 0.08 * fleck,
    1.52,
)

# Monochrome channel planes avoid YUV chroma subsampling and alpha premultiplication.
sheet = (
    np.array(layers)
    .reshape(4, 4, 5, N, N)
    .transpose(2, 0, 3, 1, 4)
    .reshape(20 * N, 4 * N)
)
Image.fromarray(np.round(sat(sheet) * 255).astype("uint8")).save(
    SITE / "paint.webp", quality=85, method=6
)
