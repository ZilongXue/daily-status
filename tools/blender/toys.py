"""Generate the painted furniture in one indexed batch per toy.

Run with bpy from the repository root, python tools/blender/toys.py site/models/toys
"""

from contextlib import contextmanager
import json
import random
import struct
import sys
from pathlib import Path
from math import sin, cos, pi, tau, sqrt
from common import OUT, Vector as V, bpy
from mathutils import Matrix
from mathutils.bvhtree import BVHTree

X, Y, Z = (V(a) for a in [(1, 0, 0), (0, 1, 0), (0, 0, 1)])
O = (0, 0, 0)
# Alpha encodes surface, projection and moving parts. See toys3d.js.
OAK, BRICK, LIME, BRASS, IRON, CLOTH, END, MOSS, LEAF, ENAMEL, COPPER = 10, 12, 13, 14, 15, 16, 17, 19, 22, 24, 25
POST, BOARD, GLASS, FIRE, KNIT, GINGHAM, PETAL, WICKER, SEAM, PAPER, ROCK, BLOSSOM, BLINK = (
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    64,
)
wood, honey, bark, dark, cream, white, gold, cord = (
    0xBC6234,
    0xF7AE4C,
    0x873D26,
    0x4D2131,
    0xFFE7AC,
    0xFFF8E7,
    0xFFC344,
    0xFFCB78,
)
red, rose, blush, peach, teal, aqua, navy, green, lime, plum = (
    0xDB2442,
    0xFF5182,
    0xFF99B2,
    0xFF8442,
    0x0A8D92,
    0x66E1C7,
    0x193953,
    0x38A445,
    0xB8E840,
    0x8F60C9,
)
points, faces, inks, tags = [], [], [], []
transform = Matrix.Identity(4)
motion = 0


@contextmanager
def frame(p=O, rx=0, ry=0, rz=0, k=1, move=False):
    global transform, motion
    saved = transform, motion
    transform = (
        transform
        @ Matrix.Translation(p)
        @ Matrix.Rotation(ry, 4, "Y")
        @ Matrix.Rotation(rz, 4, "Z")
        @ Matrix.Rotation(rx, 4, "X")
        @ Matrix.Scale(k, 4)
    )
    if move:
        motion = 128
    try:
        yield
    finally:
        transform, motion = saved


def tint(c, k=1):
    return tuple(min(1, ((c >> s & 255) / 255) ** 2.2 * k) for s in (16, 8, 0))


def skin(rows, c, tag, loop=True, caps=True, reverse=False):
    n, start = len(rows[0]), len(points)
    for j, row in enumerate(rows):
        for i, p in enumerate(row):
            points.append(transform @ V(p))
            inks.append(c(i, j) if callable(c) else tint(c))
            tags.append(tag + motion)
        if j:
            a = start + (j - 1) * n
            for i in range(n if loop else n - 1):
                b = a + i
                d = a + (i + 1) % n
                f = (b, d, d + n, b + n)
                faces.append(f[::-1] if reverse else f)
    if caps:
        faces.extend([tuple(reversed(range(start, start + n))), tuple(range(len(points) - n, len(points)))])


def angles(n):
    return [i * tau / n for i in range(n)]


def pipe(path, r, c, tag=OAK, n=7, caps=True):
    pts = list(map(V, path))
    rows = []
    for i, p in enumerate(pts):
        t = (pts[min(i + 1, len(pts) - 1)] - pts[max(0, i - 1)]).normalized()
        if not i:
            u = t.orthogonal().normalized()
        u = (u - u.dot(t) * t).normalized()
        v = t.cross(u)
        radius = r[i] if isinstance(r, list) else r
        rows.append([p + radius * (u * cos(a) + v * sin(a)) for a in angles(n)])
    skin(rows, c, tag, True, caps)


def rod(a, b, r, c, tag=OAK, n=7):
    pipe([a, b], r, c, tag, n)


def lathe(p, profile, c, tag=ENAMEL, n=12, aspect=1):
    x, y, z = p
    skin([[(x + aspect * r * cos(a), y + h, z - r * sin(a)) for a in angles(n)] for h, r in profile], c, tag)


def ball(p, r, c, tag=ENAMEL, n=8, m=4):
    x, y, z = (r, r, r) if isinstance(r, (int, float)) else r
    lathe(p, [(y * sin(t), z * cos(t)) for t in [(j / m - 0.5) * 2.93 for j in range(m + 1)]], c, tag, n, x / z)


def ring(p, r, w, c=gold, tag=BRASS, n=14, m=5, axis=Y):
    v = V(axis).normalized()
    u = v.orthogonal().normalized()
    t = v.cross(u)
    rows = []
    for a in angles(n) + [0]:
        d = u * cos(a) + t * sin(a)
        rows.append([V(p) + d * (r + w * cos(b)) - v * w * sin(b) for b in angles(m)])
    skin(rows, c, tag, True, False)


def box(p, size, c, tag=OAK, b=0.015):
    x, y, z = p
    l, h, w = [a * 0.5 for a in size]
    b = min(l * 0.86, h * 0.86, w * 0.86, b)
    rows = []
    for dy, f in ([(-h, b * 0.72), (-h + b, 0), (h - b, 0), (h, b * 0.72)] if b else [(-h, 0), (h, 0)]):
        rows.append(
            [
                (x + sx * (l - (f if i else b)), y + dy, z + sz * (w - (b if i else f)))
                for sx, sz in [(1, 1), (1, -1), (-1, -1), (-1, 1)]
                for i in (([1, 0] if sx * sz < 0 else [0, 1]) if b else [0])
            ]
        )
    skin(rows, c, tag)


def prism(shape, z, d, c, tag=ENAMEL):
    skin([[(x, y, z + t) for x, y in shape] for t in [-d / 2, d / 2]], c, tag)


def flower(p, r, c=rose, rx=-0.55):
    with frame(p, rx=rx, k=r):
        for a in angles(5):
            with frame(rz=a):
                ball((0, 0.55, 0.07), (0.37, 0.5, 0.23), c, CLOTH, 5, 2)
        ball((0, 0, 0.2), (0.36, 0.36, 0.23), gold, ENAMEL, 6, 2)


def leaf(p, l, angle, c=green, rx=0.25):
    with frame(p, rz=angle, rx=rx, k=l):
        lathe(O, [(0, 0.015), (0.39, 0.10), (0.69, 0.078), (1, 0.006)], c, LEAF, 5, 2.3)


def button(p, r, c=gold):
    ball(p, (r, r, r * 0.62), c, BRASS, 7, 3)


def lantern(p, k=1):
    with frame(p, k=k):
        lathe(
            O,
            [
                (-0.15, 0.087),
                (-0.125, 0.112),
                (-0.099, 0.097),
                (0.101, 0.102),
                (0.12, 0.132),
                (0.146, 0.083),
                (0.186, 0.038),
            ],
            navy,
            ENAMEL,
            10,
        )
        lathe(O, [(-0.099, 0.096), (-0.06, 0.117), (0.078, 0.117), (0.101, 0.102)], 0xFFCE61, GLASS, 10)
        for a in angles(4):
            with frame(ry=a + 0.79):
                rod((0, -0.12, 0.104), (0, 0.116, 0.113), 0.012, navy, ENAMEL, 5)
        ball((0, 0.181, 0), 0.035, gold, BRASS, 7, 3)
        ring((0, 0.234, 0), 0.056, 0.012, n=9, m=4, axis=Z)


rays = []
for i in range(24):
    a, h = i * 2.39996, (i + 0.5) / 12 - 1
    rays.append(V((cos(a) * sqrt(1 - h * h), sin(a) * sqrt(1 - h * h), h)))


def export(name):
    # Keep even the rectangular bounds (including trim) within the original footprint.
    fit = {"cabin": 0.966, "lights": 0.953, "lamppost": 0.951, "snowman": 0.983}.get(name, 1)
    for p in points:
        p.x *= fit
        p.z *= fit
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points, [], faces)
    mesh.update()
    mesh.calc_loop_triangles()
    bvh = BVHTree.FromPolygons(points, faces)
    data = bytearray()
    scale = max(abs(a) for p in points for a in p) * 1.00001
    depth = 0.12 * min(scale, 1.5)
    for v, col, tag in zip(mesh.vertices, inks, tags):
        p, n = v.co, v.normal
        total = 0
        for d in rays:
            weight = n.dot(d)
            if weight > 0:
                dist = bvh.ray_cast(p + n * 0.00036, d, depth)[3]
                if dist is not None:
                    total += weight * (1 - dist / depth)
        ao = 1 - 0.69 * min(1, total / 6)
        if name == "tent":
            ao = 0.58 + 0.42 * ao
        if tag % 128 in (FIRE, GLASS) or tag % 128 >= BLINK:
            ao = 1
        data.extend(
            struct.pack(
                "<3h2x3bx4B",
                *(round(x * 32767 / scale) for x in p),
                *(round(x * 127) for x in n),
                *(round(x * ao * 255) for x in col),
                tag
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
        min=[round(min(a) * 32767 / scale) for a in zip(*points)],
        max=[round(max(a) * 32767 / scale) for a in zip(*points)],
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
        "nodes": [{"mesh": 0, "scale": [scale] * 3}],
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
    out = Path(OUT)
    out.mkdir(exist_ok=True, parents=True)
    budget = 9000 if name in ("cabin", "balloon", "windmill", "sakura") else 6000
    assert len(glb) <= 110000 and nidx // 3 <= budget, name
    assert all(
        a <= b for a, b in zip([t >> 7 for t in tags], [t >> 7 for t in tags[1:]])
    ), "Group moving parts last"
    file = "tent_quilt" if name == "tent" else name
    (out / (file + ".glb")).write_bytes(glb)
    print(name, nidx // 3, len(glb))
    bpy.data.meshes.remove(mesh)
    for arr in (points, faces, inks, tags):
        arr.clear()


def bird(p, k=1):
    with frame(p, ry=-0.72, k=k):
        ball((0, 0.083, 0), (0.092, 0.088, 0.119), 0x249FD1, CLOTH, 10, 5)
        ball((0, 0.089, 0.058), (0.078, 0.071, 0.082), cream, CLOTH)
        ball((0, 0.173, 0.046), 0.088, 0x43C4E1, CLOTH, 10, 5)
        for s in (-1, 1):
            ball((s * 0.083, 0.105, -0.013), (0.034, 0.06, 0.08), teal, CLOTH, 7, 3)
            ball((s * 0.053, 0.19, 0.113), 0.015, dark, ENAMEL, 6, 3)
            rod((s * 0.031, 0.015, 0), (s * 0.031, 0.015, 0.075), 0.012, peach, ENAMEL, 5)
        rod((0, 0.166, 0.113), (0, 0.151, 0.202), [0.037, 0.004], gold, ENAMEL, 8)
        rod((0, 0.073, -0.065), (0, 0.152, -0.19), [0.026, 0.036], navy, CLOTH)


def mailbox():
    # A honey yellow rural letter box, raised flag and sealed note.
    box((0, 0.577, -0.243), (0.125, 1.154, 0.13), wood, POST, 0.021)
    for y, r in [(0.12, 0.103), (0.175, 0.082), (1.10, 0.09), (1.15, 0.107)]:
        lathe(
            (0, y, -0.243),
            [(-0.025, r * 0.78), (-0.013, r), (0.016, r), (0.023, r * 0.81)],
            teal if y < 1.14 else gold,
            ENAMEL,
            10,
        )
    ball((0, 1.204, -0.243), 0.056, gold, BRASS)
    box((0, 0.526, 0.035), (0.291, 0.074, 0.608), honey)
    rod((0, 0.31, -0.223), (0, 0.51, 0.186), 0.034, wood, BOARD, 8)
    for s in (-1, 1):
        box((s * 0.109, 0.505, 0.019), (0.035, 0.087, 0.596), bark, BOARD)

    def hood(z, w, c, d):
        shape = [(-w, 0.552), (w, 0.552)] + [(w * cos(a * pi / 12), 0.78 + w * sin(a * pi / 12)) for a in range(13)]
        prism(shape, z, d, c)

    hood(0.041, 0.145, 0xFFB723, 0.445)
    hood(0.265, 0.151, red, 0.027)
    hood(0.283, 0.134, 0xFFCE53, 0.014)
    box((0, 0.767, 0.297), (0.214, 0.056, 0.02), bark, ENAMEL)
    with frame((0, 0.714, 0.328), rx=-0.38, rz=-0.08):
        box(O, (0.173, 0.129, 0.016), white, CLOTH, 0.006)
        prism([(-0.084, 0.061), (0, -0.015), (0.084, 0.061)], 0.012, 0.008, cream, CLOTH)
        ball((0, -0.006, 0.025), (0.024, 0.023, 0.01), red)
    rod((0.153, 0.718, 0.136), (0.153, 0.987, 0.136), 0.014, red, ENAMEL)
    box((0.153, 0.959, 0.188), (0.027, 0.082, 0.117), red, ENAMEL)
    rod((0.14, 0.721, 0.136), (0.179, 0.721, 0.136), 0.035, gold, BRASS, 10)
    bird((0.008, 0.919, 0.015), 0.91)
    for i in range(5):
        leaf((0, 0.026, -0.2), 0.19, 0.5 * (i - 2), green if i % 2 else lime, 0.69)
    flower((0.024, 0.136, -0.104), 0.069)


def snowman():
    for y, r in [(0.262, 0.311), (0.532, 0.26), (0.873, 0.247)]:
        ball((0, y, -0.028), (r, r * 0.953, r), white, CLOTH, 16, 9)
    for s in (-1, 1):
        ball((s * 0.088, 0.905, 0.203), (0.029, 0.042, 0.023), dark)
        ball((s * 0.088 - 0.008, 0.92, 0.225), 0.009, white, ENAMEL, 5, 2)
        ball((s * 0.14, 0.851, 0.165), (0.052, 0.026, 0.024), blush, CLOTH)
        pipe(
            [(s * 0.203, 0.525, 0), (s * 0.337, 0.566, 0.022), (s * 0.455, 0.722, 0.036), (s * 0.511, 0.74, 0.04)],
            [0.033, 0.026, 0.019, 0.011],
            bark,
            POST,
        )
        rod((s * 0.419, 0.668, 0.032), (s * 0.482, 0.625, 0.049), [0.018, 0.012], wood)
        rod((s * 0.46, 0.72, 0.034), (s * 0.461, 0.79, 0.014), 0.012, bark)
    for i in range(-2, 3):
        ball((i * 0.033, 0.784 + i * i * 0.006, 0.202), 0.011, dark, ENAMEL, 6, 2)
    pipe(
        [(0, 0.862, 0.181), (0, 0.859, 0.237), (-0.006, 0.856, 0.326), (-0.016, 0.87, 0.368)],
        [0.043, 0.053, 0.023, 0.007],
        0xFF730B,
        ENAMEL,
        10,
    )
    for y, z in [(0.558, 0.234), (0.4, 0.266), (0.244, 0.284)]:
        ball((0, y, z), 0.033, navy, ENAMEL)
    with frame((0, 0.692, -0.025), rz=-0.083):
        lathe(
            O,
            [(-0.084, 0.21), (-0.069, 0.256), (-0.038, 0.275), (0.046, 0.27), (0.073, 0.237), (0.08, 0.201)],
            0x1863B9,
            KNIT,
            19,
        )
        for y in [-0.04, 0.021]:
            ring((0, y, 0), 0.272, 0.008, aqua, KNIT, 18, 4)
        with frame((0.168, -0.166, 0.198), rx=-0.25, rz=0.22):
            box(O, (0.123, 0.343, 0.063), 0x1467C9, KNIT, 0.029)
            for y in [-0.122, -0.065]:
                box((0, y, 0), (0.127, 0.029, 0.067), cream, KNIT)
            for i in range(5):
                rod((i * 0.023, -0.159, 0), (i * 0.024, -0.205, 0.008), 0.009, aqua, KNIT, 5)
    with frame((0, 1.042, -0.024), rz=-0.14):
        lathe(
            O,
            [
                (-0.028, 0.206),
                (-0.022, 0.247),
                (0.008, 0.253),
                (0.022, 0.209),
                (0.023, 0.15),
                (0.215, 0.177),
                (0.237, 0.157),
            ],
            navy,
            CLOTH,
            18,
        )
        lathe(O, [(0.028, 0.16), (0.041, 0.162), (0.103, 0.169), (0.108, 0.16)], red, KNIT, 18)
        for a in [-1.14, 0.57]:
            leaf((0.088, 0.071, 0.133), 0.133, a, green)
        for i in range(3):
            ball((0.066 + i * 0.034, 0.083 + 0.026 * (i % 2), 0.15), 0.027, rose)
        ball((0, 0.232, 0), (0.155, 0.025, 0.155), white, CLOTH, 12, 4)


def campfire():
    for i, a in enumerate(angles(10)):
        with frame(ry=a):
            with frame((0, 0.069, 0.406), rz=0.11 * cos(i * 12.4)):
                ball(
                    O,
                    (0.144, 0.085 + 0.022 * sin(i * 4), 0.1),
                    [0x674D56, 0x806455, 0x554556, 0x76594A][i % 4],
                    ROCK,
                    8,
                    4,
                )
    for i, a in enumerate(angles(7)):
        with frame(ry=a):
            rod((0, 0.074, 0.34), (0, 0.146, -0.058), 0.061, bark, BOARD, 8)
            rod((0, 0.074, 0.339), (0, 0.073, 0.35), 0.052, honey, END, 8)
            ball((0, 0.12, 0.244), (0.042, 0.038, 0.05), 0xFF470C, FIRE, 6, 3)
    # Enamel kettle on a forked spit.
    for s in [-1, 1]:
        rod((s * 0.348, 0.03, -0.13), (s * 0.313, 0.767, -0.14), [0.03, 0.018], wood, POST)
        rod((s * 0.315, 0.622, -0.14), (s * 0.327, 0.753, -0.058), 0.016, bark)
    rod((-0.408, 0.703, -0.097), (0.408, 0.703, -0.097), 0.025, bark)
    with frame((0.088, 0.504, -0.096)):
        lathe(O, [(-0.074, 0.086), (-0.061, 0.12), (0.02, 0.146), (0.068, 0.123), (0.076, 0.118)], teal, ENAMEL, 14)
        ring((0, 0.064, 0), 0.122, 0.012, cream, ENAMEL)
        lathe(O, [(0.071, 0.126), (0.094, 0.083), (0.102, 0.027)], navy, ENAMEL, 12)
        ball((0, 0.115, 0), 0.026, gold, BRASS, 7, 3)
        pipe(
            [(0.143 * cos(i * pi / 10), 0.043 + 0.172 * sin(i * pi / 10), 0.021) for i in range(11)],
            0.009,
            navy,
            IRON,
            5,
        )
        for s in (-1, 1):
            ball((s * 0.136, 0.038, 0.02), 0.02, gold, BRASS, 6, 3)
    with frame(move=True):
        for i, (x, z, h, w, c) in enumerate(
            [
                (0, 0.077, 0.429, 0.158, 0xFF460C),
                (-0.147, 0.069, 0.292, 0.079, 0xFF7109),
                (0.136, 0.098, 0.266, 0.097, 0xFF6008),
                (0.029, 0.179, 0.306, 0.117, 0xFFAE0E),
                (-0.065, 0.19, 0.223, 0.087, 0xFF9614),
                (0.013, 0.255, 0.145, 0.064, 0xFFF16A),
            ]
        ):
            path = [
                (x + w * dx * (-1) ** i, 0.117 + h * y, z)
                for dx, y in [(0, 0), (0.08, 0.22), (-0.07, 0.49), (0.3, 0.8), (0.17, 1)]
            ]
            pipe(path, [w * t for t in [0.69, 1, 0.76, 0.34, 0.024]], c, FIRE, 9)
        for i in range(12):
            ball(
                (0.234 * cos(i * 2.4), 0.258 + i * 0.028, 0.117 + 0.118 * sin(i * 3)),
                (0.011, 0.024, 0.012),
                gold if i % 2 else peach,
                FIRE,
                5,
                2,
            )


def mushrooms():
    for index, (p, h, r, c) in enumerate(
        [
            ((-0.164, 0, -0.07), 0.863, 0.418, 0xEC3443),
            ((0.38, 0, 0.25), 0.62, 0.293, 0xFF9732),
            ((0.365, 0, -0.324), 0.721, 0.236, rose),
        ]
    ):
        with frame(p, rz=[0.09, -0.113, -0.087][index]):
            lathe(
                O,
                [
                    (0, 0.32 * r),
                    (0.064, 0.403 * r),
                    (0.38 * h, 0.31 * r),
                    (0.52 * h, 0.244 * r),
                    (0.61 * h, 0.381 * r),
                ],
                cream,
                CLOTH,
                12,
            )
            with frame((0, h * 0.536, 0)):
                lathe(
                    O,
                    [(-0.022, 0.47 * r), (-0.008, 0.879 * r), (0.027, 0.953 * r), (0.066, 0.844 * r)],
                    0xF5AE69,
                    CLOTH,
                    16,
                )
                lathe(
                    O,
                    [
                        (0, 0.921 * r),
                        (0.058 * h, 1.021 * r),
                        (0.215 * h, 0.857 * r),
                        (0.362 * h, 0.616 * r),
                        (0.434 * h, 0.337 * r),
                        (0.464 * h, 0.09 * r),
                    ],
                    c,
                    CLOTH,
                    15,
                )
                for j, a in enumerate(angles(8)):
                    with frame(ry=a + 0.19 * index):
                        with frame((0, 0.163 * h, 0.919 * r), rx=-0.42):
                            ball(O, (r * 0.135, r * 0.137, r * 0.047), white, CLOTH, 7, 3)
                for a in angles(4):
                    with frame(ry=a + 0.42):
                        with frame((0, 0.39 * h, 0.512 * r), rx=-1.04):
                            ball(O, (r * 0.159, r * 0.14, r * 0.036), cream, CLOTH, 7, 3)
            for s in [-1, 1]:
                ball((s * r * 0.115, 0.316 * h, 0.31 * r), (0.013, 0.022, 0.013), dark, ENAMEL, 6, 2)
                ball((s * r * 0.207, 0.277 * h, 0.259 * r), (0.023, 0.012, 0.017), blush, CLOTH, 5, 2)
    for i in range(10):
        a = i * 2.39
        with frame((0.34 * cos(a), 0.008, 0.29 * sin(a)), ry=-a):
            leaf(O, 0.24 + 0.061 * sin(i), -1.09, green if i % 3 else lime)
    flower((-0.247, 0.104, 0.235), 0.084, cream)
    # Tiny ladybird
    with frame((-0.186, 0.842, -0.03), rz=0.24):
        ball(O, (0.058, 0.048, 0.078), red)
        ball((0, 0.01, 0.067), 0.035, dark)
        for i in (-1, 1):
            ball((i * 0.033, 0.036, -0.02), 0.011, dark, ENAMEL, 5, 2)


def sakura():
    pipe(
        [
            (0, -0.04, 0),
            (-0.038, 0.209, 0.02),
            (0.067, 0.67, 0.071),
            (0.054, 1.06, -0.073),
            (-0.082, 1.42, -0.047),
            (0.068, 1.98, -0.175),
        ],
        [0.22, 0.138, 0.117, 0.102, 0.086, 0.025],
        bark,
        POST,
        11,
    )
    for a in angles(5):
        with frame(ry=a):
            pipe([(0, 0.269, 0), (0.142, 0.084, 0), (0.351, 0.018, 0.046)], [0.071, 0.088, 0.012], bark, POST)
    crowns = [
        (-0.41, 1.09, 0.703, 0.417),
        (-0.04, 1.21, 0.936, 0.34),
        (0.51, 1.38, 0.539, 0.407),
        (0.57, 1.22, -0.283, 0.386),
        (0.063, 1.41, -0.936, 0.421),
        (-0.52, 1.588, -0.64, 0.425),
        (-0.52, 1.697, 0.14, 0.444),
        (0.04, 1.705, 0.53, 0.458),
        (0.427, 1.796, -0.241, 0.463),
        (-0.08, 1.994, -0.53, 0.474),
        (-0.145, 2.073, 0.048, 0.479),
    ]
    pale = [0xFFADC1, 0xFFC6D4, 0xFFDDDB, 0xFF92AD, 0xF978A2]
    for j, (x, y, z, r) in enumerate(crowns):
        pipe(
            [(0.028, min(y - 0.51, 1.67), 0), (x * 0.65, y - 0.31, z * 0.54), (x, y, z)],
            [0.068, 0.049, 0.018],
            bark,
            POST,
            7,
        )
        with frame((x, y, z), k=r):
            ball(
                O,
                (0.927, 0.736, 0.92),
                lambda a, b: tint(
                    [0xD93873, 0xF14A81, 0xFF83A6, 0xFFADC4, 0xFFD1D9, 0xFFDAD5][b], 0.95 + 0.05 * cos(a * 17)
                ),
                BLOSSOM,
                10,
                5,
            )
            for i in range(5):
                with frame(ry=i * 2.4 + j):
                    h = 0.45 * sin(i * 1.724 + j)
                    w = 0.69 - 0.36 * abs(h)
                    ball(
                        (0, h, w),
                        (0.49, 0.426, 0.455),
                        lambda a, b: tint(pale[3 - b if h > 0 else 4 - b], 0.93 + 0.07 * cos(a * 5)),
                        BLOSSOM,
                        7,
                        3,
                    )
                    if i == 0:
                        leaf((0.168, h, w + 0.22), 0.519, -0.71, 0x76BB60, 0.75)
            for i in range(2):
                with frame(ry=j * 2.145 + i * 3.14):
                    with frame((0, 0.31, 0.909), rx=-0.46, k=0.275):
                        # Five scalloped petals around a raised centre.
                        outline = []
                        for a in angles(5):
                            for d, w in [(-0.57, 0.47), (-0.32, 0.9), (0, 1), (0.32, 0.9)]:
                                outline.append((-w * sin(a + d), w * cos(a + d), 0.18 * w))
                        skin(
                            [outline, [(x * 0.14, y * 0.14, 0.064) for x, y, z in outline]],
                            white if i % 2 else 0xFF618F,
                            CLOTH,
                            True,
                            False,
                            False,
                        )
                        rod((0, 0, 0.025), (0, 0, 0.173), 0.219, gold, ENAMEL, 5)
    for i in range(18):
        with frame(ry=2.4 * i):
            r = 0.3 + 0.519 * random.random()
            ball((r, 0.039 + 0.049 * random.random(), 0), (0.061, 0.018, 0.032), pale[i % 5], PETAL, 5, 2)


def star(p, r, c=gold, tag=BRASS):
    with frame(p, k=r):
        prism(
            [(-sin(a) * (0.51 if i % 2 else 1), cos(a) * (0.51 if i % 2 else 1)) for i, a in enumerate(angles(10))],
            0,
            0.23,
            c,
            tag,
        )


def telescope():
    for a in angles(3):
        with frame(ry=a + pi):
            rod((0, 0, 0.394), (0, 0.839, 0.063), [0.022, 0.044], wood, POST, 8)
            for y, z, r in [(0.05, 0.378, 0.029), (0.391, 0.24, 0.04), (0.785, 0.086, 0.049)]:
                rod((0, y - 0.024, z + 0.01), (0, y + 0.025, z - 0.01), r, gold, BRASS, 9)
            rod((0, 0.401, 0), (0, 0.46, 0.214), 0.014, navy)
    lathe(O, [(0.79, 0.098), (0.822, 0.13), (0.892, 0.13), (0.909, 0.089), (0.96, 0.066)], teal, ENAMEL, 14)
    for s in [-1, 1]:
        rod((s * 0.083, 0.885, 0), (s * 0.083, 1.045, 0), 0.024, gold, BRASS)
        rod((s * 0.086, 1.04, 0), (s * 0.137, 1.04, 0), 0.051, gold, BRASS, 10)
    with frame((0, 1.045, 0), rx=1.07):
        lathe(
            O,
            [
                (-0.46, 0.034),
                (-0.396, 0.042),
                (-0.391, 0.063),
                (-0.252, 0.07),
                (-0.228, 0.086),
                (0.296, 0.116),
                (0.33, 0.102),
            ],
            0xF8AC41,
            BRASS,
            16,
        )
        lathe(O, [(-0.143, 0.095), (-0.123, 0.101), (0.132, 0.112), (0.154, 0.109)], navy, ENAMEL, 16)
        for t, r, c in [
            (-0.456, 0.051, navy),
            (-0.381, 0.069, teal),
            (-0.251, 0.087, navy),
            (-0.15, 0.103, gold),
            (0.157, 0.117, gold),
            (0.276, 0.129, teal),
            (0.33, 0.13, gold),
        ]:
            lathe(
                O,
                [(t - 0.021, r * 0.93), (t - 0.017, r), (t + 0.016, r), (t + 0.024, r * 0.92)],
                c,
                BRASS if c == gold else ENAMEL,
                14,
            )
        ball((0, 0.34, 0), (0.109, 0.032, 0.109), 0x12749E, ENAMEL, 16, 5)
        ball((0.041, 0.37, -0.039), (0.031, 0.009, 0.026), white, ENAMEL)
        for a in angles(5):
            with frame(ry=a):
                star((0, 0, 0.11), 0.045)
    rod((0.112, 1.03, 0), (0.161, 0.746, -0.167), 0.015, gold, BRASS)
    ball((0.16, 0.745, -0.169), 0.041, wood)


def lamppost():
    lathe(
        O,
        [
            (0, 0.147),
            (0.049, 0.153),
            (0.076, 0.126),
            (0.084, 0.106),
            (0.35, 0.085),
            (0.406, 0.053),
            (1.097, 0.038),
            (1.168, 0.072),
            (1.22, 0.093),
        ],
        0x164858,
        ENAMEL,
        14,
    )
    for h, r in [(0.09, 0.104), (0.35, 0.084), (0.421, 0.058), (1.074, 0.049), (1.18, 0.08)]:
        ring((0, h, 0), r, 0.014, gold, BRASS, 12, 4)
    lathe(O, [(1.18, 0.06), (1.244, 0.164), (1.29, 0.168), (1.309, 0.118)], navy, ENAMEL, 12)
    lathe(O, [(1.27, 0.11), (1.347, 0.137), (1.503, 0.153), (1.561, 0.124)], 0xFFDE7B, GLASS, 12)
    for i, a in enumerate(angles(6)):
        with frame(ry=a + 0.524):
            pipe([(0, 1.27, 0.126), (0, 1.352, 0.146), (0, 1.54, 0.16)], 0.014, navy, ENAMEL, 6)
            button((0, 1.542, 0.162), 0.021)
    lathe(
        O,
        [(1.54, 0.139), (1.552, 0.206), (1.588, 0.197), (1.624, 0.148), (1.713, 0.065), (1.741, 0.045)],
        teal,
        ENAMEL,
        16,
    )
    ring((0, 1.568, 0), 0.199, 0.012, gold, BRASS, 16, 4)
    ball((0, 1.756, 0), 0.048, gold, BRASS, 10, 5)
    star((0, 1.422, 0.155), 0.073)
    for a in angles(6):
        with frame(ry=a):
            leaf((0, 0.08, 0.089), 0.22, 0.37, lime, 0.366)
    flower((0, 0.198, 0.144), 0.071)


def lights():
    # The live tree string follows the original spiral, including phase offsets.
    path = []
    for i in range(26):
        a, r, h = i * 0.9, 0.808 - 0.017 * max(0, i - 14), 0.874 + i * 0.047
        p = V((r * cos(a), h, r * sin(a)))
        path.append(p + Y * 0.114)
        rod(p + Y * 0.043, path[-1], 0.026, gold, BRASS, 5)
        lathe(
            p,
            [(-0.091, 0.013), (-0.034, 0.068), (0.023, 0.067), (0.061, 0.042)],
            [rose, gold, aqua, 0xAC85FF, lime][i % 5],
            BLINK + i,
            7,
        )
    pipe(path, 0.014, cord, OAK, 4)


def fence():
    for x in [-0.588, 0.588]:
        for y in [0.128, 0.34]:
            box((x, y, 0), (1.17, 0.083, 0.079), honey, OAK, 0.012)
    for x in [-1.16, 0, 1.16]:
        box((x, 0.212, 0), (0.137, 0.448, 0.19), cream, POST, 0.023)
        box((x, 0.404, 0), (0.163, 0.057, 0.259), teal)
        lathe((x, 0.421, 0), [(0, 0.085), (0.025, 0.071), (0.057, 0.015)], honey, OAK, 8)
        for y in [0.128, 0.33]:
            button((x, y, 0.073), 0.021)
    for s in [-1, 1]:
        pipe(
            [
                (s * 0.086, 0.39, 0.062),
                (s * 0.331, 0.306, 0.07),
                (s * 0.715, 0.246, 0.062),
                (s * 1.124, 0.39, 0.056),
            ],
            0.014,
            green,
            LEAF,
            5,
        )
        for i in range(7):
            x = (i + 1) * 0.143
            y = 0.255 + 0.36 * (x - 0.64) ** 2
            leaf((s * x, y, 0.078), 0.119, s * (-0.96 if i % 2 else 1.02), lime if i % 2 else green, 0.38)
        for i in range(3):
            x = 0.13 + 0.392 * i
            flower((s * x, 0.245 + 0.41 * (x - 0.64) ** 2, 0.093), 0.085, [rose, white, peach][i])


def flowers_bed():
    lathe(O, [(0.052, 0.531), (0.067, 0.596), (0.145, 0.614), (0.173, 0.536)], 0x603739, 20, 18)
    for j, a in enumerate(angles(16)):
        with frame(ry=a):
            box((0, 0.103, 0.586), (0.228, 0.212, 0.108), [wood, 0xE99143, 0xD87437][j % 3], POST, 0.018)
            button((0, 0.131, 0.644), 0.019)
    ring((0, 0.069, 0), 0.643, 0.012, teal, ENAMEL, 24, 4)
    for i in range(8):
        a = i * 2.4
        x, z = (0.37 * cos(a), 0.368 * sin(a)) if i < 6 else (0.131 * cos(a), 0.088 * sin(a))
        h = [0.536, 0.458, 0.491, 0.471, 0.568, 0.498, 0.599, 0.553][i]
        c = [0xF44764, gold, plum, rose, peach, 0xFC455E, blush, gold][i]
        with frame((x, 0, z), ry=a, rz=0.123 * cos(a)):
            rod((0, 0.132, 0), (0, h, 0), 0.021, green, LEAF, 6)
            for j in [-1, 1]:
                leaf((0, 0.184, 0), 0.296 + 0.075 * sin(i), j * 0.563, green if j > 0 else 0x95C734, 0.25)
            lathe((0, h, 0), [(-0.055, 0.03), (-0.022, 0.092), (0.069, 0.095), (0.108, 0.068)], c, CLOTH, 10)
            for b in angles(4):
                with frame((0, h, 0), ry=b):
                    start = len(points)
                    lathe(
                        O,
                        [(-0.051, 0.007), (-0.018, 0.042), (0.067, 0.048), (0.124, 0.022), (0.14, 0.003)],
                        lambda a, j: tint(c if j < 3 else white, 1 if j < 3 else 0.81),
                        PETAL,
                        5,
                        1.58,
                    )
                    for t in points[start:]:
                        t += transform.to_3x3() @ V((0, 0, 0.038 + 0.042 * (t.y - h + 0.05) / 0.19))


def pillow(p, r, c, tag=GINGHAM):
    x, y, z = r
    with frame(p):
        ball(O, (x, y, z), c, tag, 10, 5)
        for i in [-1, 1]:
            for j in [-1, 1]:
                ball((i * x * 0.664, 0, j * z * 0.521), (0.39 * x, 0.754 * y, 0.48 * z), c, tag, 6, 3)


def bench():
    for s in [-1, 1]:
        for t in [-1, 1]:
            rod((s * 0.551, 0.008, t * 0.331), (s * 0.551, 0.411, -t * 0.158), [0.041, 0.054], teal, ENAMEL, 8)
            rod((s * 0.551, 0.005, t * 0.332), (s * 0.551, 0.053, t * 0.276), 0.055, gold, BRASS, 8)
        rod((s * 0.555, 0.352, -0.18), (s * 0.555, 0.934, -0.342), 0.045, teal, ENAMEL)
        rod((s * 0.555, 0.346, -0.271), (s * 0.555, 0.346, 0.312), 0.045, navy, ENAMEL)
        button((s * 0.552, 0.214, 0.041), 0.045)
    for i in range(4):
        box((0, 0.397, -0.206 + i * 0.163), (1.493, 0.081, 0.155), [wood, 0xE48B41, honey, 0xD37A37][i], OAK, 0.018)
    for i in range(3):
        with frame((0, 0.538 + i * 0.176, -0.17 - 0.052 * i), rx=-0.265):
            box(O, (1.495, 0.156, 0.074), [0xBD6736, 0xE79547, honey][i], OAK, 0.019)
            for s in [-1, 1]:
                button((s * 0.548, 0, 0.036), 0.022)
    with frame((-0.376, 0.606, 0.005), rx=-0.332, rz=0.138):
        with frame(rx=pi / 2):
            pillow(O, (0.222, 0.099, 0.208), rose)
        flower((0, 0, 0.098), 0.093, cream, -0.1)
    # The book and mug left on the far end.
    with frame((0.444, 0.487, 0.041), ry=0.36):
        for y in [-0.034, 0.034]:
            box((0, y, 0), (0.262, 0.019, 0.308), teal, CLOTH, 0.009)
        box(O, (0.248, 0.056, 0.284), cream, CLOTH)
        box((0.063, 0, 0.139), (0.047, 0.013, 0.119), red, CLOTH)
        lathe(
            (0, 0.041, 0),
            [(0, 0.063), (0.029, 0.076), (0.146, 0.083), (0.148, 0.071), (0.109, 0.068)],
            red,
            ENAMEL,
            12,
        )
        ring((0.093, 0.128, 0), 0.045, 0.014, red, ENAMEL, 10, 4, Z)
        rod((0, 0.146, 0), (0, 0.169, 0), 0.069, dark, ENAMEL, 12)


def swing():
    for s in [-1, 1]:
        for t in [-1, 1]:
            rod((t * 0.552, 0, s * 0.916), (0, 1.507, s * 0.916), [0.059, 0.048], wood, POST, 9)
            rod((t * 0.553, 0, s * 0.916), (t * 0.493, 0.164, s * 0.916), 0.066, teal, ENAMEL, 9)
        rod((0.347, 0.649, s * 0.918), (-0.347, 0.649, s * 0.918), 0.041, honey)
        for i in range(4):
            y = 0.463 + 0.299 * i
            x = 0.55 - 0.361 * y
            leaf((x, y, s * 0.936), 0.241, (-1) ** i * 0.785, lime, 0.24)
            flower((x + 0.038, y + 0.066, s * 0.956), 0.105, [cream, rose, gold, blush][i], -0.59)
    rod((0, 1.491, -1.04), (0, 1.491, 1.04), 0.074, honey, BOARD, 10)
    for s in [-1, 1]:
        ball((0, 1.49, s * 1.037), 0.087, teal)
    with frame(move=True):
        for s in [-1, 1]:
            for z in [s * 0.174, s * 0.698]:
                rod((0, 1.492, z), (0, 0.269, z), 0.018, cord, CLOTH, 6)
                rod((0, 1.49, z - 0.04), (0, 1.49, z + 0.04), 0.084, teal, ENAMEL, 9)
                ball((0, 0.259, z), 0.039, bark, OAK, 7, 3)
            with frame((0, 0.293, s * 0.436), ry=pi / 2):
                box(O, (0.652, 0.071, 0.306), honey, OAK, 0.029)
                pillow((0, 0.077, 0), (0.248, 0.061, 0.147), rose if s > 0 else teal)


def gifts():
    # The loops are bent velvet ribbon, open through the centre.
    for x, y, z, k, c, r, a in [
        (-0.324, 0, -0.073, 0.744, white, red, -0.19),
        (0.416, 0, -0.125, 0.699, teal, cord, 0.16),
        (0.087, 0, 0.526, 0.621, 0xFFB448, rose, 0.24),
        (-0.248, 0.671, -0.021, 0.607, red, cream, -0.39),
    ]:
        with frame((x, y, z), ry=a, k=k):
            box((0, 0.313, 0), (1, 0.625, 1), c, PAPER if c != white else CLOTH, 0.043)
            box((0, 0.752, 0), (1.06, 0.26, 1.06), c, CLOTH, 0.041)
            for angle in [0, pi / 2]:
                with frame(ry=angle):
                    box((0, 0.451, 0), (0.172, 0.903, 1.071), r, CLOTH, 0.019)
            if x == -0.324:
                continue
            for s in [-1, 1]:
                with frame(ry=s * 0.42):
                    path = [
                        (0, 0.921),
                        (0.181, 1.154),
                        (0.346, 1.197),
                        (0.424, 1.063),
                        (0.355, 0.941),
                        (0.136, 0.928),
                        (0, 0.931),
                    ]
                    rows = []
                    for i, (u, v) in enumerate(path):
                        a, b = path[max(i - 1, 0)]
                        d, e = path[min(i + 1, len(path) - 1)]
                        normal = V((-(e - b), s * (d - a), 0)).normalized() * 0.027
                        rows.append(
                            [V((s * u, v, z * 0.09)) + normal * k for z, k in [(-1, 1), (1, 1), (1, -1), (-1, -1)]]
                        )
                    skin(rows, r, CLOTH)
            ball((0, 0.978, 0), (0.119, 0.094, 0.125), r, CLOTH, 9, 4)
            with frame((0.202, 0.685, 0.558), rz=0.472):
                box(O, (0.246, 0.291, 0.023), cream, CLOTH, 0.01)
                star((0, 0, 0.019), 0.094, red, ENAMEL)


def tent():
    # Quilted canvas cut into curved trapezoids with piping along each join.
    for s in [-1, 1]:

        def point(t, u):
            return V(
                (
                    s * (0.927 * t + 0.044 * sin(pi * t)),
                    1.231 - 0.988 * t - 0.087 * sin(t * pi) - 0.066 * cos(u * 2.11),
                    u,
                )
            )

        for i in range(4):
            for j in range(3):
                u, v = (j - 1.5) * 0.5, (j - 0.5) * 0.5
                rows = [[point(t, z) for z in [u, (u + v) / 2, v]] for t in [i / 4, (i + 0.5) / 4, (i + 1) / 4]]
                # The two sides have opposite winding. Give the lining its own dye.
                colors = [0xFFF4CE, 0xFF5844, 0x43BFFF, 0xFFDA46, 0x46E9AE]
                dye = [[2, 3, 1], [1, 4, 0], [0, 2, 3], [4, 1, 2]][i][j]
                rows[1][1] += V((s * 0.015, 0.017, 0))
                skin(rows, colors[dye], 52 + dye, False, False, s < 0)
                skin(rows, 0xFFA43C, 57, False, False, s > 0)
        for j in range(4):
            pipe([point(t / 8, (j - 1.5) * 0.5) for t in range(9)], 0.017, cream, CLOTH, 5)
        for i in range(1, 5):
            pipe([point(i / 4, t * 0.25) for t in range(-3, 4)], 0.011, white, CLOTH, 4)
        for end in [-1, 1]:
            x, z = s * 0.97, end * 0.784
            rod((x, 0, z), (x, 0.216, z), 0.033, wood, POST, 7)
            rod((s * 0.898, 0.268, z * 0.88), (x, 0.128, z), 0.015, cream, CLOTH, 5)
        box((s * 0.852, 0.121, 0), (0.034, 0.254, 1.49), rose, CLOTH)
        shape = [(0.51, 0), (0.855, 0), (0.91, 0.244), (0, 1.222), (0.077, 0.826)]
        prism([(s * x, y) for x, y in (shape if s > 0 else shape[::-1])], 0.724, 0.033, 0xFF8661, 58)
        pipe(
            [(0, 1.216, 0.761), (s * 0.11, 0.738, 0.763), (s * 0.521, 0.032, 0.771)],
            [0.033, 0.069, 0.041],
            red,
            CLOTH,
            8,
        )
        rod((s * 0.233, 0.529, 0.766), (s * 0.292, 0.439, 0.767), 0.071, cream, CLOTH, 8)
        pillow((s * 0.246, 0.177, 0.398), (0.24, 0.116, 0.242), teal if s > 0 else rose)
    prism([(-0.86, 0), (0.86, 0), (0.86, 0.226), (0, 1.18), (-0.86, 0.226)], -0.71, 0.041, 0xF68546, 57)
    box((0, 0.062, 0), (1.688, 0.087, 1.5), 0xE05B3B, 57)
    rod((0, 1.22, -0.792), (0, 1.22, 0.852), 0.047, honey, BOARD)
    for s in [-1, 1]:
        rod((0, 1.217, s * 0.752), (0, 1.266, s * 0.752), 0.063, teal)
    rod((0, 0.938, 0.812), (0, 1.2, 0.812), 0.013, bark)
    lantern((0, 0.766, 0.812), 0.692)


def balloon():
    # Twelve inflated gores, cord swags and silk tassels above a basketwork gondola.
    profile = [
        (0.423, 0.133),
        (0.544, 0.18),
        (0.636, 0.31),
        (0.792, 0.453),
        (0.941, 0.544),
        (1.11, 0.58),
        (1.28, 0.559),
        (1.45, 0.482),
        (1.581, 0.354),
        (1.67, 0.186),
        (1.697, 0.014),
    ]
    for i, a in enumerate(angles(12)):
        with frame(ry=a):
            rows = []
            for h, r in profile:
                rows.append(
                    [
                        V((r * sin(t), h, r * cos(t) * (1 - 0.071 * (j / 2) ** 2)))
                        for j, t in [(j, j * pi / 24) for j in range(-2, 3)]
                    ]
                )
            # Keep the panel boundaries coincident.
            for row, (h, r) in zip(rows, profile):
                for j in [0, 4]:
                    t = (j - 2) * pi / 24
                    row[j] = V((r * 0.929 * sin(t), h, r * 0.929 * cos(t)))
            c = [0xEE365D, cream, 0x1CBEB3, cream, 0xFF923B, 0xFE6080][i % 6]
            skin(rows, lambda j, k: tint(c, 0.71 + 0.29 * sin(j * pi / 4)), SEAM, False, False)
            pipe([row[0] for row in rows], 0.007, cream, CLOTH, 4)
            for h in [0.822, 0.931, 1.04, 1.145, 1.254, 1.363, 1.472]:
                r = next(
                    r1 + (h - y1) * (r2 - r1) / (y2 - y1)
                    for (y1, r1), (y2, r2) in zip(profile, profile[1:])
                    if y1 <= h <= y2
                )
                t = pi / 12 - 0.033
                p = V((r * 0.957 * sin(t), h, r * 0.957 * cos(t)))
                rod(p - Y * 0.016, p + Y * 0.016, 0.005, white, CLOTH, 4)
            if i % 2 == 0:
                with frame((0, 1.166, 0.581)):
                    star(O, 0.096, cream, ENAMEL)
            else:
                path = []
                for j in range(-5, 6):
                    t = j * pi / 30
                    h = 0.883 + 0.153 * (j / 5) ** 2
                    r = 0.546 + 0.035 * (j / 5) ** 2
                    path.append((r * sin(t), h, r * cos(t)))
                pipe(path, 0.013, cord, CLOTH, 5)
                ball(path[0], 0.036, gold, BRASS, 7, 3)
                rod(path[0], V(path[0]) + V((0, -0.106, 0.011)), [0.012, 0.039], red, CLOTH, 7)
    lathe(O, [(1.677, 0.166), (1.702, 0.117), (1.719, 0.028)], red, CLOTH, 16)
    lathe(O, [(0.412, 0.119), (0.431, 0.148), (0.496, 0.163), (0.523, 0.177)], teal, CLOTH, 14)
    ring((0, 0.421, 0), 0.141, 0.013, gold, BRASS)
    ball((0, 0.356, 0), (0.047, 0.089, 0.047), 0xFFB324, GLASS)
    lathe(O, [(0, 0.114), (0.018, 0.132), (0.176, 0.166), (0.19, 0.142), (0.139, 0.132)], honey, WICKER, 16)
    for y, r in [(0.018, 0.126), (0.161, 0.158), (0.184, 0.158)]:
        ring((0, y, 0), r, 0.014, wood, OAK, 16, 4)
    for a in angles(6):
        with frame(ry=a + 0.523):
            rod((0, 0.146, 0.161), (0, 0.531, 0.17), 0.009, cord, CLOTH, 5)
            lathe(
                (0, 0.09, 0.168),
                [(-0.052, 0.019), (-0.048, 0.042), (-0.023, 0.048), (0.023, 0.036), (0.056, 0.016), (0.074, 0.03)],
                cream,
                CLOTH,
                7,
            )
            rod((0, 0.137, 0.169), (0, 0.151, 0.169), 0.024, red, CLOTH)


def window(p, r):
    with frame(p, k=r):
        rod((0, 0, -0.14), (0, 0, 0.07), 0.963, 0xFFC553, GLASS, 14)
        ring(O, 1, 0.137, bark, OAK, 14, 5, Z)
        ring((0, 0, 0.073), 0.878, 0.061, gold, BRASS, 12, 4, Z)
        for v in [X, Y]:
            rod(Z * 0.109 - v * 0.865, Z * 0.109 + v * 0.865, 0.068, wood, OAK, 6)


def doorway(p, k=1):
    with frame(p, k=k):
        for r, z, c in [(0.257, 0.046, bark), (0.207, 0.077, teal)]:
            shape = [(-r, 0), (r, 0)] + [(r * cos(j * pi / 10), 0.43 + r * sin(j * pi / 10)) for j in range(11)]
            prism(shape, z, 0.075, c, POST)
        for i in range(-2, 3):
            box((i * 0.08, 0.267, 0.119), (0.075, 0.514, 0.023), 0x109593, POST, 0.007)
        button((0.139, 0.292, 0.151), 0.036)
        window((0, 0.479, 0.156), 0.085)
        box((0, 0.046, 0.152), (0.544, 0.086, 0.232), honey)


def windmill():
    with frame((0, 0, -0.087)):
        lathe(O, [(0, 0.519), (0.277, 0.503), (0.334, 0.491), (1.497, 0.328)], 0xFFEDC9, LIME, 18)
        for j, a in enumerate(angles(12)):
            with frame(ry=a):
                box((0, 0.124, 0.48), (0.263, 0.246, 0.103), 0xB77753 if j % 2 else 0xD49263, BRICK, 0.029)
        for y, r in [(0.263, 0.538), (1.286, 0.385), (1.449, 0.422)]:
            lathe(O, [(y - 0.039, r * 0.97), (y - 0.026, r), (y + 0.017, r), (y + 0.034, r * 0.975)], wood, OAK, 18)
        for j in range(5):
            r = 0.481 - 0.076 * j
            lathe(
                (0, 1.465 + j * 0.126, 0),
                [(0, r * 0.831), (0.018, r), (0.051, r * 0.963), (0.176, r - 0.109)],
                lambda i, t: tint([red, 0xF55637, 0xD23135, 0xED5B3B][(i + j * 3) % 4], 0.73 + 0.11 * t),
                BRICK,
                20,
            )
        ball((0, 2.127, 0), 0.072, gold, BRASS)
        for a in [1.33, -1.33]:
            with frame(ry=a):
                window((0, 0.845, 0.433), 0.126)
        with frame(rx=-0.089):
            doorway((0, 0.049, 0.482), 0.873)
        for s in [-1, 1]:
            lathe(
                (0.429 * s, 0.12, 0.411),
                [(-0.114, 0.113), (0.094, 0.139), (0.101, 0.151), (0.147, 0.151)],
                teal,
                ENAMEL,
                10,
            )
            for i in range(-1, 2):
                leaf((s * 0.429, 0.232, 0.412), 0.219, i * 0.73, lime)
            flower((s * 0.425, 0.318, 0.469), 0.116, rose if s > 0 else gold)
    rod((0, 1.36, 0.158), (0, 1.36, 0.712), 0.071, bark, BOARD, 10)
    with frame((0, 1.36, 0.66), move=True):
        for a in angles(4):
            with frame(rz=a):
                rod((0, 0, 0), (0, 0.982, 0), [0.039, 0.023], wood, POST, 8)

                def sail(u, v):
                    return (
                        0.024 + u * (0.157 + 0.109 * v),
                        0.245 + 0.718 * v - 0.035 * u,
                        0.013 + 0.063 * sin(pi * u) * sin(v * 2.39) + 0.027 * u,
                    )

                for i in range(4):
                    rows = [[sail(u / 3, (i + v * 0.5) / 4) for u in range(4)] for v in range(3)]
                    for rev in (False, True):
                        skin(rows, cream if i != 2 else 0xEB4B38, CLOTH, False, False, rev)
                    pipe([sail(u / 3, i / 4) for u in range(4)], 0.009, honey, OAK, 4)
                rod(sail(0, 1), sail(1, 1), 0.016, wood)
                rod(sail(1, 0), sail(1, 1), 0.012, cord, CLOTH)
                star((0.143, 0.714, 0.109), 0.049, white, CLOTH)
        rod((0, 0, -0.052), (0, 0, 0.107), 0.123, teal, ENAMEL, 14)
        ring((0, 0, 0.102), 0.112, 0.019, gold, BRASS, 16, 5, Z)
        button((0, 0, 0.104), 0.073)


def log_end(p, v):
    u = Y
    w = v.cross(u)
    i = len(points)
    for a in angles(8):
        points.append(V(p) + 0.088 * (u * cos(a) + w * sin(a)))
        inks.append(tint(cord))
        tags.append(END)
    faces.append(tuple(range(i, i + 8)))


def cabin():
    # Saddle-notched walls. The old cabin has its door in the +X gable.
    for i in range(7):
        y = 0.086 + i * 0.163
        for s in [-1, 1]:
            rod((-0.797, y, 0.812 * s), (0.797, y, 0.812 * s), 0.102, [wood, 0xD4813D, 0xB05528][i % 3], OAK, 9)
            rod((s * 0.666, y, -0.986), (s * 0.666, y, 0.986), 0.104, [0xBD6331, 0xE79148][i % 2], BOARD, 9)
            for t in [-1, 1]:
                log_end((s * 0.666, y, t * 0.989), t * Z)
                log_end((s * 0.801, y, t * 0.812), s * X)
    for s in [-1, 1]:
        with frame(ry=pi * s / 2):
            prism([(-0.957, 1.082), (0.957, 1.082), (0, 2.033)], 0.667, 0.129, 0xB5693A, POST)
            for t in [-1, 1]:
                rod((0, 2.035, 0.832), (t * 1.16, 0.971, 0.832), 0.081, honey, OAK, 8)
            rod((-0.992, 1.124, 0.806), (0.992, 1.124, 0.806), 0.068, wood, OAK, 7)
            if s > 0:
                window((0, 1.443, 0.769), 0.202)
    with frame(ry=pi / 2):
        doorway((0, 0.012, 0.752), 1.36)
        lantern((0.483, 0.749, 0.906), 0.829)
        rod((0.483, 0.976, 0.739), (0.483, 0.976, 0.911), 0.026, bark)
    for s in [-1, 1]:
        with frame(ry=0 if s > 0 else pi):
            if s > 0:
                box((0, 0.609, 0.904), (0.756, 0.623, 0.107), bark)
                box((0, 0.609, 0.967), (0.65, 0.533, 0.052), 0xFFC867, GLASS)
                box((0, 0.625, 1.004), (0.697, 0.044, 0.033), cream)
                box((0, 0.625, 1.004), (0.045, 0.567, 0.042), cream, POST)
                for t in [-1, 1]:
                    box((t * 0.461, 0.619, 0.935), (0.188, 0.626, 0.094), teal, POST)
                    for h in [0.412, 0.841]:
                        box((t * 0.461, h, 0.994), (0.194, 0.061, 0.049), aqua)
                box((0, 0.281, 0.969), (0.901, 0.166, 0.221), wood)
                for j in [-1, 0, 1]:
                    leaf((j * 0.199, 0.337, 0.967), 0.196, j * 0.756, lime, 0.46)
                    flower((j * 0.209, 0.414, 1.053), 0.119, [rose, white, gold][j])
        with frame((0, 2.029, 0), rx=s * 0.752):
            box((0, 0, s * 0.762), (1.714, 0.119, 1.579), bark)
            for j in range(5):
                for i in range(5):
                    with frame(((i - 2) * 0.351, 0.091, s * (0.162 + 0.294 * j)), rx=-0.142, ry=0 if s > 0 else pi):
                        outline = [
                            (-0.148, -0.19),
                            (-0.148, 0.109),
                            (-0.112, 0.172),
                            (0, 0.194),
                            (0.112, 0.171),
                            (0.148, 0.11),
                            (0.148, -0.19),
                        ]
                        skin(
                            [
                                [(x * k * 1.185, y, z * k * 1.175) for x, z in outline]
                                for y, k in [(-0.047, 1), (0.032, 0.943)]
                            ],
                            random.choice([0xC33632, 0xE54C37, 0xBA2C39, 0xFF7351, 0xD53A36]),
                            BRICK,
                        )
    rod((-0.949, 2.139, 0), (0.949, 2.139, 0), 0.091, red, BRICK, 10)
    for y, w, c in [(1.855, 0.263, 0xB4452D), (2.163, 0.329, honey), (2.204, 0.351, bark)]:
        box((-0.442, y, -0.449), (w, 0.62 if w == 0.263 else 0.074, w), c, BRICK)
    box((-0.442, 2.242, -0.449), (0.217, 0.011, 0.217), dark)


if __name__ == "__main__":
    names = sys.argv[1:-1] or [
        entry["id"]
        for entry in json.loads(Path("site/vendor/decor/catalog.json").read_text())
        if entry["id"] != "pond"
    ]
    for name in names:
        random.seed(37)
        globals()[name]()
        export(name)
