"""Run with bpy: python tools/blender/revive.py site/models"""

import json
import struct
from math import atan2, cos, hypot, pi, sin, sqrt, tau
from random import Random
from pathlib import Path

from common import OUT, bpy, reset
from common import Vector as V
from mathutils.bvhtree import BVHTree
from mathutils import Matrix

reset()
points, faces, inks, tags = [], [], [], []
rng = Random(27)
pick = rng.choice
rand = rng.uniform

# Y up. The fourth colour byte selects grain, lighting or glazing.
OAK, GOLD, LINEN, STONE, LEAF = 10, 14, 16, 18, 22
POST, TILE, LAMP, WINDOW, GLASS, WATER, PLASTER = 40, 41, 42, 43, 44, 45, 46
PILE, CANOPY, AWNING = 47, 48, 49
wood, honey, dark, brass = 0xAD532C, 0xE99845, 0x61302B, 0xFFC544
pink, red, milk, cord, teal = 0xFF6286, 0xEA3545, 0xFFF2CE, 0xFFCB79, 0x208E89
iron = 0x26384C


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


def bead(p, radii, c, tag=OAK, n=7, m=4):
    x, y, z = radii
    start = len(points)
    latitudes = [pi * (i / m - 0.5) for i in range(1, m)]
    skin(
        [
            [
                V(p) + V((x * cos(a) * cos(tau * j / n), y * sin(a), -z * cos(a) * sin(tau * j / n)))
                for j in range(n)
            ]
            for a in latitudes
        ],
        c,
        tag,
        True,
    )
    for side in [-1, 1]:
        tip = len(points)
        points.append(V(p) + V((0, side * y, 0)))
        inks.append(tint(c))
        tags.append(tag)
        base = start if side < 0 else start + (m - 2) * n
        for i in range(n):
            faces.append((base + i, base + (i + side) % n, tip))


def export(name):
    # Blender smooth normals, triangulation and short-range ambient occlusion.
    mesh = bpy.data.meshes.new("restoration")
    mesh.from_pydata(points, [], faces, shade_flat=False)
    mesh.update()
    mesh.calc_loop_triangles()
    bvh = BVHTree.FromPolygons(points, [f for f in faces if tags[f[0]] != GLASS])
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
            dist = bvh.ray_cast(p + n * 0.001, d, 0.23)[3]
            if dist is not None:
                total += weight * (1 - dist / 0.23)
        return 1 - 0.77 * min(1, total / 8)

    # KHR_mesh_quantization as in quantize.py, with a part ID in the unused alpha byte.
    data = bytearray()
    for v, col, tag in zip(mesh.vertices, inks, tags):
        ao = 1 if tag in (WINDOW, LAMP, GLASS) else shade(v.co, v.normal)
        data.extend(
            struct.pack(
                "<3h2x3bx4B",
                *(round(x * 6553) for x in v.co),
                *(round(x * 127) for x in v.normal),
                *(min(255, round(x * ao * 255)) for x in col),
                tag,
            )
        )
    offset = len(data)
    for tri in mesh.loop_triangles:
        data.extend(struct.pack("<3H", *tri.vertices))
    nidx = len(mesh.loop_triangles) * 3
    ext = ["KHR_mesh_quantization"]
    accessors = [
        {
            "bufferView": 0,
            "byteOffset": k,
            "type": ty,
            "componentType": ct,
            "count": len(points),
            "normalized": True,
        }
        for k, ty, ct in [(0, "VEC3", 5122), (8, "VEC3", 5120), (12, "VEC4", 5121)]
    ]
    accessors[0].update(
        min=[round(min(a) * 6553) for a in zip(*points)], max=[round(max(a) * 6553) for a in zip(*points)]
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
        "nodes": [{"mesh": 0, "scale": [5, 5, 5]}],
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
    (Path(OUT) / f"revive_{name}.glb").write_bytes(glb)
    print(name, len(points), "vertices", nidx // 3, "triangles", len(glb), "bytes")
    points.clear()
    faces.clear()
    inks.clear()
    tags.clear()


def turn(start, axis, angle, p):
    mat = Matrix.Rotation(angle, 3, axis)
    for i in range(start, len(points)):
        points[i] = V(p) + mat @ (points[i] - V(p))


def box(x, y, z, w, h, d, c, t=OAK, angle=0, axis="Z", b=0.013):
    # Chamfered across the grain. Give the end face a little less weight.
    j = len(points)
    dim = [w, h, d]
    k = dim.index(max(dim))
    a, f, r = [dim[(i + k + 1) % 3] * 0.5 for i in range(3)]
    b = min(b, 0.56 * a, 0.56 * f) if max(a, f) > 0.038 else 0
    section = (
        [(a - b, f), (-a + b, f), (-a, f - b), (-a, -f + b), (-a + b, -f), (a - b, -f), (a, -f + b), (a, f - b)]
        if b
        else [(a, f), (-a, f), (-a, -f), (a, -f)]
    )
    p = V((x, y, z))

    def vertex(u, v, l):
        q = [u, v, l]
        return p + V([q[(i - k - 1) % 3] for i in range(3)])

    skin(
        [[vertex(u, v, l) for u, v in section] for l in [-r, r]],
        c,
        POST if t == OAK and k == 1 else t,
        True,
        True,
    )
    if angle:
        turn(j, axis, angle, p)


def rod(x, y, z, h, r, c, t=POST, n=8):
    stick((x, y, z), (x, y + h, z), r, c, t, n)


def disk(x, y, z, r, d, c, t=OAK, n=14):
    stick((x, y, z), (x, y, z + d), r, c, t, n)


def ball(x, y, z, r, c, t=0, n=6, m=4):
    bead((x, y, z), (r, r, r), c, t, n, m)


def ring(x, y, z, r, w, c, t=GOLD, n=12):
    hoop((x, y, z), r, w, c, (0, 1, 0), t, n, 4)


def lamp(x, y, z, k=1):
    def lat(profile, c, t):
        lathe((x, y, z), [(h * k, r * k) for h, r in profile], c, t, 8)

    lat([(-0.15, 0.092), (-0.135, 0.122), (-0.098, 0.105)], iron, 24)
    lat([(-0.1, 0.081), (-0.035, 0.104), (0.10, 0.085)], 0xFFBF44, LAMP)
    lat([(0.096, 0.125), (0.125, 0.12), (0.183, 0.047), (0.2, 0.03)], iron, 24)
    ball(x, y + 0.198 * k, z, 0.033 * k, brass, GOLD)
    for i in range(4):
        a = (i + 0.5) * pi / 2
        rod(x + 0.094 * k * cos(a), y - 0.12 * k, z + 0.094 * k * sin(a), 0.23 * k, 0.011 * k, dark, 24, 5)


greens = [0x3FAD49, 0x9FD633, 0x258962, 0x65C443, 0xBFDC3D]


def leaf(x, y, z, a, r, h, w):
    u, v = cos(a), sin(a)

    def pos(t, s, dy):
        return (x + u * r * t - v * s * w, y + h * t + dy, z + v * r * t + u * s * w)

    c = pick(greens)
    j = len(points)
    for k, p in enumerate(
        [pos(0, 0, 0), pos(0.54, -1, w * 0.54), pos(0.53, 0, w * 1.21), pos(0.54, 1, w * 0.54), pos(1, 0, 0)]
    ):
        points.append(V(p))
        inks.append(tint(c, [0.3, 0.88, 1.1, 0.93, 1.25][k]))
        tags.append(LEAF)
    faces.extend(tuple(j + i for i in f) for f in [(0, 2, 1), (0, 3, 2), (1, 2, 4), (2, 3, 4)])


def flower(x, y, z, r, c):
    # Cupped petals around a butter-yellow eye.
    j = len(points)
    for i in range(11):
        a = i * tau / 10
        s = (0.71 if i % 2 else 1) if i < 10 else 0
        points.append(V((x + r * s * cos(a), y + r * s * sin(a), z + r * s * 0.39)))
        inks.append(tint(c if i < 10 else 0xFF7114))
        tags.append(16)
        if i < 10:
            faces.append((j + 10, j + i, j + (i + 1) % 10))
    disk(x, y, z + 0.01, r * 0.28, 0.018, 0xFFCF22, 0, 5)
    turn(j, "X", -0.68, (x, y, z))


def pot(x, y, z, r=0.157, c=0xDE6239, hanging=False):
    lathe(
        (x, y, z),
        [(h * r, s * r) for h, s in [(0, 0.58), (0.16, 0.72), (1.02, 0.9), (1.06, 1), (1.31, 1), (1.35, 0.8)]],
        c,
        12,
        9,
    )
    rod(x, y + r * 1.32, z, r * 0.045, r * 0.78, 0x703523, 0)
    if hanging:
        for i in range(3):
            a = i * tau / 3
            stick((x, y + r * 4, z), (x + r * cos(a), y + r, z + r * sin(a)), 0.009, cord, LINEN, 4)
    return y + r * 1.35


def bouquet(x, y, z, r=0.16, c=0xDE6239, hanging=False):
    h = pot(x, y, z, r, c, hanging)
    for i in range(11):
        a = i * 2.4
        leaf(x, h, z, a, r * rand(0.92, 1.66), r * rand(-0.75, 1.09), r * 0.47)
    for i, col in enumerate([0xFE4163, 0xFFC01B, 0xFFFFFF, 0xFF71AE, 0xFFF0BC]):
        a = i * 2.4
        flower(x + r * cos(a), h + r * (0.59 + 0.44 * cos(a * 2)), z + r * (sin(a) * 0.7 + 0.46), r * 0.61, col)


def plinth(x, z, w, d, h=0.12):
    box(x, h - 0.29, z, w - 0.045, 0.53, d - 0.045, 0x887373, 18, b=0.05)
    box(x, h - 0.05, z, w, 0.1, d, 0xE4BA8A, 23, b=0.027)
    for i in range(9):
        box(
            x + (i - 4) * w / 9,
            h - 0.174,
            z + d * 0.5 - 0.038,
            w / 9 - 0.01,
            0.166,
            0.086,
            pick([0xB37D68, 0xC67856, 0xE39F70]),
            12,
            b=0.017,
        )


def roof(w, d, y, h, z, colors, side=False):
    # Curved courses with staggered tails and a raised lip.
    start = len(points)
    for s in [-1, 1]:
        slope = atan2(h, d)
        box(0, y + h / 2, z + d * s * 0.5, w, 0.092, hypot(h, d), dark, OAK, s * slope, "X")
        for x in [-w * 0.5, w * 0.5]:
            box(x, y + h / 2, z + d * s * 0.5, 0.129, 0.151, hypot(h, d) + 0.1, wood, OAK, s * slope, "X")
            box(
                x,
                y + h / 2 + 0.066,
                z + d * s * 0.5,
                0.133,
                0.047,
                hypot(h, d) + 0.1,
                honey,
                OAK,
                s * slope,
                "X",
            )
        box(0, y - 0.028, z + d * s, w, 0.126, 0.132, wood)
        for row in range(5):
            n = round(w / 0.279)
            for col in range(n + row % 2):
                left = max(-0.5, (col - 0.5 * (row % 2)) / n - 0.5) * w
                right = min(0.5, (col + 1 - 0.5 * (row % 2)) / n - 0.5) * w
                color = pick(colors)
                rows = []
                for v, bump in [(-0.24, 0), (0.86, 0.041), (1.08, 0.033), (1.11, -0.009)]:
                    path = []
                    for u in [-1, 0, 1]:
                        t = (row + v - 0.134 * u * u * v) / 5
                        path.append(
                            (
                                (left + right + u * (right - left) * 1.012) * 0.5,
                                y
                                + h * (1 - t)
                                + 0.111
                                + bump
                                - 0.024 * u * u
                                + 0.035 * (left / w * 2) ** 2
                                + 0.018 * cos(t * tau),
                                z + s * d * t,
                            )
                        )
                    rows.append(path)
                skin(
                    rows,
                    lambda i, j: tint(color, [0.55, 1.13, 1.28, 0.63][j] * (1 - 0.16 * abs(i - 1))),
                    TILE,
                    reverse=s > 0,
                )
    for i in range(8):
        x = (i - 4) * w / 8
        stick((x - 0.042, y + h + 0.145, z), (x + w / 8, y + h + 0.145, z), [0.099, 0.083], pick(colors), 24, 8)
    if side:
        turn(start, "Y", pi / 2, (0, y, z))


def greenhouse():
    plinth(0, 0, 2.54, 1.55, 0.21)
    white = 0xFFF9EA
    for i in range(10):
        box((i - 4.5) * 0.24, 0.224, 0, 0.235, 0.04, 1.46, 0xCA8450, b=0.006)
    # Bowed shoulders and a narrow ventilated ridge.
    profile = [
        (-1.2, 0.22),
        (-1.2, 1.44),
        (-1.14, 1.64),
        (-0.99, 1.79),
        (-0.28, 2.14),
        (0, 2.19),
        (0.28, 2.14),
        (0.99, 1.79),
        (1.14, 1.64),
        (1.2, 1.44),
        (1.2, 0.22),
    ]
    for z in [-0.71, -0.35, 0, 0.35, 0.71]:
        pipe([(x, y, z) for x, y in profile], 0.052 if abs(z) > 0.7 else 0.027, white, sides=7)
    skin([[(x, y, z) for x, y in profile] for z in [-0.71, 0.71]], 0xA2FAFF, GLASS)
    for s in [-1, 1]:
        for x, y in [(1.2, 0.32), (1.2, 0.9), (1.2, 1.46), (0.99, 1.79), (0.28, 2.14), (0, 2.2)]:
            if x or s > 0:
                box(x * s, y, 0, 0.06, 0.055, 1.54, white, b=0.009)
        z = s * 0.71
        for x in [-1.17, -0.4, 0.4, 1.17]:
            box(x, 0.92, z, 0.082, 1.45, 0.093, white)
        for x in [-0.8, 0.8]:
            for y in [0.3, 1.02, 1.55]:
                box(x, y, z, 0.81, 0.061, 0.081, white)
            box(x, 1.71, z, 0.038, 0.34, 0.049, white, b=0)
            skin([[(u, v, z) for u in [x - 0.39, x + 0.39]] for v in [0.26, 1.55]], white, GLASS)
        if s < 0:
            skin([[(u, v, z) for u in [-0.4, 0.4]] for v in [0.24, 1.56]], white, GLASS)
        box(0, 1.56, z, 2.45, 0.094, 0.104, white)
        skin(
            [
                [(-1.16, 1.55, z), (1.16, 1.55, z)],
                [(-0.94, 1.78, z), (0.94, 1.78, z)],
                [(-0.2, 2.15, z), (0.2, 2.15, z)],
            ],
            white,
            GLASS,
        )
        for a in [-0.98, -0.46, 0, 0.46, 0.98]:
            stick((0, 1.57, z), (sin(a) * 0.565, 1.57 + cos(a) * 0.58, z), 0.021, white, n=6)
        disk(0, 1.66, z - 0.045, 0.105, 0.095, brass, GOLD)
        rod(0, 2.19, z, 0.155, 0.041, teal)
        ball(0, 2.36, z, 0.071, brass, GOLD)
    # Mint Dutch door, propped open.
    for s in [-1, 1]:
        j = len(points)
        x = s * 0.2
        for dx in [-0.16, 0.16]:
            box(x + dx, 0.9, 0.738, 0.065, 1.32, 0.065, teal)
        for y in [0.31, 0.72, 1.1, 1.5]:
            box(x, y, 0.738, 0.38, 0.056, 0.06, teal)
        box(x, 0.51, 0.733, 0.36, 0.42, 0.046, 0x63CEB3)
        skin([[(u, v, 0.744) for u in [x - 0.16, x + 0.16]] for v in [0.73, 1.5]], white, GLASS)
        ball(x - 0.13 * s, 0.77, 0.79, 0.039, brass, GOLD)
        turn(j, "Y", s * 1.94, (s * 0.38, 0.9, 0.74))
    for i in range(2):
        box(0, -0.045 - i * 0.101, 0.91 + i * 0.21, 0.88, 0.482, 0.25, 0xE4B285, 23, b=0.031)
    lamp(0, 1.766, 0.34, 0.82)
    for i in range(3):
        box(0, 0.212 - i * 0.112, 0.923 + i * 0.20, 0.94, 0.059, 0.25, milk, 23)
    box(0, -0.244, 1.28, 0.88, 0.425, 0.25, 0xA3776C, 18)
    box(0, -0.619, 1.26, 0.89, 0.38, 0.29, 0xA3776C, 18)
    box(0, -0.32, 0.876, 2.408, 0.718, 0.44, 0x8E6251, 18)
    for i in range(4):
        for s in [-1, 1]:
            box(0.813 * s, -i * 0.153, 0.976, 0.746, 0.146, 0.306, [0xAB664E, 0xBE7358][i % 2], 12, b=0.024)
        box(0, -0.111 - i * 0.136, 1.405, 0.91, 0.119, 0.066, [0xDF9978, 0xAD735D][i % 2], 12, b=0.022)
    # Espalier tomatoes trained up a pair of canes.
    for x, z in [(-0.95, 0.28), (-0.61, -0.14)]:
        pot(x, 0.25, z, 0.194)
        rod(x, 0.43, z, 1.08, 0.018, honey)
        for i in range(11):
            a = i * 2.4
            y = 0.52 + i * 0.091
            leaf(x, y, z, a, 0.25, 0.1, 0.077)
            if i % 3 == 1:
                for s in [-1, 1]:
                    ball(
                        x + 0.104 * s, y + 0.052 * s, z + 0.128, 0.091, 0xFF3824 if i < 7 else 0xFF8125, 0, 8, 5
                    )
                    leaf(x + 0.104 * s, y + 0.052 * s + 0.078, z + 0.128, 1, 0.072, 0.005, 0.025)
    x = 0.65
    pot(x, 0.24, -0.13, 0.231)
    rod(x, 0.46, -0.13, 0.97, 0.049, wood)
    for i in range(9):
        a = i * 2.4
        u = x + 0.243 * sin(a)
        v = -0.12 + 0.264 * cos(a)
        y = 1.03 + i * 0.071
        stick((x, 0.79, -0.13), (u, y, v), 0.021, wood, n=5)
        bead((u, y, v), (0.222, 0.22, 0.212), pick(greens), LEAF, 7, 4)
        for j in range(5):
            leaf(u, y + 0.1, v, a + j * 1.25, 0.26, 0.074, 0.079)
        ball(u, y + 0.044, v + 0.195, 0.103, 0xFF9711, 0, 8, 5)
    for s in [-1, 1]:
        bouquet(s * 0.854, 1.208, 0.533, 0.137, wood, True)
        bouquet(s * 1.03, 0.2, 0.86, 0.164)
        box(s * 1.03, 0.099, 0.878, 0.404, 0.2, 0.37, 0xAE7562, 12)
    bouquet(0.64, 0.24, 0.419, 0.135, teal)
    # Enamel watering can.
    x, y, z = 0.71, 0.08, 1.075
    lathe((x, y, z), [(0, 0.115), (0.04, 0.133), (0.21, 0.133), (0.235, 0.112)], 0x40BFCE, 24)
    ring(x, y + 0.235, z, 0.105, 0.014, milk, 16)
    stick((x - 0.09, y + 0.095, z), (x - 0.28, y + 0.289, z), [0.054, 0.024], teal, 24)
    stick((x - 0.28, y + 0.289, z), (x - 0.318, y + 0.317, z), [0.024, 0.061], brass, GOLD)
    hoop((x + 0.127, y + 0.144, z), 0.09, 0.019, teal, n=10, m=4, tag=24)
    pipe(
        [(x + 0.11 * cos(i * pi / 8), y + 0.223 + 0.124 * sin(i * pi / 8), z) for i in range(9)],
        0.016,
        honey,
        sides=5,
    )
    # Lower treads nest into the slope, disappearing on flat player plots.
    for i in range(4):
        box(0, -0.136 - 0.129 * i, 1.502 + i * 0.119, 0.954, 0.075, 0.165, 0xE2AB77, 23)
        box(0, -0.392 - 0.129 * i, 1.48 + i * 0.119, 0.91, 0.467, 0.143, 0xB2684B, 12, b=0)
    for s in [-1, 1]:
        for j in range(7):
            leaf(s * 1.024, 0.407, 0.936, j * 2.4, 0.154, -0.062 * j, 0.067)
    for p in points:
        p.x *= 0.879
    export("greenhouse")


def lighthouse():
    lathe(
        (0, 0, 0),
        [(-0.72, 0.94), (0.12, 0.881), (0.23, 0.81), (0.37, 0.81), (0.395, 0.725)],
        0x998389,
        STONE,
        24,
    )
    for j in range(2):
        for i in range(14):
            a = (i + 0.5 * j) * tau / 14
            box(
                0.84 * sin(a),
                0.016 + j * 0.206,
                0.84 * cos(a),
                0.376,
                0.203,
                0.161,
                pick([0xCDABA0, 0xAA9293, 0xB79888]),
                18,
                a,
                "Y",
                0.028,
            )

    def radius(y):
        return 0.726 - 0.106 * y

    for j, c in enumerate([0xFFFAE8, 0xEF3046, 0xFFFAE8, 0xEF3046, 0xFFFAE8]):
        y = 0.34 + j * 0.56
        lathe(
            (0, y, 0),
            [(h, radius(y + h) + r) for h, r in [(0, 0.007), (0.023, 0), (0.532, 0), (0.56, 0.006)]],
            c,
            PLASTER,
            28,
        )
    # Arched blue door and brass porthole.
    for z, r, c in [(0.645, 0.409, milk), (0.69, 0.345, dark), (0.72, 0.295, teal)]:
        disk(0, 1.19, z - 0.138, r, 0.164, c, POST, 18)
        box(0, 0.773, z - 0.061, r * 2, 0.864, 0.15, c, POST)
    for i in range(6):
        box((i - 2.5) * 0.097, 0.789, 0.758, 0.094, 0.826, 0.037, [0x0C8495, 0x187889][i % 2], POST)
    for h in [0.53, 0.93]:
        box(-0.191, h, 0.784, 0.215, 0.047, 0.04, iron, 24)
    ball(0.184, 0.812, 0.795, 0.05, brass, GOLD)
    for angle, y in [(0, 1.21), (-0.25, 1.94), (0.22, 2.61), (1.48, 1.31), (-1.48, 1.31), (pi, 2.13)]:
        j = len(points)
        z = radius(y) + 0.016 if y > 1.25 else 0.774
        disk(0, y, z - 0.063, 0.171, 0.079, dark, 24)
        disk(0, y, z, 0.143, 0.023, 0x69CEED, WINDOW)
        hoop((0, y, z + 0.02), 0.147, 0.027, brass, n=14, m=5)
        for a in [0, pi / 2]:
            box(0, y, z + 0.025, 0.246, 0.022, 0.025, dark, 24, a, b=0)
        turn(j, "Y", angle, (0, y, 0))
    for i in range(9):
        box(0, -0.219 - 0.14 * i, 0.901 + 0.133 * i, 0.91 + 0.032 * i, 1.093, 0.21, 0xAB837B, STONE, b=0.031)
        box(0, 0.341 - 0.14 * i, 0.918 + 0.133 * i, 0.945 + 0.032 * i, 0.061, 0.205, 0xE1BF96, 23, b=0.013)
    for s in [-1, 1]:
        bouquet(0.664 * s, 0.029, 0.781, 0.172, teal)
        for i in range(2):
            y = 0.311 - 0.54 * i
            z = 0.99 + i * 0.538
            rod(0.559 * s, y - 0.75, z, 1.127, 0.046, wood, POST)
            ball(0.559 * s, y + 0.378, z, 0.064, brass, GOLD)
        pipe(
            [(0.559 * s, 0.662 - 0.137 * i - 0.117 * sin(i * pi / 4), 0.99 + i * 0.134) for i in range(5)],
            0.031,
            cord,
            16,
            6,
        )
    lathe((0, 0, 0), [(3.01, 0.399), (3.08, 0.52), (3.185, 0.687), (3.253, 0.693), (3.28, 0.65)], iron, 24, 26)
    for h, r, w, c in [(3.193, 0.68, 0.025, brass), (3.41, 0.655, 0.018, iron), (3.585, 0.655, 0.026, iron)]:
        ring(0, h, 0, r, w, c, 24, 26)
    for i in range(16):
        a = i * tau / 16
        x, z = 0.654 * sin(a), 0.654 * cos(a)
        rod(x, 3.25, z, 0.356, 0.021, iron, 24, 6)
        if i % 2 == 0:
            ball(x, 3.602, z, 0.035, brass, GOLD, 6)
    lathe((0, 0, 0), [(3.27, 0.47), (3.39, 0.433), (3.43, 0.448)], red, 24, 16)
    for i in range(8):
        a = (i + 0.5) * tau / 8
        rod(0.406 * sin(a), 3.41, 0.406 * cos(a), 0.581, 0.03, iron, 24, 6)
    lathe((0, 0, 0), [(3.4, 0.407), (3.98, 0.407)], milk, GLASS, 16)
    lathe(
        (0, 0, 0),
        [(3.41, 0.131), (3.54, 0.205), (3.69, 0.25), (3.84, 0.203), (3.99, 0.131)],
        0xFFDC69,
        LAMP,
        16,
    )
    for i in range(7):
        ring(0, 3.52 + i * 0.057, 0, 0.245 - 0.007 * (i - 3) ** 2, 0.017, 0xFFA91E, 24)
    ring(0, 3.99, 0, 0.516, 0.042, iron, 24, 24)
    lathe(
        (0, 0, 0),
        [(3.99, 0.542), (4.048, 0.58), (4.104, 0.491), (4.168, 0.402), (4.31, 0.29), (4.46, 0.081)],
        red,
        24,
        24,
    )
    rod(0, 4.41, 0, 0.2, 0.044, brass, GOLD)
    ball(0, 4.605, 0, 0.117, brass, GOLD, 12, 6)
    for p in points:
        p.y *= 0.824
    export("lighthouse")


def barrel(x, y, z):
    lathe(
        (x, y, z),
        [(0, 0.171), (0.04, 0.19), (0.25, 0.207), (0.454, 0.19), (0.49, 0.17)],
        lambda i, j: tint([0xE89C4A, 0xCE7337, 0xC07C3E][i % 3]),
        POST,
        12,
    )
    for dy, r in [(0.06, 0.19), (0.38, 0.197), (0.463, 0.182)]:
        rod(x, y + dy - 0.02, z, 0.037, r + 0.009, iron, 24, 12)
    rod(x, y + 0.489, z, 0.01, 0.148, honey)


def crate(x, y, z):
    box(x, y + 0.195, z, 0.46, 0.39, 0.37, 0xB35F2F)
    for h in [0.042, 0.344]:
        box(x, y + h, z + 0.012, 0.49, 0.068, 0.4, honey)
    for s in [-1, 1]:
        box(x + 0.192 * s, y + 0.191, z + 0.191, 0.047, 0.31, 0.043, honey, b=0)
        box(x, y + 0.196, z + 0.213, 0.415, 0.05, 0.025, 0xFFBE66, angle=s * 0.644, b=0)


def workshop():
    for i in range(11):
        box((i - 5) * 0.225, 0.145, 0.117, 0.221, 0.139, 1.958, pick([wood, 0xC9773E, 0xDD8445]))
    for x in [-1.1, 0, 1.1]:
        for z in [-0.71, 0.97]:
            rod(x, -1.5, z, 1.614, 0.121, wood, PILE)
    for i in range(11):
        x = (i - 5) * 0.18
        h = 2.41 - abs(x) * 0.68
        box(x, h / 2 + 0.11, -0.692, 0.175, h, 0.1, wood, b=0)
        box(x, (h + 1.593) / 2 + 0.11, 0.633, 0.174, h - 1.593, 0.087, pick([wood, honey, 0xBD6429]))
    for s in [-1, 1]:
        for i in range(9):
            box(s, 1, -0.64 + i * 0.158, 0.106, 1.531, 0.154, pick([wood, 0xDC8441, 0xBD652E]))
        for y in [0.32, 1.53]:
            box(s * 1.034, y, -0.034, 0.096, 0.125, 1.47, dark)
        box(s * 0.968, 1, 0.636, 0.15, 1.73, 0.148, dark)
        # Sliding plank doors under an iron runner.
        for i in range(4):
            box(
                s * (0.487 + i * 0.176),
                0.929,
                0.712,
                0.171,
                1.42,
                0.092,
                [0x228988, 0x187675, 0x349499, 0x267B83][i],
            )
        for y in [0.311, 1.536]:
            box(0.75 * s, y, 0.778, 0.754, 0.098, 0.066, 0xFFCE83)
        box(0.753 * s, 0.92, 0.776, 0.089, 1.297, 0.057, 0xF7B766, angle=-s * 0.453)
        for x in [0.493, 0.986]:
            disk(x * s, 1.71, 0.759, 0.064, 0.047, iron, 24, 9)
            disk(x * s, 1.71, 0.8, 0.031, 0.027, brass, GOLD, 7)
        box(0.455 * s, 0.821, 0.797, 0.049, 0.232, 0.05, brass, GOLD)
    # A warm cross-light in a painted frame facing the beach.
    box(-1.077, 1.054, -0.083, 0.082, 0.846, 0.859, dark, b=0)
    box(-1.13, 1.054, -0.083, 0.036, 0.708, 0.728, teal, b=0)
    box(-1.154, 1.054, -0.083, 0.022, 0.574, 0.59, cord, WINDOW, b=0)
    box(-1.176, 1.054, -0.083, 0.041, 0.642, 0.051, honey, b=0)
    box(-1.176, 1.054, -0.083, 0.041, 0.047, 0.679, honey, b=0)
    box(-1.17, 0.694, -0.083, 0.211, 0.076, 0.913, honey)
    box(0, 1.679, 0.697, 2.36, 0.082, 0.085, iron, 24)
    box(0, 1.778, 0.708, 2.39, 0.123, 0.165, dark)
    roof(1.92, 1.22, 1.64, 0.874, -0.041, [0x2686A3, 0x29999D, 0x42BCBE, 0x558FCA, 0x56ADB9], True)
    for h in [0.25, 0.82]:
        box(0, h, -0.367, 1.8, 0.067, 0.46, honey, b=0)
        for i in range(5):
            p = ((i - 2) * 0.275, h + 0.03, -0.282)
            lathe(
                p,
                [(0, 0.084), (0.127, 0.12), (0.194, 0.06), (0.245, 0.069)],
                pick([0xEF9345, 0x91D9BC, 0x3FADC2]),
                24,
                6,
            )
            rod(p[0], h + 0.27, p[2], 0.042, 0.074, cord, 16, 6)
    crate(-0.217, 0.217, 0.243)
    crate(-0.24, 0.609, 0.17)
    barrel(0.231, 0.222, 0.39)
    barrel(-1.023, 0.22, 0.967)
    # Hoist and a suspended tackle.
    box(0, 2.366, 0.882, 0.14, 0.147, 1.063, dark)
    box(0, 2.366, 1.351, 0.166, 0.169, 0.083, brass, GOLD)
    stick((0, 2.04, 0.652), (0, 2.308, 1.026), 0.046, wood)
    stick((0, 2.42, 1.216), (0.785, 1.76, 0.77), 0.018, cord, 16, 5)
    rod(0, 1.677, 1.245, 0.74, 0.021, cord, 16)
    disk(0, 1.72, 1.184, 0.096, 0.118, wood, POST)
    disk(0, 1.72, 1.3, 0.053, 0.019, brass, GOLD)
    pipe(
        [(0, 1.67, 1.244), (0, 1.544, 1.244), (0.059, 1.487, 1.244), (0.13, 1.52, 1.244), (0.131, 1.61, 1.244)],
        0.019,
        iron,
        24,
        6,
    )
    for i in range(3, 5):
        box(0, 0.103 - i * 0.149, 1.177 + i * 0.124, 0.845, 0.087, 0.157, honey)
    for x in [-0.347, 0.347]:
        box(x, -0.525, 1.569, 0.089, 0.091, 0.551, wood, angle=0.879, axis="X")
    # A carved flying fish over the doorway.
    bead((-0.08, 2.011, 0.733), (0.438, 0.18, 0.058), milk, 10, 12, 5)
    bead((-0.149, 2.016, 0.781), (0.267, 0.127, 0.043), 0x35B4CB, 24, 10, 4)
    ball(-0.304, 2.052, 0.828, 0.026, iron)
    for s in [-1, 1]:
        stick((0.074, 2.014, 0.799), (0.219, 2.014 + s * 0.077, 0.799), [0.028, 0.073], red, 24, 8)
    lamp(-0.946, 1.246, 0.933)
    box(-0.946, 1.487, 0.831, 0.077, 0.06, 0.371, dark)
    # Cork floats and a diamond-mesh net.
    for k in range(2):
        for i in range(6):

            def knot(t):
                return (1.117, t * (1.5 - 0.43) + 0.43 - 0.23 * sin(i * pi / 5), -0.611 + 0.209 * i)

            for t in [0.23, 0.65]:
                a, b = knot(t if k else t + 0.34), knot(t + 0.34 if k else t)
                stick(a, (b[0], b[1], b[2] + 0.214), 0.011, cord, 16, 4)
    for i in range(3):
        x = 0.745 + i * 0.139
        y = 1.226 - 0.139 * (i % 2)
        rod(x, y, 0.888, 1.52 - y, 0.012, cord, 16, 5)
        lathe(
            (x, y, 0.888),
            [(-0.116, 0.031), (-0.084, 0.068), (-0.04, 0.073), (0.04, 0.065), (0.089, 0.032)],
            lambda u, j: tint([red, red, milk, red, red][j]),
            24,
            8,
        )
    pipe(
        [
            (
                -1.034 + (0.017 + i * 0.0023) * cos(i * 0.565),
                0.72 + 0.001 * i,
                0.973 + (0.017 + i * 0.0023) * sin(i * 0.565),
            )
            for i in range(48)
        ],
        0.015,
        cord,
        16,
        4,
    )
    hoop((0.979, 0.594, 0.905), 0.187, 0.056, lambda i, j: tint(red if j % 6 < 3 else milk), tag=16, n=24, m=6)
    for i in range(3):
        box(0, 0.103 - i * 0.149, 1.177 + i * 0.124, 0.845, 0.087, 0.157, honey)
    for x in [-0.347, 0.347]:
        box(x, -0.106, 1.29, 0.089, 0.091, 0.812, wood, angle=0.879, axis="X")
    export("workshop")


def bridge():
    # Spring spilling into a narrow, pebble-lined run.
    def shore(t):
        return 0.154 * sin(t * 4), 0.103 - 1.08 * max(0, t - 0.47) ** 1.36, 0.48 + 0.08 * sin(4 * t)

    rows = []
    for i in range(21):
        t = -0.92 + i * 0.112
        x, h, r = shore(t)
        r *= min(1, (1.33 - t) * 4)
        rows.append([(x + u * r, h - 0.005 * u * u, t) for u in [-1, 0, 1]])
    skin(rows, lambda i, j: tint(0x36D9D0 if i != 1 else 0x168DAB), WATER, reverse=True)
    for s in [-1, 1]:
        # The outflow sinks into gravel between the banks.
        for i in range(3):
            z = 1.03 + i * 0.131
            x, h, r = shore(z)
            bead((x + s * (0.36 - 0.073 * i), h - 0.114, z), (0.191, 0.23, 0.183), 0xAD9183, STONE, 7, 4)
        bead((s * 0.871, -0.563, 0.184), (0.408, 0.677, 0.468), 0x907B78, STONE, 8, 5)
        bead((s * 0.779, -0.367, 0.424), (0.305, 0.207, 0.263), 0x838F58, STONE, 7, 4)
        for i in range(11):
            z = -0.92 + i * 0.216
            x, h, r = shore(z)
            x += s * r
            bead(
                (x, h - 0.062, z),
                (0.19, 0.167, 0.199),
                pick([0x82849F, 0xD9AE85, 0xB09492, 0x938491]),
                STONE,
                7,
                3,
            )
            if i % 2:
                bead((x, h + 0.052, z), (0.16, 0.091, 0.153), 0x92C941, 19, 7, 3)
        x = 0.94 * s
        box(x, -0.124, 0, 0.471, 0.59, 0.849, 0xA38270, STONE, b=0.066)
        for i in range(5):
            z = 0.55 + 0.057 * i if s == 1 else 1.03 - 0.052 * i
            x, h, r = shore(z)
            x += s * r
            u = x + rand(-0.126, 0.126)
            H = h + rand(0.203, 0.44)
            stick((x, h, z), (u, H, z), 0.012, 0x86BC3A, LEAF, 4)
            if i % 2 == 0:
                rod(u, H - 0.036, z, 0.143, 0.028, 0xAC542D, 0, 6)
            leaf(x, h, z, rand(0, tau), 0.127, 0.31, 0.031)
    for x, z in [(0.02, 0.65), (-0.255, 0.831), (-0.053, 1.005)]:
        bead((x, shore(z)[1] + 0.013, z), (0.147, 0.072, 0.092), 0xF4D1AB, 26, 8, 3)
    for i in range(5):
        x = (i - 2) * 0.18
        bead((x, 0.064, -0.95), (0.197, 0.17 + 0.111 * cos(i * 3), 0.204), 0x819863, 18)

    def arch(x):
        return 0.195 + 0.421 * (1 - (x / 1.16) ** 2)

    for i in range(15):
        x = (i - 7) * 0.157
        box(
            x,
            arch(x),
            0,
            0.153 * hypot(1, 0.63 * x),
            0.085,
            0.874,
            pick([0xD68040, 0xEAA453, 0xE78B43]),
            OAK,
            -atan2(0.63 * x, 1),
            b=0.014,
        )
    for s in [-1, 1]:
        z = 0.41 * s
        for i in range(13):
            x = (i - 6) * 0.167
            box(
                x,
                arch(x) - 0.147,
                z,
                0.164 * hypot(1, 0.73 * x),
                0.23,
                0.188,
                pick([0xF1C389, 0xC09279, 0xD9A774]),
                STONE,
                -atan2(0.73 * x, 1),
                b=0.025,
            )
            if i % 3 == 1:
                bead((x, arch(x) - 0.051, z + s * 0.077), (0.119, 0.062, 0.093), 0x89C82E, 19, 7, 4)
                for j in range(3):
                    leaf(x + 0.05 * (j - 1), arch(x) - 0.019, z + s * 0.087, j, 0.087, -0.049 * (j + 1), 0.039)
        for x in [-0.99, -0.5, 0, 0.5, 0.99]:
            h = arch(x)
            box(x, h + 0.19, z, 0.102, 0.531, 0.102, wood)
            box(x, h + 0.443, z, 0.133, 0.064, 0.132, honey)
            ring(x, h + 0.319, z, 0.077, 0.019, cord, 16, 8)
        pipe([(x, arch(x) + 0.393, z) for x in [(i - 8) * 0.14 for i in range(17)]], 0.059, 0xB74028, 10, 8)
        for i in range(4):
            pipe(
                [
                    (x, arch(x) + 0.259 - 0.082 * sin(j * pi / 5), z)
                    for j in range(6)
                    for x in [i * 0.5 - 1 + j * 0.1]
                ],
                0.025,
                cord,
                16,
                5,
            )
        bouquet(s * 1.047, 0.26, 0.525, 0.148)
        lamp(s * 0.99, arch(0.99) + 0.693, s * -0.41, 0.92)
    export("stone_bridge")


def cafeFrame():
    plinth(0, -0.22, 2.43, 1.456, 0.173)
    for x in [-1.1, 1.1]:
        for z in [-0.87, 0.401]:
            box(x, 0.948, z, 0.127, 1.671, 0.132, wood)
            box(x, 0.259, z, 0.19, 0.183, 0.182, dark)
    for z in [-0.87, 0.401]:
        box(0, 1.706, z, 2.43, 0.133, 0.142, wood)
    for s in [-1, 1]:
        box(s * 0.978, -0.445, 0.942, 0.89, 1.111, 1.036, 0xAA7C68, 18, b=0)
        box(s * 0.978, 0.118, 0.942, 0.94, 0.087, 1.064, 0xF4BB85, 23)
        for j in range(4):
            box(
                s * 0.978,
                -0.018 - j * 0.142,
                1.461,
                0.879,
                0.132,
                0.059,
                pick([0xB96739, 0xDD9152]),
                OAK,
                b=0.009,
            )
    for i in range(3):
        box(0.194, -0.213 - i * 0.113, 0.619 + i * 0.229, 0.724, 0.647, 0.267, 0xE4B285, 23, b=0.018)
        box(0.194, 0.134 - i * 0.113, 0.627 + i * 0.229, 0.73, 0.068, 0.271, 0xEAB66B, b=0.016)


def site():
    cafeFrame()
    for x in [-1.1, 0, 1.1]:
        for s in [-1, 1]:
            box(x, 2.007, -0.22 + s * 0.421, 0.089, 0.111, 1.17, honey, OAK, s * 0.68, "X")
    box(0, 2.391, -0.22, 2.54, 0.112, 0.107, wood)
    for i in range(6):
        box(0, 0.236 + i * 0.154, -0.889, 2.14, 0.146, 0.102, [honey, 0xEEA862][i % 2], b=0)
    for i in range(5):
        box(-1.11, 0.225 + i * 0.16, -0.275, 0.081, 0.146, 1.213, honey, b=0)
    for i in range(5):
        box(
            0.794,
            0.206 + i * 0.081,
            0.943,
            1.27,
            0.071,
            0.235,
            pick([wood, honey, 0xEABA70]),
            angle=rand(-0.22, 0.17),
            axis="Y",
            b=0,
        )
    # Ladder, brass claw hammer, marking pencil and a rolled elevation.
    for x in [-0.952, -0.543]:
        box(x, 0.971, 0.699, 0.084, 1.78, 0.08, honey, angle=-0.325, axis="X")
    for i in range(6):
        box(-0.745, 0.28 + i * 0.268, 0.937 - i * 0.09, 0.437, 0.053, 0.072, wood, b=0)
    box(0, 0.855, 0.4, 0.097, 1.367, 0.12, wood)
    box(0, 1.112, 0.48, 0.846, 0.596, 0.06, 0x2987C2, 16)
    for x in [-0.414, 0.414]:
        rod(x, 0.793, 0.494, 0.639, 0.043, milk, 16)
    for x in [-0.237, 0.238, 0]:
        box(x, 1.058, 0.519, 0.016, 0.225, 0.015, milk, b=0)
    for h in [0.951, 1.172]:
        box(0, h, 0.522, 0.524, 0.017, 0.011, milk, b=0)
    for s in [-1, 1]:
        box(s * 0.13, 1.249, 0.52, 0.336, 0.021, 0.011, milk, angle=-s * 0.52, b=0)
    box(0.806, 0.62, 0.94, 0.485, 0.047, 0.055, red, angle=0.24, axis="Y")
    box(0.606, 0.632, 0.981, 0.114, 0.12, 0.247, iron, 24)
    box(-0.93, 0.237, 1.269, 0.462, 0.042, 0.036, 0xFFCC28, angle=-0.14, axis="Y")
    stick((-0.71, 0.237, 1.3), (-0.639, 0.237, 1.31), [0.023, 0.002], dark)
    lamp(-0.91, 0.385, 1.241)
    # A strand of bunting in the future awning colours.
    path = [(-1.11 + i * 0.222, 1.739 - 0.189 * sin(i * pi / 10), 0.502) for i in range(11)]
    pipe(path, 0.014, cord, 16, 4)
    for i, ((x, h, z), (x1, h1, _)) in enumerate(zip(path, path[1:])):
        skin(
            [
                [(x + 0.015, h, z), (x1 - 0.015, h1, z)],
                [(x + 0.103, h - 0.216, z + 0.049), (x + 0.122, h - 0.216, z + 0.049)],
            ],
            [pink, milk, teal, brass][i % 4],
            16,
            reverse=True,
        )
    rod(0.119, 0.176, -0.129, 0.299, 0.158, teal, 24)
    ring(0.119, 0.476, -0.129, 0.159, 0.019, milk, 16)
    stick((0.128, 0.435, -0.123), (0.228, 0.752, -0.167), 0.025, wood)
    box(0.228, 0.764, -0.158, 0.133, 0.142, 0.064, 0xFFEDB2, 16, angle=-0.32, b=0)
    export("cafe_site")


def patio(x, c):
    z = 1.069
    rod(x, 0.16, z, 0.487, 0.037, dark, POST, 6)
    rod(x, 0.587, z, 0.059, 0.243, 0xFFC573, 10, 14)
    rod(x, 0.625, z, 0.719, 0.019, brass, GOLD, 6)
    for s in [-1, 1]:
        a = x + 0.296 * s
        rod(a, 0.349, z, 0.054, 0.133, c, 10)
        for dz in [-0.065, 0.065]:
            for dx in [-0.061, 0.061]:
                rod(a + dx, 0.143, z + dz, 0.241, 0.019, wood, POST, 4)
            rod(a + 0.104 * s, 0.38, z + dz, 0.268, 0.02, wood, POST, 4)
        box(a + 0.106 * s, 0.598, z, 0.043, 0.096, 0.213, c, b=0)
    for i in range(10):
        rows = []
        for r, h in [(0.018, 1.421), (0.24, 1.361), (0.43, 1.22), (0.427, 1.172)]:
            rows.append(
                [
                    (x + r * cos(a), h - (0.045 if j == 1 and r > 0.32 else 0), z + r * sin(a))
                    for j in range(3)
                    for a in [(i + j * 0.5) * tau / 10]
                ]
            )
        skin(rows, c if i % 2 == 0 else milk, CANOPY)
    ball(x, 1.431, z, 0.049, brass, GOLD)
    rod(x + 0.088, 0.65, z + 0.114, 0.087, 0.051, milk, 0)
    rod(x + 0.088, 0.736, z + 0.114, 0.008, 0.042, dark, 0)


def cafe():
    cafeFrame()
    box(0, 0.935, -0.371, 2.173, 1.53, 0.991, milk, 13)
    for s in [-1, 1]:
        box(s * 1.06, 0.942, 0.23, 0.107, 1.523, 0.38, milk, 13)
        box(s * 1.094, 0.907, -0.269, 0.058, 0.874, 0.659, dark)
        box(s * 1.126, 0.907, -0.269, 0.045, 0.757, 0.572, 0xFFB941, WINDOW)
        for h in [0.76, 1.088]:
            box(s * 1.148, h, -0.27, 0.035, 0.048, 0.581, wood, b=0)
        box(s * 1.146, 0.91, -0.263, 0.035, 0.793, 0.054, wood, b=0)
        for i in range(5):
            box(s * 1.084, 1.763 + i * 0.134, -0.217, 0.108, 0.156, 1.28 - i * 0.24, milk, 13, b=0)
    roof(2.68, 0.883, 1.698, 0.674, -0.229, [0xE63956, 0xFE685A, 0xEA4651, 0xD13946, 0xFF8159])
    box(-0.803, 2.201, -0.404, 0.284, 0.834, 0.296, 0xA4553E, 12)
    box(-0.803, 2.6, -0.404, 0.362, 0.124, 0.379, 0xD87945, 12)
    box(-0.803, 2.673, -0.404, 0.235, 0.028, 0.245, dark, 0, b=0)
    # Split-pane door and deep window with cakes on two shelves.
    box(0.643, 0.946, 0.295, 0.835, 1.52, 0.262, 0x602723)
    for i in range(6):
        box(0.354 + i * 0.116, 0.904, 0.473, 0.113, 1.397, 0.095, teal)
    box(0.643, 1.196, 0.527, 0.552, 0.609, 0.048, cord)
    box(0.643, 1.196, 0.552, 0.481, 0.542, 0.037, 0xFFB94D, WINDOW)
    box(0.643, 1.197, 0.582, 0.027, 0.567, 0.037, wood, b=0)
    box(0.643, 1.197, 0.587, 0.512, 0.029, 0.039, wood, b=0)
    ball(0.423, 0.793, 0.573, 0.05, brass, GOLD)
    box(-0.424, 0.953, 0.164, 1.297, 1.357, 0.055, 0xFF9837, WINDOW)
    box(-0.424, 0.368, 0.411, 1.343, 0.408, 0.212, 0xCB663F, 12)
    for x in [-1.046, 0.195]:
        box(x, 0.961, 0.492, 0.098, 1.517, 0.172, wood)
    for y in [0.57, 0.945, 1.377]:
        box(-0.425, y, 0.405, 1.27, 0.07, 0.468, honey)
    skin([[(x, y, 0.567) for x in [-1, 0.17]] for y in [0.58, 1.39]], milk, GLASS)
    for i in range(4):
        x = -0.868 + i * 0.288
        rod(x, 0.613, 0.435, 0.123, 0.117, 0xC35F27, 0, 8)
        rod(x, 0.733, 0.435, 0.061, 0.118, milk if i % 2 else pink, 16, 10)
        ball(x, 0.822, 0.435, 0.048, red, 0, 6)
        bead((x, 1.064, 0.416), (0.127, 0.088, 0.083), 0xFFAA36, 16, 8, 4)
        for dx in [-0.051, 0.036]:
            box(x + dx, 1.141, 0.435, 0.029, 0.017, 0.079, cord, 16, b=0)
    # Fabric swags. The lower edge dips once on each stripe.
    for i in range(9):
        x = (i - 4) * 0.171 - 0.423
        skin(
            [
                [
                    (x + u * 0.0857, h - (0.066 * (1 - u * u) if j == 3 else 0), z)
                    for u in [-1, -0.65, 0, 0.65, 1]
                ]
                for j, (h, z) in enumerate([(1.73, 0.376), (1.668, 0.593), (1.471, 0.814), (1.398, 0.816)])
            ],
            0xFC3D62 if i % 2 == 0 else milk,
            AWNING,
            reverse=True,
        )
    # Hanging cup, brass saucer, curled steam.
    box(0.723, 2.04, 0.615, 0.07, 0.089, 0.622, dark)
    for x in [0.532, 0.93]:
        rod(x, 1.86, 0.881, 0.174, 0.019, dark, 24, 5)
    disk(0.736, 1.832, 0.835, 0.315, 0.084, dark, 24, 20)
    hoop((0.736, 1.832, 0.924), 0.292, 0.021, brass, n=20, m=4)
    lathe((0.714, 1.702, 0.962), [(0, 0.059), (0.068, 0.119), (0.173, 0.143)], milk, 16, 11)
    rod(0.714, 1.877, 0.962, 0.008, 0.125, dark, 0)
    hoop((0.853, 1.8, 0.953), 0.057, 0.017, milk, tag=16, n=10, m=4)
    bead((0.719, 1.691, 0.974), (0.196, 0.027, 0.085), brass, GOLD)
    for x in [0.687, 0.775]:
        pipe([(x + 0.016 * sin(i * 1.62), 1.891 + 0.031 * i, 0.969) for i in range(5)], 0.012, milk, 16, 4)
    for s, c in [(-1, 0x35B8B0), (1, 0xFFB120)]:
        patio(s * 0.995, c)
        bouquet(s * 1.222, 0.164, 0.552, 0.129)
    for i in range(2):
        path = [(-1.28 + i * 1.28 + k * 0.16, 1.746 - 0.156 * sin(k * pi / 8), 0.877) for k in range(9)]
        pipe(path, 0.011, dark, 24, 4)
        for x, y, z in path[1::2]:
            ball(x, y - 0.035, z, 0.044, 0xFFD76C, LAMP, 6)
    for i in range(3):
        box(0.161, -0.202 - i * 0.125, 1.27 + i * 0.115, 0.753, 0.069, 0.152, 0xE7AD70, 23)
        box(0.161, -0.464 - i * 0.125, 1.255 + i * 0.115, 0.726, 0.49, 0.136, 0xB17347, b=0)
    box(-0.375, -0.416, 0.86, 0.352, 0.843, 0.783, wood, b=0)
    # Chalk menu with a little plated slice.
    box(-0.365, 0.396, 1.089, 0.338, 0.466, 0.047, wood)
    box(-0.365, 0.412, 1.117, 0.274, 0.383, 0.024, 0x17424B, 0, b=0)
    for x in [-0.501, -0.23]:
        for s in [-1, 1]:
            box(x, 0.319, 1.015 + s * 0.08, 0.033, 0.652, 0.052, honey, angle=-s * 0.23, axis="X", b=0)
    for i in range(3):
        box(-0.38, 0.31 + 0.049 * i, 1.14, 0.181 - 0.029 * (i % 2), 0.012, 0.013, milk, 16, b=0)
    box(-0.368, 0.492, 1.141, 0.127, 0.078, 0.018, pink, 16, b=0)
    ball(-0.366, 0.55, 1.141, 0.031, red, 0, 5)
    export("cafe")


greenhouse()
lighthouse()
workshop()
bridge()
site()
cafe()
