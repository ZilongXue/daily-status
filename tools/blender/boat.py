"""Run with bpy: python tools/blender/boat.py site/models"""

import json
import struct
from math import cos, pi, sin, sqrt, tau
from pathlib import Path

from common import OUT, bpy, reset
from common import Vector as V
from mathutils.bvhtree import BVHTree

reset()
points, faces, inks, tags = [], [], [], []
# Y up, bow along +X. One batch, with a byte per vertex for grain and trim.
OAK, GOLD, LINEN, POST, LIGHT, STRIPE, GLASS = 10, 14, 16, 40, 41, 42, 43
wood, honey, dark, brass = 0xB96033, 0xF6B457, 0x723535, 0xFFC544
pink, rose, milk, cord = 0xFF709A, 0xE73E6E, 0xFFF3CD, 0xFFD991


def tint(c, k=1):
    return tuple(min(1, ((c >> i & 255) / 255) ** 2.2 * k) for i in (16, 8, 0))


def skin(rows, color, tag=OAK, closed=False, caps=False, reverse=False):
    n, start = len(rows[0]), len(points)
    for j, row in enumerate(rows):
        for i, p in enumerate(row):
            points.append(V(p))
            inks.append(color(i, j) if callable(color) else tint(color))
            tags.append(tag)
        if j:
            a = start + (j - 1) * n
            for i in range(n if closed else n - 1):
                b, c = a + i, a + (i + 1) % n
                face = (b, c, c + n, b + n)
                faces.append(face[::-1] if reverse else face)
    if caps:
        faces.extend([tuple(reversed(range(start, start + n))), tuple(range(len(points) - n, len(points)))])


def pipe(path, r, color, tag=OAK, sides=8, caps=True):
    pts = list(map(V, path))
    rows = []
    for j, p in enumerate(pts):
        t = (pts[min(j + 1, len(pts) - 1)] - pts[max(j - 1, 0)]).normalized()
        if not j:
            u = t.orthogonal().normalized()
        u = (u - u.dot(t) * t).normalized()
        v = t.cross(u)
        rad = r[j] if isinstance(r, list) else r
        rows.append([p + rad * (u * cos(i * tau / sides) + v * sin(i * tau / sides)) for i in range(sides)])
    skin(rows, color, tag, True, caps)


def stick(a, b, r, c, tag=OAK, n=8):
    pipe([a, b], r, c, tag, n)


def hoop(p, r, tube, c, axis=(0, 0, 1), tag=GOLD, n=16, m=6):
    v = V(axis).normalized()
    u = v.orthogonal().normalized()
    w = v.cross(u)
    rows = []
    for j in range(n + 1):
        d = u * cos(tau * j / n) + w * sin(tau * j / n)
        rows.append([V(p) + d * (r + tube * cos(tau * i / m)) - v * tube * sin(tau * i / m) for i in range(m)])
    skin(rows, c, tag, True)


def lathe(p, profile, c, tag=OAK, n=10, aspect=1):
    x, y, z = p
    skin(
        [
            [(x + aspect * r * cos(tau * i / n), y + h, z - r * sin(tau * i / n)) for i in range(n)]
            for h, r in profile
        ],
        c,
        tag,
        True,
        True,
    )


def bead(p, radii, c, tag=OAK, n=10, m=6):
    x, y, z = radii
    lathe(p, [(y * sin(a), z * cos(a)) for a in [(i / m - 0.5) * 2.96 for i in range(m + 1)]], c, tag, n, x / z)


def board(p, size, c, tag=OAK, bevel=0.005):
    x, y, z = p
    a, b, d = [v / 2 for v in size]
    r = min(bevel, a * 0.8, b * 0.8, d * 0.8)
    rows = []
    for h, f in [(-b, r * 0.82), (-b + r, 0), (b - r, 0), (b, r * 0.82)]:
        rows.append(
            [
                (x + sx * (a - (f if i else r)), y + h, z + sz * (d - (r if i else f)))
                for sx, sz in [(1, 1), (1, -1), (-1, -1), (-1, 1)]
                for i in ([1, 0] if sx * sz < 0 else [0, 1])
            ]
        )
    skin(rows, c, tag, True, True)


def beam(x):
    return 0.204 - 0.072 * (x / 0.4) ** 2 - 0.018 * (x / 0.4) ** 4 if x < 0 else 0.204 * (1 - (x / 0.45) ** 1.82)


def sheer(x):
    return 0.144 + 0.068 * (x / 0.45) ** 2 + 0.018 * x


def hull(x, s, v, offset=0):
    # Flared topsides, a tucked stern and a raked stem.
    y = sheer(x) * v - 0.091 * (1 - v)
    z = beam(x) * (0.30 + 0.70 * sin(v * 1.45) ** 0.69)
    return (x * (0.82 + 0.18 * v), y, s * (z + offset))


xs = [-0.4 + i * 0.84 / 20 for i in range(21)]
for s in [-1, 1]:
    for j, c in enumerate([0xB94963, pink, 0xFFEFD6, pink, milk]):
        rows = [
            [
                hull(x, s, (j + v) / 5, f)
                for v, f in [(0, -0.004), (0.045, 0.004), (0.19, 0.006), (0.94, 0.001), (1.04, -0.002)]
            ]
            for x in xs
        ]
        skin(
            rows,
            lambda i, k, c=c, j=j: tint(c, [0.52, 1.14, 1.04, 0.91, 0.66][i] * (0.97 + 0.03 * sin(k * 0.9 + j))),
            reverse=s > 0,
        )
    skin(
        [[hull(x, s, v, -0.011) for v in [0.33, 0.55, 0.8, 1]] for x in xs],
        lambda i, j: tint(0xD1844A, [0.46, 0.75, 0.96, 0.65][i]),
        reverse=s < 0,
    )
    pipe([hull(x, s, 1) for x in xs], 0.019, lambda i, j: tint(honey if i in (0, 1, 7) else wood), sides=8)
    pipe([hull(x, s, 0.933, 0.007) for x in xs], 0.005, honey, sides=5)
    for x in [-0.32, -0.22, -0.10, 0.035, 0.16, 0.264, 0.34]:
        pipe([hull(x, s, v, -0.014) for v in [0.48, 0.66, 0.84, 0.98]], 0.009, honey, sides=5)
    for x in [0.136, 0.253]:
        center = V(hull(x, s, 0.77, 0.008))
        normal = V(((beam(x - 0.01) - beam(x + 0.01)) * 50, -0.235, s)).normalized()
        stick(center - normal * 0.009, center + normal * 0.006, 0.033, dark, n=16)
        stick(center, center + normal * 0.012, 0.024, 0x54C8DB, GLASS, 16)
        hoop(center + normal * 0.012, 0.027, 0.007, brass, normal)
    # Woven bumpers on short lanyards.
    for x in [-0.151, 0.012]:
        h, z = sheer(x), s * (beam(x) + 0.021)
        pipe(
            [
                (x, h - 0.016, z - s * 0.06),
                (x, h + 0.022, z - s * 0.026),
                (x, h + 0.018, z),
                (x, h - 0.03, z + s * 0.008),
            ],
            0.0045,
            cord,
            LINEN,
            5,
        )
        lathe(
            (x, h - 0.069, z + s * 0.007),
            [(-0.045, 0.006), (-0.04, 0.013), (-0.026, 0.021), (0.022, 0.022), (0.038, 0.014), (0.046, 0.006)],
            lambda i, j: tint([wood, honey, milk, cord, honey, wood][j]),
            LINEN,
            8,
        )
        for dy in [-0.021, 0, 0.021]:
            hoop((x, h - 0.069 + dy, z + s * 0.007), 0.020, 0.0045, 0xCE8242, (0, 1, 0), LINEN, 8, 4)

# Transom, sole, thwart knees, keel and tiller.
skin(
    [[hull(-0.4, s, v) for s in (-1, 1)] for v in [0, 0.2, 0.4, 0.6, 0.8, 1]],
    lambda i, j: tint(milk if j % 2 else pink),
)
stick((-0.4, sheer(-0.4), -0.12), (-0.4, sheer(-0.4), 0.12), 0.019, wood)
pipe(
    [
        (-0.404, 0.19, 0),
        (-0.333, -0.08, 0),
        (-0.13, -0.105, 0),
        (0.21, -0.1, 0),
        (0.365, -0.045, 0),
        (0.445, 0.228, 0),
    ],
    0.017,
    wood,
)
bead((0.445, 0.23, 0), (0.021, 0.014, 0.021), brass, GOLD)
board((-0.423, 0.006, 0), (0.058, 0.181, 0.024), wood)
stick((-0.418, 0.04, 0), (-0.418, 0.215, 0), 0.014, dark)
stick((-0.418, 0.205, 0), (-0.232, 0.169, 0.042), [0.014, 0.01], honey)
for i in range(7):
    rows = []
    for j in range(15):
        x = -0.376 + 0.775 * j / 14
        rows.append(
            [
                (x * 0.906, y, (i - 3 + u) * beam(x) * 0.201)
                for u, y in [(-0.5, 0.019), (-0.49, 0.03), (-0.4, 0.035), (0.4, 0.035), (0.49, 0.03), (0.5, 0.019)]
            ]
        )
    c = [0xC47B49, 0xF2B372, 0xDA8F51][i % 3]
    skin(rows, lambda k, j, c=c: tint(c, [0.46, 0.72, 1, 1, 0.72, 0.46][k]))
for x, w in [(-0.184, 0.352), (0.202, 0.288)]:
    board((x, 0.111, 0), (0.096, 0.023, w), 0xF1A75A)
    for s in [-1, 1]:
        stick((x, 0.03, s * w * 0.31), (x, 0.106, s * w * 0.41), 0.013, wood, n=6)
board((0.08, 0.05, 0), (0.086, 0.047, 0.082), wood)
board((-0.184, 0.144, -0.04), (0.106, 0.052, 0.192), milk, STRIPE, 0.023)
# Ring with four strawberry red wraps.
hoop(
    (-0.294, 0.142, -0.181),
    0.055,
    0.017,
    lambda i, j: tint(0xFF494E if j % 6 in (0, 1, 2) else 0xFFF7DB),
    (-0.39, 0, -1),
    LINEN,
    24,
    7,
)
pipe(
    [(-0.323, 0.158, -0.132), (-0.304, 0.203, -0.151), (-0.274, 0.19, -0.189), (-0.26, 0.156, -0.182)],
    0.004,
    cord,
    LINEN,
    5,
)
# Basket and folded gingham.
p = (-0.045, 0.034, 0.062)
lathe(p, [(0, 0.041), (0.016, 0.052), (0.077, 0.059), (0.089, 0.058)], 0xD78131, OAK, 12, 1.12)
for h in [0.018, 0.043, 0.068, 0.084]:
    hoop((p[0], p[1] + h, p[2]), 0.052 + 0.1 * h, 0.006, honey, (0, 1, 0), OAK, 12, 4)
board((p[0], 0.126, p[2]), (0.115, 0.023, 0.10), pink, STRIPE, 0.011)
pipe(
    [(p[0] + 0.064 * cos(i * pi / 10), 0.113 + 0.083 * sin(i * pi / 10), p[2]) for i in range(11)],
    0.007,
    wood,
    sides=6,
)
pipe(
    [
        (
            0.21 + (0.016 + i * 0.00079) * cos(i * 0.52),
            0.129 + 0.0001 * i,
            -0.029 + (0.016 + i * 0.00079) * sin(i * 0.52),
        )
        for i in range(46)
    ],
    0.0058,
    cord,
    LINEN,
    5,
)
# Mast and forestay.
stick((0.08, 0.055, 0), (0.08, 0.904, 0), [0.021, 0.0145], 0xCE7941, POST, 12)
for y, r in [(0.084, 0.026), (0.263, 0.023), (0.818, 0.018), (0.89, 0.018)]:
    stick((0.08, y - 0.009, 0), (0.08, y + 0.009, 0), r, brass, GOLD)
bead((0.08, 0.915, 0), (0.032, 0.032, 0.032), brass, GOLD, 12, 8)
stick((0.08, 0.859, 0), (0.423, 0.214, 0), 0.004, 0xAB6542, LINEN, 6)
for x, y in [(0.376, 0.303), (0.132, 0.761)]:
    bead((x, y, 0), (0.013, 0.022, 0.011), wood, n=8, m=4)
    stick((x, y, -0.013), (x, y, 0.013), 0.006, brass, GOLD)
stick((0.106, 0.796, 0), (0.106, 0.218, 0), 0.0035, cord, LINEN, 5)
board((0.33, 0.186, 0), (0.065, 0.02, 0.166), wood)
stick((0.33, 0.187, 0), (0.33, 0.227, 0), 0.013, brass, GOLD)
stick((0.29, 0.225, 0), (0.37, 0.225, 0), 0.009, brass, GOLD)
# Hurricane lamp.
x, z = -0.386, -0.099
stick((x, 0.176, z), (x, 0.251, z), 0.013, wood, POST)
lathe((x, 0.24, z), [(0, 0.026), (0.012, 0.042), (0.026, 0.038)], brass, GOLD)
lathe((x, 0.26, z), [(0, 0.025), (0.023, 0.034), (0.064, 0.03), (0.075, 0.025)], 0xFFCE6D, LIGHT, 12)
lathe((x, 0.333, z), [(0, 0.043), (0.009, 0.043), (0.024, 0.021), (0.038, 0.016)], brass, GOLD)
for i in range(4):
    a = pi * (i + 0.5) / 2
    stick(
        (x + 0.035 * cos(a), 0.26, z + 0.035 * sin(a)),
        (x + 0.032 * cos(a), 0.337, z + 0.032 * sin(a)),
        0.0035,
        dark,
        n=5,
    )
hoop((x, 0.377, z), 0.017, 0.004, dark, tag=OAK, n=10, m=4)

# Blender smooth normals, triangulation and short-range ambient occlusion.
mesh = bpy.data.meshes.new("dinghy")
mesh.from_pydata(points, [], faces, shade_flat=False)
mesh.update()
mesh.calc_loop_triangles()
bvh = BVHTree.FromPolygons(points, faces)
rays = []
for i in range(32):
    a, h = i * 2.39996, (i + 0.5) / 16 - 1
    rays.append(V((cos(a) * sqrt(1 - h * h), sin(a) * sqrt(1 - h * h), h)))


def shade(p, n):
    total = 0
    for d in rays:
        weight = n.dot(d)
        if weight <= 0:
            continue
        dist = bvh.ray_cast(p + n * 0.0003, d, 0.094)[3]
        if dist is not None:
            total += weight * (1 - dist / 0.094)
    return 1 - 0.64 * min(1, total / 8)


# KHR_mesh_quantization as in quantize.py, with a part ID in the unused alpha byte.
data = bytearray()
for v, col, tag in zip(mesh.vertices, inks, tags):
    ao = shade(v.co, v.normal)
    data.extend(
        struct.pack(
            "<3h2x3bx4B",
            *(round(x * 32767) for x in v.co),
            *(round(x * 127) for x in v.normal),
            *(round(x * ao * 255) for x in col),
            tag,
        )
    )
offset = len(data)
for tri in mesh.loop_triangles:
    data.extend(struct.pack("<3H", *tri.vertices))
nidx = len(mesh.loop_triangles) * 3
ext = ["KHR_mesh_quantization"]
accessors = [
    {"bufferView": 0, "byteOffset": k, "type": ty, "componentType": ct, "count": len(points), "normalized": True}
    for k, ty, ct in [(0, "VEC3", 5122), (8, "VEC3", 5120), (12, "VEC4", 5121)]
]
accessors[0].update(
    min=[round(min(a) * 32767) for a in zip(*points)], max=[round(max(a) * 32767) for a in zip(*points)]
)
accessors += [
    {"bufferView": 1, "type": "SCALAR", "componentType": 5123, "count": nidx},
]
doc = {
    "asset": {"version": "2.0"},
    "extensionsUsed": ext,
    "extensionsRequired": ext,
    "scenes": [{"nodes": [0]}],
    "scene": 0,
    "nodes": [{"mesh": 0}],
    "meshes": [{"primitives": [{"indices": 3, "attributes": {"POSITION": 0, "NORMAL": 1, "COLOR_0": 2}}]}],
    "accessors": accessors,
    "buffers": [{"byteLength": len(data)}],
    "bufferViews": [
        {"buffer": 0, "byteLength": offset, "byteStride": 16, "target": 34962},
        {"buffer": 0, "byteOffset": offset, "byteLength": nidx * 2, "target": 34963},
    ],
}
header = json.dumps(doc, separators=(",", ":")).encode()
header += b" " * (-len(header) % 4)
data += bytes(-len(data) % 4)
glb = struct.pack("<4sIII4s", b"glTF", 2, 28 + len(header) + len(data), len(header), b"JSON") + header
glb += struct.pack("<I4s", len(data), b"BIN\0") + data
(Path(OUT) / "boat.glb").write_bytes(glb)
print(len(points), "vertices", nidx // 3, "triangles", len(glb), "bytes")
