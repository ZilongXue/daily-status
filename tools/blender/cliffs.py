# 后山崖壁：x 沿山壁，-y 朝外，z 从 0 到 1。游戏里只拉伸高度。
exec(open(__file__.rsplit("/", 1)[0] + "/common.py").read())
import json, struct, subprocess
from pathlib import Path
import numpy as np

BANDS = [(0.80, 0.58, 0.42), (0.88, 0.70, 0.50), (0.74, 0.52, 0.40), (0.85, 0.64, 0.46), (0.78, 0.60, 0.48)]


def loft(name, rings, grass=False):
    """等点数的逆时针轮廓，自下往上连接。每个采样点自带颜色。"""
    verts = [p for ring in rings for p, color in ring]
    colors = [color for ring in rings for p, color in ring]
    n = len(rings[0])
    faces = []
    for start in range(0, len(verts) - n, n):
        for j in range(n):
            p, q = start + j, start + (j + 1) % n
            faces.append((p, q, q + n, p + n))
    for start in (0, len(verts) - n):
        loop = list(range(start, start + n))
        if start == 0:
            loop.reverse()
        if grass:
            # 绕中心铺三角面，避免波浪边缘产生量化后翻转的狭长三角形。
            center = len(verts)
            verts.append(Vector((0, 0.14, verts[start + n - 2].z)))
            colors.append(colors[start + n - 2])
            faces.extend((p, q, center) for p, q in zip(loop, loop[1:] + loop[:1]))
        else:
            faces.append(loop)

    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    col = me.color_attributes.new("Col", 'FLOAT_COLOR', 'POINT')
    for point, rgb in zip(col.data, colors):
        point.color = (*(min(1, c) ** 2.2 for c in rgb), 1)
    me.color_attributes.active_color = col
    for poly in me.polygons:
        poly.use_smooth = True
    if not grass:
        # 岩面沿竖向折线分面；倒角两侧仍用平滑法线。
        for edge in me.edges:
            a, b = sorted(edge.vertices)
            if b - a == n and 2 * n <= a < len(verts) - 3 * n and abs(verts[a].x) < 0.39:
                edge.use_edge_sharp = True
    return obj


def level(seam, x):
    # 相邻层共用层理线，横向微倾，途中略有转折。
    z, slope, ridge = seam
    return z + slope * x + ridge * (1 - abs(x + 0.06) * 2)


def stone(rng, width, front, bottom, top, band, crack):
    half = width / 2
    left, right = rng.uniform(0.045, 0.135), rng.uniform(0.045, 0.135)
    # 平面轮廓。两端切去大小不一的角，中段只保留几个宽岩面。
    xs = [-half, -half + left * 0.25, -half + left]
    for x in (-0.235, -0.06, 0.115, 0.245):
        x += rng.uniform(-0.035, 0.035)
        if not crack or abs(x - crack[0]) > 0.12:
            xs.append(x)
    xs += [half - right, half - right * 0.3, half]
    corners = [left, left * 0.33, 0] + [0] * (len(xs) - 6) + [0, right * 0.24, right]
    # x, y, 水平倒角方向，岩面上下的微小错位
    outline = []
    slant = rng.uniform(-0.054, 0.054)
    for x, corner in zip(xs, corners):
        y = front + corner + x * slant + rng.uniform(-0.023, 0.023)
        dx = -math.copysign(min(1, corner / 0.06), x)
        outline.append((x, y, dx, 1 - abs(dx) * 0.7, rng.uniform(-0.020, 0.014)))
    if crack:
        # 裂缝是向里凹的 V 槽，开口随高度收窄，中途有一次折转。
        cx, drift, opening = crack
        pos = next(i for i, p in enumerate(outline) if p[0] > cx)
        cy = front + cx * slant + rng.uniform(-0.008, 0.008)
    outline += [(half, 0.192, -1, -0.3, 0), (half - 0.034, 0.222, -0.4, -1, 0),
                (0.034 - half, 0.222, 0.4, -1, 0), (-half, 0.192, 1, -0.3, 0)]

    rings = []
    # 底、顶各两段窄倒角；大部分高度留给平整的岩面。
    mid = rng.uniform(0.37, 0.61)
    edge = rng.uniform(0.011, 0.018)
    overlap = 0.006 if bottom[0] else 0
    profile = [(0, -overlap, 0.026, 0.74), (0, 0.003, 0.009, 0.86), (0, 0.013, 0, 0.97)]
    if top[0] - bottom[0] > 0.22:
        # 厚层中一条较薄的沉积带。
        line = 0.23 + 0.06 * math.sin(top[0] * 10)
        profile.extend([(line - 0.06, 0, 0, 1.02), (line, 0, 0.002, 0.96), (line + 0.02, 0, 0, 1.04)])
    profile.extend([(mid, 0, 0, 1.04), (1, -edge, 0, 1.07),
                    (1, -0.004, 0.007, 1.11), (1, 0, 0.023, 1.12)])
    for t, dz, inset, shade in profile:
        ring = []
        # 让接缝随岩层斜向错开，相邻崖段仍可以拼合。
        shift = 0.014 * ((1 - t) * math.sin(bottom[0] * 16) + t * math.sin(top[0] * 16))

        def sample(x, y, tint=1.0):
            z = (1 - t) * level(bottom, x) + t * level(top, x) + dz
            p = Vector((x + shift, y, z))
            tone = shade + 0.065 * noise.noise(p * 6) + 0.037 * noise.noise(p * 25)
            ring.append((p, Vector(BANDS[band]) * (tone * tint)))

        for i, (x, y, dx, dy, tilt) in enumerate(outline):
            if crack and i == pos:
                u = t if opening > 0 else 1 - t
                kink = math.copysign(0.023, cx * drift)
                center = cx + drift * (t - 0.5) + kink * min(t / mid, (1 - t) / (1 - mid))
                gap = 0.003 + abs(opening) * u ** 1.5
                y0 = cy + inset
                sample(center - gap, y0)
                sample(center, y0 + gap * 1.85, 0.92 - 0.32 * u)
                sample(center + 0.8 * gap, y0 + 0.005)
            sample(x + inset * dx, y + inset * dy + tilt * t)
        rings.append(ring)
    return loft("sandstone", rings)


def turf(rng, width, front):
    # 连续的薄草皮：亮绿的上缘，下沿局部垂到石面上，底下留一条阴影。
    half = width / 2
    phase = rng.random() * math.tau
    outline = []
    for i in range(37):
        x = (i / 18 - 1) * (half - 0.030)
        wave = math.sin(x * 19 + phase)
        y = front - 0.053 + 0.010 * wave + 0.005 * math.cos(36 * x - phase)
        droop = 0.5 + 0.5 * math.cos(x * 24 - phase + 0.45 * wave)
        drop = 0.005 + 0.005 * wave + (0.021 + 0.009 * wave) * droop ** 3
        outline.append((x, y, 0, 1, drop))
    outline += [(half, front, -1, 0.35, 0.005), (half, 0.202, -1, -0.4, 0),
                (half - 0.025, 0.227, -0.4, -1, 0), (0.025 - half, 0.227, 0.4, -1, 0),
                (-half, 0.202, 1, -0.4, 0), (-half, front, 1, 0.35, 0.005)]
    rings = []
    for z, inset, weight, color in ((0.960, 0.022, 1, (0.29, 0.46, 0.21)),
                                    (0.969, 0.004, 1, (0.40, 0.65, 0.29)),
                                    (0.986, 0, 0.3, (0.50, 0.75, 0.34)),
                                    (0.997, 0.013, 0, (0.59, 0.81, 0.40)),
                                    (1.000, 0.029, 0, (0.48, 0.72, 0.36))):
        ring = []
        for x, y, dx, dy, drop in outline:
            p = Vector((x + dx * inset, y + dy * inset, z - drop * weight))
            ring.append((p, Vector(color) * (1 + 0.07 * noise.noise(p * 9))))
        rings.append(ring)
    return loft("turf", rings, grass=True)


def quantize_segment(path):
    subprocess.run([sys.executable, Path(__file__).with_name("quantize.py"), path], check=True)
    # 实例化时节点的位置和缩放会被覆盖。整块崖壁都在 [-1, 1] 内，可将
    # quantize.py 的解码变换直接合入 int16 坐标，保留原点在崖底。
    data = bytearray(path.read_bytes())
    size = struct.unpack_from("<I", data, 12)[0]
    gltf = json.loads(data[20:20 + size])
    node = next(n for n in gltf["nodes"] if "mesh" in n)
    attrs = gltf["meshes"][node["mesh"]]["primitives"][0]["attributes"]
    acc = gltf["accessors"][attrs["POSITION"]]
    view = gltf["bufferViews"][acc["bufferView"]]
    if acc["componentType"] != 5122 or not acc.get("normalized"):
        raise ValueError("Expected normalized int16 positions from quantize.py")
    pos = np.ndarray((acc["count"], 3), "<i2", buffer=data, strides=(view["byteStride"], 2),
                     offset=28 + size + view.get("byteOffset", 0) + acc.get("byteOffset", 0))
    local = np.rint(pos * node.pop("scale") + 32767 * np.array(node.pop("translation")))
    if np.abs(local).max() > 32767:
        raise ValueError("Cliff coordinates exceed the normalized int16 range")
    pos[:] = local
    acc["min"], acc["max"] = pos.min(axis=0).tolist(), pos.max(axis=0).tolist()
    meta = json.dumps(gltf, separators=(",", ":")).encode()
    meta += b" " * (-len(meta) % 4)
    struct.pack_into("<II", data, 8, len(data) - size + len(meta), len(meta))
    path.write_bytes(data[:20] + meta + data[20 + size:])


# 每层指定 (顶面高度、斜率、转折、色带、裂缝)，裂缝参数为位置、倾斜、带方向的开口半宽。
for name, seed, width, layers in [
    ("cliff_a", 3, 0.928, [
        (0.220,  0.04,  0.016, 2, (-0.14, 0.044, 0.029)),
        (0.377, -0.05, -0.012, 0, None),
        (0.648, -0.03,  0.021, 3, (0.21, -0.046, -0.026)),
        (0.755,  0.04,  0.010, 0, None),
        (0.968,  0.00,  0.000, 1, (-0.20, 0.057, 0.021))]),
    ("cliff_b", 7, 0.923, [
        (0.268, -0.06, -0.018, 0, None),
        (0.460,  0.05,  0.007, 3, (-0.23, -0.037, 0.023)),
        (0.588,  0.06,  0.015, 1, None),
        (0.840, -0.03, -0.023, 0, (0.12, 0.056, 0.033)),
        (0.968,  0.00,  0.000, 3, None)]),
    ("cliff_c", 11, 0.931, [
        (0.293,  0.05,  0.014, 2, (0.19, 0.036, -0.032)),
        (0.427, -0.04, -0.013, 3, None),
        (0.662, -0.06,  0.017, 0, (-0.12, -0.045, 0.020)),
        (0.968,  0.00,  0.000, 1, (0.24, -0.067, -0.033))])]:
    reset()
    rng = random.Random(seed)
    parts = []
    bottom = (0, 0, 0)
    for i, (z, slope, ridge, band, crack) in enumerate(layers):
        top = (z, slope, ridge)
        front = -0.209 + 0.18 * i / (len(layers) - 1)
        parts.append(stone(rng, width, front, bottom, top, band, crack))
        bottom = top
    parts.append(turf(rng, width, front))
    o = join(parts, name)
    normals = o.modifiers.new("Flat strata", 'WEIGHTED_NORMAL')
    normals.weight = 35
    normals.keep_sharp = True
    apply(o, normals)
    bake_ao([o], 0.42)
    export(name, [o])
    quantize_segment(Path(OUT) / f"{name}.glb")
