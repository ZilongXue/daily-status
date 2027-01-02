"""Island trees. Run with bpy and an output directory, as for boat.py."""

import json
import random
import struct
from math import cos, pi, sin, tau
from pathlib import Path

from common import OUT
from common import Vector as V
from mathutils.bvhtree import BVHTree

R = random.uniform
up = V((0, 1, 0))
data = bytearray()
doc = {
    "asset": {"version": "2.0"},
    "extensionsUsed": ["KHR_mesh_quantization"],
    "extensionsRequired": ["KHR_mesh_quantization"],
    "scenes": [{"nodes": []}],
    "scene": 0,
    "nodes": [],
    "meshes": [],
    "accessors": [],
    "bufferViews": [],
}


def radial(a):
    return V((sin(a), 0, cos(a)))


def rgb(c):
    return V(tuple(((c >> i & 255) / 255) ** 2.2 for i in (16, 8, 0)))


def begin(seed):
    global pts, faces, layer
    random.seed(seed)
    pts, faces, layer = [], [[], [], []], 0


# Rows run down the hanging spray. The alpha byte holds snow exposure.
def vertex(p, n, col, tile, u, v, frost=-1):
    uv = ((tile % 3 + 0.025 + 0.95 * u) / 3, (tile // 3 + 0.025 + 0.95 * v) / 3)
    if tile >= 9:
        k = (tile - 10) % 4
        uv = ((k % 2 + 0.025 + 0.95 * u) / 2, (k // 2 + 0.025 + 0.95 * v) / 2)
    pts.append((p, n.normalized(), col, uv, 0 if frost < 0 else 1 + round(min(1, frost) * 254)))


def grid(w, h):
    start = len(pts) - w * h
    for j in range(h - 1):
        for i in range(w - 1):
            a = start + j * w + i
            faces[layer].extend([(a, a + w, a + 1), (a + 1, a + w, a + w + 1)])


def ball(c, size, col, tile=8, sides=7, rows=4, leaf=False):
    for j in range(rows + 1):
        t = pi * (0.01 + 0.98 * j / rows)
        for i in range(sides + 1):
            a = tau * i / sides
            n = up * cos(t) + radial(a) * sin(t)
            p = c + V(tuple(x * r for x, r in zip(n, size)))
            color = col * (0.87 + 0.26 * n.y)
            vertex(p, n, color, tile, i / sides, j / rows, max(0, n.y) if leaf else -1)
    grid(sides + 1, rows + 1)


def limb(path, widths, sides=7, root=False):
    for j, (p, width) in enumerate(zip(path, widths)):
        axis = (path[min(len(path) - 1, j + 1)] - path[max(0, j - 1)]).normalized()
        right = V((0, 0, 1)).cross(axis).normalized()
        front = axis.cross(right)
        for i in range(sides + 1):
            a = tau * i / sides
            n = right * sin(a) + front * cos(a)
            q = p + width * n * (1 + 0.059 * sin(4 * a + j * 0.58))
            color = rgb(0xB96236).lerp(rgb(0xF6AD68), 0.066 + 0.063 * sin(3 * a))
            moss = min(1, max(0, (0.096 - q.y) * 6 + 0.54 * sin(3 * a + q.y * 24))) if root else 0
            color = color.lerp(rgb(0x75AC48), moss)
            vertex(q, n, color, 5, i / sides, 1 - j / (len(path) - 1))
    grid(sides + 1, len(path))


def trunk(h, width, bend):
    def spine(t):
        return V((bend * sin(5 * t), h * t, 0.29 * bend * sin(7 * t)))

    limb(
        [spine(t) for t in [1, 0.73, 0.52, 0.27, 0.12, -0.03]],
        [width * s for s in [0.51, 0.73, 0.95, 0.93, 1.09, 1.55]],
        12,
        True,
    )
    for i in range(5):
        d = radial(i * tau / 5 + R(-0.24, 0.24))
        limb(
            [spine(0.26), spine(0.07) + width * d, spine(-0.045) + width * d * R(1.69, 2.33)],
            [width * 0.62, width * 0.61, width * 0.24],
            5,
            True,
        )
    return spine


def canopy(clumps, colors, width, bend, feature=None):
    global layer
    ramp = list(map(rgb, colors))
    if width:
        clumps = [
            (x * 1.06, y, z * 1.06, r * f)
            for (x, y, z, r), f in zip(clumps, [0.9, 0.87, 0.94, 0.78, 0.93, 1, 0.98])
        ]
        spine = trunk(max(y for x, y, z, r in clumps) * 0.86, width, bend)
        for i, (x, y, z, r) in enumerate(clumps):
            if x * x + z * z < width**2 * 1.6:
                continue
            end = V((x, y, z))
            foot = spine(0.315 + 0.105 * (i % 4))
            tip = foot.lerp(end, 0.66) + V((x * 0.097, -r * 0.087, z * 0.09))
            limb(
                [
                    end,
                    tip,
                    foot.lerp(tip, 0.56) + V((x * 0.034, -0.026, z * 0.038)),
                    foot.lerp(tip, 0.26),
                    foot - up * 0.034,
                ],
                [width * k for k in (0.18, 0.30, 0.408, 0.55, 0.61)],
            )
    # Join the branch ends into one crown. Trace the outer envelope of
    # overlapping, flattened lobes, blending their normals at each saddle.
    peach = width > 0.14
    size = 1.0 if peach else 0.46 if not width else 0.61 if width < 0.1 else 0.79
    mid = 1.53 if peach else 0.243 if not width else 1.256
    origin = up * mid
    lobes = [(origin, V((0.66, 0.446, 0.56)) * size)]
    for i, (x, y, z, r) in enumerate(clumps):
        center = V((x, y, z))
        extent = V((R(1.02, 1.19), R(0.64, 0.82), R(1, 1.15))) * r
        if i == 0 or i == 3:
            extent *= 1.14
        if peach and i in (0, 1):
            center.x *= 1.15
            center.y += 0.09
            extent.x *= 1.14
        if peach and i == 6:
            center.x -= 0.08
            extent.x *= 1.08
            extent.y *= 1.13
        if peach and i == 3:
            center.y -= 0.045
            center.z += 0.088
        lobes.append((center, extent))
    for a, h, r in [(1.0, -0.13, 0.31), (-0.87, 0.125, 0.34), (-2.33, -0.15, 0.3)]:
        lobes.append((origin + (radial(a + bend * 6) * 0.585 + up * h) * size, V((r, r * 0.71, r)) * size))

    def sample(a, t):
        d = radial(a) * sin(t) + up * cos(t)
        d.y *= 0.73
        best = 0
        n = d
        for c, r in lobes:
            rel = c - origin
            v = V(tuple(x / (s * s) for x, s in zip(d, r)))
            v2 = v.dot(d)
            center = v.dot(rel) / v2
            delta = d * center - rel
            chord = 1 - sum((x / s) ** 2 for x, s in zip(delta, r))
            # Roll off the tangent instead of cutting off the lobe at its equator.
            reach = chord**0.5 if chord > 0.16 else 0.4 + 1.25 * (chord - 0.16)
            rho = center + reach / v2**0.5
            k = min(1, max(0, 0.5 + (rho - best) / (0.33 * size)))
            if not k:
                continue
            best += k * (rho - best) + 0.165 * size * k * (1 - k)
            normal = V(tuple(x / (s * s) for x, s in zip(d * rho - rel, r)))
            n = n.lerp(normal.normalized(), k)
        w = sin(8 * a + 3 * t) * cos(8 * t - 2 * a) + 0.63 * cos(14 * a - 4 * t)
        p = origin + d * best * (1 + 0.03 * w * sin(t))
        return p, (n + 0.27 * d).normalized()

    def blade(p, n, tile, u, v, light):
        f = max(0, min(1, 0.31 + 0.51 * n.y + 0.24 * (p.y - mid) / size + light))
        col = ramp[0].lerp(ramp[1], 2 * f) if f < 0.5 else ramp[1].lerp(ramp[2], 2 * f - 1)
        vertex(p, n, col, tile, u, v, max(0, n.y + 0.05))

    sides, rows = (28, 14) if peach else (16, 9) if not width else (24, 11)
    for j in range(rows + 1):
        for i in range(sides + 1):
            p, n = sample(i * tau / sides, j * pi / rows)
            blade(p, n, 9, abs((4 * i / sides) % 2 - 1), abs((2 * j / rows) % 2 - 1), -0.14)
    grid(sides + 1, rows + 1)
    layer = 1
    # A narrow rooted fan follows its lobe. Blend towards the tangent plane
    # across steep folds so the tips can bridge and overhang the crease.
    bands = [6, 12, 17, 21, 23, 21, 14, 7] if peach else [5, 10, 16, 19, 19, 14, 7]
    for j, count in enumerate(bands):
        if not width:
            count = round(count * 0.55)
        for i in range(count):
            a = (i + 0.48 * j + R(-0.25, 0.25)) * tau / count
            t = (j + 0.66 + R(-0.24, 0.24)) * pi / (len(bands) + 0.7)
            spin = R(-0.72, 0.72)
            length = R(0.52, 0.78) * (1 if peach else 1.28 if not width else 1.09)
            span = length * R(0.42, 0.61)
            loft = size * R(0.067, 0.124) * (0.58 if t < 0.75 else 1)
            shift = R(-0.14, 0.094)
            tile = 10 + random.randrange(3)
            root, axis = sample(a, t)
            side = up.cross(radial(a))
            side = (side - axis * side.dot(axis)).normalized()
            fall = side.cross(axis)
            base = len(pts)
            for v in (0, 0.5, 1):
                for u in ((-1, 0, 1) if v else (0,)):
                    right = u * span
                    down = (v - 0.48) * length
                    dx = right * cos(spin) + down * sin(spin)
                    dy = down * cos(spin) - right * sin(spin)
                    az = a + dx / max(0.58, sin(t))
                    polar = t + dy
                    p, n = sample(az, polar)
                    tangent = root + (side * dx + fall * dy) * size * 0.75
                    q = p.lerp(tangent, 0.17 if t < 0.75 else 0.34)
                    depth = loft * (1.05 - 4.3 * (v - 0.59) ** 2 - 0.41 * u * u)
                    q += (n + axis).normalized() * depth - up * size * (0.069 * v**3 + 0.046 * u * u)
                    normal = (n.lerp(axis, 0.45) + side * (0.22 * u) + up * (0.21 - 0.41 * v)).normalized()
                    blade(q, normal, tile, 0.5 + 0.5 * u, v, shift + 0.14 * v - 0.042)
            faces[layer].extend([(base, base + 1, base + 2), (base, base + 2, base + 3)])
            grid(3, 2)

    def attach(p, n):
        # Seat flowers just above a leaf instead of floating over a hollow.
        hit = surface.ray_cast(p + n * size * 0.21, -n, size * 0.41)[0]
        return (p if hit is None else hit) + n * (0.012 * size)

    surface = BVHTree.FromPolygons([v[0] for v in pts], faces[1] + faces[0], all_triangles=True)

    # The last buds rise from the crest and trail below the lower branches.
    for i in range(68 if peach else 15 if not width else 37):
        a = i * 2.4
        t = R(1.73, 2.42) if i % 3 == 0 else R(0.22, 1.56)
        if i >= (53 if peach else 32):
            t = 0.34 + 0.11 * (i % 6)
        p, n = sample(a, t)
        d = radial(a)
        across = up.cross(d)
        base = len(pts)
        w = R(0.057, 0.096) * size
        drift = R(-0.7, 0.7)
        slope = -1.42 if t > 1.7 else R(-0.66, 0.87)
        shift = R(0.05, 0.184)
        rising = t < 1.18
        if rising:
            p = attach(p, n) - n * (0.026 * size)
            across.negate()
            slope = 0.92 + 0.53 * slope
        for v in (0, 0.51, 1):
            for u in ((-1, 1) if v else (0,)):
                q = p + w * (
                    n * (0.72 * v - 0.24)
                    + (d * (0.52 if rising else 1.13) + across * drift) * v
                    + across * u
                    + up * (slope * v - (0.36 if rising else 0.77) * v**2 + 0.42 * drift * u)
                )
                blade(
                    q, (n + up * 0.29 + across * 0.22 * u).normalized(), 10 + i % 3, 0.5 + 0.5 * u, v, shift
                )
        faces[layer].append((base, base + 1, base + 2))
        grid(2, 2)

    layer = 2 if width else 1
    if feature == "flower" or not width:
        for j in range(9 if width else 5):
            a = j * 2.41
            t = R(0.65, 1.85)
            for k in range(3):
                p, n = sample(a + k * 0.17, t + (k % 2) * 0.2)
                right = up.cross(n).normalized()
                front = right.cross(n)
                c = attach(p, n) - n * (0.013 * size)
                s = R(0.04, 0.056) if width else R(0.034, 0.052)
                base = len(pts)
                vertex(c, n, rgb(0xFFB424), 8, 0.5, 0.5)
                color = rgb(random.choice([0xFF849E, 0xFFCFDA, 0xFFFACF]))
                for i in range(15):
                    t2 = i * tau / 15 + a
                    ray = right * cos(t2) + front * sin(t2)
                    vertex(
                        c + s * (ray * (1 if i % 3 else 0.51) + 0.34 * n), n - 0.25 * ray, color, 8, 0.5, 0.5
                    )
                    faces[layer].append((base, base + 1 + (i + 1) % 15, base + 1 + i))
    if feature == "fruit":
        for a, t in [(2.92, 1.78), (4.12, 1.39), (3.91, 1.62), (2.31, 1.19), (0.24, 1.6)]:
            p, n = sample(a, t)
            s = R(0.034, 0.05)
            ball(
                attach(p, n) + n * 0.022, (s, s * 1.12, s), rgb(random.choice([0xFF563C, 0xFFAD32])), 8, 7, 4
            )


def pine():
    global layer
    trunk(0.7, 0.089, 0.009)
    tiers = [(0.26, 0.555, 9), (0.524, 0.49, 8), (0.79, 0.4, 7), (1.047, 0.312, 6), (1.28, 0.211, 5)]
    for y, r, _ in tiers:
        ball(up * (y + 0.169), (r * 0.56, 0.133, r * 0.56), rgb(0x1F8450), 7, 8, 4, True)
    layer = 1
    cones = []
    for k, (y, r, count) in enumerate(tiers):
        for i in range(count):
            a = tau * i / count + 2.42 * k + R(-0.1, 0.1)
            d = radial(a)
            side = up.cross(d)
            drop = R(-0.065, 0.066)
            length = r * R(0.87, 1.125)
            shade = R(0.79, 1.12)
            lean = R(-0.18, 0.18)
            for v, rho, h, w in [
                (0, 0.08, 0.548, 0.22),
                (0.34, 0.47, 0.36, 0.78),
                (0.68, 0.87, 0.196, 1),
                (1, 1, 0.0, 1),
            ]:
                for u in (-1, -0.33, 0.33, 1):
                    pos = d * length * (rho - 0.175 * w * u * u) + side * length * (
                        u * w * 4.87 / count + lean * v
                    )
                    pos.y = y + h * (1 - 0.069 * k) + drop * v + 0.024 * u * u * (2 * v - 1)
                    n = (
                        d * (0.45 + v) + side * u * 1.17 + up * (1.42 - 1.54 * v - 0.67 * u * u)
                    ).normalized()
                    light = min(
                        1,
                        max(0, -0.11 + 0.57 * v + 0.046 * k + 0.243 * (1 - u * u) - 0.26 * (k < 4) * (1 - v)),
                    )
                    if k == 4:
                        light += 0.27 * (1 - v) - 0.07
                    col = rgb(0x0C5746).lerp(rgb(0x39AF5F), min(1, light * 1.53))
                    col = col.lerp(rgb(0xAFDA58), max(0, (light - 0.58) * 2))
                    vertex(pos, n, col * shade, 3 + i % 2, 0.5 + 0.5 * u, v, max(0, n.y + 0.04))
            grid(4, 4)
            if (i + k) % 3 == 0 and k < 4:
                cones.append(d * (length * 0.849) + side * (lean * length) + up * (y + drop + 0.077))
    layer = 2
    for p in cones:
        ball(p, (0.031, 0.055, 0.031), rgb(0xBB6B35), 7, 6, 4)


def export(name, bounds, wood=None):
    # Fit the original footprint, then bake soft occlusion from the solid cores.
    lo, hi = [V([func(a) for a in zip(*(v[0] for v in pts))]) for func in (min, max)]
    stretch = V([r / (b - a) for r, a, b in zip(bounds, lo, hi)])
    if name != "bush":
        stretch.y = bounds[1] / hi.y

    def fit(p):
        return V(tuple(x * s for x, s in zip(p - V((0, lo.y if name == "bush" else 0, 0)), stretch)))

    # Preserve the existing limb transforms independently of the foliage fit.
    points = [
        V(tuple(x * s for x, s in zip(p, wood))) if wood and not frost and uv[1] < 0.67 else fit(p)
        for p, n, col, uv, frost in pts
    ]
    tree = BVHTree.FromPolygons(points, faces[0], all_triangles=True)
    rays = [radial(i * 2.4) * (1 - (i / 15) ** 2) ** 0.5 + up * (i / 15) for i in range(16)]
    off = len(data)
    for p, (_, n, c, uv, frost) in zip(points, pts):
        amount = 0
        for d in rays:
            dist = tree.ray_cast(p + n * 0.009, d, 0.47)[3]
            if dist is not None:
                amount += 1 - dist / 0.47
        ao = 1 - 0.52 * min(1, amount / 11)
        data.extend(
            struct.pack(
                "<3h2x3bx4B2H",
                *(round(x * 10922) for x in p),
                *(round(x * 127) for x in n),
                *(round(min(1, x * ao) * 255) for x in c),
                frost,
                *(round(x * 65535) for x in uv)
            )
        )
    idx = len(data)
    for section in faces:
        for face in section:
            data.extend(struct.pack("<3H", *face))
    i = len(doc["nodes"])
    doc["scenes"][0]["nodes"].append(i)
    doc["nodes"].append(
        {
            "mesh": i,
            "name": name,
            "scale": [3] * 3,
            "extras": {"core": len(faces[0]) * 3, "detail": len(faces[2]) * 3},
        }
    )
    doc["meshes"].append(
        {
            "primitives": [
                {
                    "indices": i * 5 + 4,
                    "attributes": {
                        "POSITION": i * 5,
                        "NORMAL": i * 5 + 1,
                        "COLOR_0": i * 5 + 2,
                        "TEXCOORD_0": i * 5 + 3,
                    },
                }
            ]
        }
    )
    doc["bufferViews"] += [
        {"buffer": 0, "byteOffset": off, "byteLength": idx - off, "byteStride": 20, "target": 34962},
        {"buffer": 0, "byteOffset": idx, "byteLength": len(data) - idx, "target": 34963},
    ]
    for offset, ty, ct in [(0, "VEC3", 5122), (8, "VEC3", 5120), (12, "VEC4", 5121), (16, "VEC2", 5123)]:
        doc["accessors"].append(
            {
                "bufferView": 2 * i,
                "byteOffset": offset,
                "type": ty,
                "componentType": ct,
                "count": len(pts),
                "normalized": True,
            }
        )
    doc["accessors"][-4].update(
        min=[round(min(x) * 10922) for x in zip(*points)], max=[round(max(x) * 10922) for x in zip(*points)]
    )
    doc["accessors"].append(
        {"bufferView": 2 * i + 1, "type": "SCALAR", "componentType": 5123, "count": (len(data) - idx) // 2}
    )
    data.extend(bytes(-len(data) % 4))
    print(name, len(pts), list(map(len, faces)), len(data))


begin(157)
canopy(
    [
        (-0.44, 1.14, 0.05, 0.316),
        (0.44, 1.04, 0.14, 0.34),
        (0.02, 1.06, -0.37, 0.33),
        (-0.096, 1.21, 0.37, 0.31),
        (0.25, 1.36, -0.178, 0.37),
        (-0.24, 1.415, -0.08, 0.391),
        (0.071, 1.49, 0.174, 0.326),
    ],
    (0x19714F, 0x69BE44, 0xE0E75E),
    0.105,
    -0.048,
)
export("tree_a", (1.47, 1.75, 1.24), (0.964022517, 1.002785683, 0.907327294))
begin(247)
canopy(
    [
        (-0.54, 0.99, 0.066, 0.27),
        (0.54, 1.177, -0.02, 0.326),
        (0.079, 1.104, -0.371, 0.30),
        (0.28, 1.16, 0.303, 0.3),
        (-0.321, 1.255, 0.28, 0.308),
        (0.182, 1.476, -0.05, 0.354),
        (-0.304, 1.405, -0.11, 0.326),
    ],
    (0x27824C, 0x64BC45, 0xC3E85E),
    0.11,
    0.068,
    "flower",
)
export("tree_b", (1.59, 1.75, 1.196), (0.944583, 0.99505, 0.939047))
begin(12)
canopy(
    [
        (-0.299, 1.03, 0.046, 0.286),
        (0.317, 1.096, 0.06, 0.25),
        (-0.087, 1.128, -0.265, 0.27),
        (0.018, 1.209, 0.256, 0.279),
        (0.18, 1.364, -0.157, 0.253),
        (-0.09, 1.504, 0.035, 0.317),
    ],
    (0x116753, 0x46BC5B, 0xBBEA56),
    0.099,
    0.04,
    "fruit",
)
export("tree_c", (1.12, 1.75, 0.99), (0.979515135, 0.99592644, 0.94655323))
begin(541)
canopy(
    [
        (-0.564, 1.257, 0.124, 0.411),
        (0.548, 1.185, 0.181, 0.424),
        (0.223, 1.252, -0.52, 0.398),
        (-0.143, 1.44, 0.536, 0.378),
        (-0.413, 1.58, -0.293, 0.469),
        (0.372, 1.716, 0.057, 0.467),
        (-0.09, 2.01, 0.117, 0.443),
    ],
    (0x146846, 0x3DB750, 0xA9DF58),
    0.157,
    -0.054,
)
export("tree_peach", (1.98, 2.39, 1.77), (1.000426412, 1.014127135, 0.969063222))
begin(141)
canopy(
    [
        (-0.276, 0.189, 0.042, 0.209),
        (0.253, 0.181, -0.043, 0.213),
        (-0.01, 0.206, 0.14, 0.198),
        (0.022, 0.301, -0.109, 0.229),
    ],
    (0x176749, 0x55BB55, 0xBEEB69),
    0,
    0,
)
export("bush", (0.914, 0.5, 0.66))
begin(611)
pine()
export("pine", (1.126, 1.7, 1.137))

doc["buffers"] = [{"byteLength": len(data)}]
header = json.dumps(doc, separators=(",", ":")).encode()
header += b" " * (-len(header) % 4)
glb = struct.pack("<4sIII4s", b"glTF", 2, 28 + len(header) + len(data), len(header), b"JSON") + header
glb += struct.pack("<I4s", len(data), b"BIN\0") + data
(Path(OUT) / "woodland.glb").write_bytes(glb)
print(len(glb))
