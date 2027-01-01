# 樱花岛：/opt/bl/bin/python tools/blender/sakura_v75.py site/models
from pathlib import Path
import subprocess
import numpy as np
from math import pi, sin, cos, sqrt

exec(Path(__file__).with_name("parts.py").read_text())
from mathutils.bvhtree import BVHTree


def start(seed):
    scene = reset()
    scene.render.threads_mode = "FIXED"
    scene.render.threads = 1
    scene.cycles.samples = 12
    random.seed(seed)


def save(name, obs, floor=True):
    obj = join(obs, name) if len(obs) > 1 else obs[0]
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    # 半球采样，缝隙留一点暖色
    me = obj.data
    me.validate()
    tree = BVHTree.FromPolygons([v.co for v in me.vertices], [p.vertices for p in me.polygons])
    ca = me.color_attributes["Col"]
    normals = [v.normal.copy() for v in me.vertices]
    for v, n in zip(me.vertices, normals):
        a = n.orthogonal().normalized()
        b = n.cross(a)
        hits = 0
        src = v.co + n * 0.002
        for k in range(22):
            r = sqrt((k + 0.5) / 22)
            d = n * sqrt(1 - r * r) + (a * cos(GOLD * k) + b * sin(GOLD * k)) * r
            dist = tree.ray_cast(src, d, 0.58)[3]
            if dist is not None:
                hits += 1 - dist / 0.65
            elif floor and d.z < 0:
                hits += max(0, 1 + max(src.z, 0) / (0.43 * d.z))
        occ = min(1, hits / 18) * (1 if floor else 0.48)
        c = ca.data[v.index].color
        ca.data[v.index].color = tuple(c[j] * (1 - k * occ) for j, k in enumerate((0.36, 0.43, 0.45))) + (1,)
    export("sk2_" + name, [obj])
    subprocess.run([sys.executable, Path(__file__).with_name("quantize.py"), f"{OUT}/sk2_{name}.glb"], check=True)


def sculpt(bm, voxel, target, relief):
    me = bpy.data.meshes.new("form")
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new("form", me)
    bpy.context.scene.collection.objects.link(ob)
    ob.select_set(True)
    m = ob.modifiers.new("join", "REMESH")
    m.mode = "VOXEL"
    m.voxel_size = voxel
    apply(ob, m)
    m = ob.modifiers.new("soft", "SMOOTH")
    m.factor = 0.66
    m.iterations = 5
    apply(ob, m)
    for v, n in zip(ob.data.vertices, [v.normal.copy() for v in ob.data.vertices]):
        v.co += n * relief(v.co)
    m = ob.modifiers.new("budget", "DECIMATE")
    m.ratio = min(1, target / sum(len(p.vertices) - 2 for p in ob.data.polygons))
    apply(ob, m)
    bpy.ops.object.shade_smooth()
    return ob


def puff(bm, p, r, h):
    vs = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r)["verts"]
    for v in vs:
        v.co.z *= h
        v.co += Vector(p)


# 花瓣从花心卷起，浅色圆边
def azalea_flowers(o, groups, size):
    rng = random.uniform
    pts, faces, colors = [], [], []
    me = o.data
    tree = BVHTree.FromPolygons([v.co for v in me.vertices], [p.vertices for p in me.polygons])
    vs = list(o.data.vertices)
    random.shuffle(vs)
    centers = []
    for v in vs:
        if v.normal.z < -0.18:
            continue
        if any((p - v.co).length < size * 3 for p in centers):
            continue
        centers.append(v.co.copy())
        n = v.normal
        a = n.orthogonal().normalized()
        b = n.cross(a)
        for j in range(random.choice([2, 2, 3])):
            rot = rng(0, 6.28)
            d = a * cos(rot) + b * sin(rot)
            p, axis = v.co + n * size * 0.012, n
            if j:
                p += d * size * (1.55 if j == 1 else -1.38)
                p, axis, _, _ = tree.find_nearest(p)
            ax = axis.orthogonal().normalized()
            ay = axis.cross(ax)
            r = size * rng(0.74, 1.12) * (1 if not j else 0.74)
            t = len(pts)
            pts.append(p)
            colors.append(hexc(0xFFAB69))
            c = hexc(random.choice([0xFF82AC, 0xFF9FBB, 0xFFCEE1]))
            for k in range(15):
                ang = rot + 2 * pi * k / 15
                h, w = (0.36, 1) if k % 3 else (0.23, 0.64)
                pts.append(p + ((ax * cos(ang) + ay * sin(ang)) * w + axis * h) * r)
                colors.append(c)
                faces.append((t, t + 1 + k, t + 1 + (k + 1) % 15))
        if len(centers) >= groups:
            break
    me = bpy.data.meshes.new("petals")
    me.from_pydata(pts, [], faces)
    ob = bpy.data.objects.new("petals", me)
    bpy.context.scene.collection.objects.link(ob)
    for p in me.polygons:
        p.use_smooth = True
    it = iter(colors)
    paint(ob, lambda p, n: next(it))
    return ob


# 球团并集只保留外壳，接缝两边混合球面法线
def clouds(big, blobs):
    bm = bmesh.new()
    spheres = []

    def add(p, r):
        spheres.append((Vector(p), r))
        for v in bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r)["verts"]:
            v.co.z *= 0.87
            v.co += Vector(p)

    for x, y, z, r in blobs:
        add((x, y, z), r * 1.045)
        # 外圈错落的小花团
        az = math.atan2(y, x)
        if z > (2.93 if big else 1.74):
            for j in range(3):
                a = az + 2 * pi * j / 3 + 0.32
                add(
                    (x + cos(a) * r * 0.54, y + sin(a) * r * 0.54, z + 0.58 * r),
                    r * (0.47 + 0.04 * cos(3 * a + z)),
                )
        if x * x + y * y < 0.15:
            continue
        for i in range(3):
            a = az + (i - 1) * 1.04 + random.uniform(-0.25, 0.25)
            h = random.uniform(-0.42, 0.04) if i == 1 else random.uniform(0.05, 0.44)
            add((x + cos(a) * r * 0.8, y + sin(a) * r * 0.8, z + h * r), r * random.uniform(0.42, 0.56))

    o = sculpt(bm, 0.034 if big else 0.023, 4300 if big else 1260, lambda p: 0)
    me = o.data
    pts = [v.co.copy() for v in me.vertices]
    faces = [tuple(f.vertices) for f in me.polygons]
    tree = BVHTree.FromPolygons(pts, faces)
    colors, normals = [], []

    def field(p):
        ds = []
        for center, r in spheres:
            v = p - center
            v.z /= 0.87
            d = v.length - r
            if d < 0.16:
                v.z /= 0.87
                ds.append((d, v.normalized()))
        m = min(d for d, n in ds)
        return sum((n * math.exp((m - d) * 36) for d, n in ds), Vector()).normalized()

    for p in pts:
        n = field(p)
        normals.append(n)
        h = (p.z - 1.94) / 2.2 if big else (p.z - 1.08) / 1.44
        t = min(1, max(0, 0.22 + 0.48 * h + 0.28 * n.z))
        colors.append(Vector(hexc(0xF586AB)).lerp(Vector(hexc(0xFFDFEA)), t))

    # 低差异采样，略偏向花团侧缘；邻近花朵成簇
    size = 0.071 if big else 0.056
    target = 780 if big else 152
    choices = []
    for center, r in spheres:
        count = int(13 * (r / size) ** 2)
        for i in range(count):
            z = 1 - 1.8 * (i + 0.5) / count
            a = GOLD * i
            d = sqrt(1 - z * z)
            p = center + Vector((d * cos(a), d * sin(a), z * 0.87)) * r
            q, n, _, dist = tree.find_nearest(p)
            if dist < size * 0.38 and n.z > -0.75:
                choices.append((random.random() * (1 + 0.47 * abs(z)), q))
    centers = []
    palette = [0xFFE6EC, 0xFFD5E1, 0xFFB6CD]
    for _, p in sorted(choices, key=lambda x: x[0]):
        if any((q - p).length_squared < (size * 3.12) ** 2 for q in centers):
            continue
        centers.append(p)
        n = field(p)
        u = n.orthogonal().normalized()
        a = random.uniform(0, 2 * pi)
        for j in range(random.choice([2, 3, 3, 4])):
            angle = a + j * 2.18
            offset = (u * cos(angle) + n.cross(u) * sin(angle)) * size * (1.48 if j else 0)
            q = tree.find_nearest(p + offset)[0]
            axis = field(q)
            x = axis.orthogonal().normalized()
            y = axis.cross(x)
            r = size * random.uniform(0.71, 0.98) * (1 if j else 1.18)
            t = len(pts)
            pts.append(q + axis * r * 0.045)
            normals.append(axis)
            colors.append(hexc(0xF890AD))
            tone = hexc(random.choice(palette))
            for i in range(15):
                theta = angle + i * 2 * pi / 15
                radial = x * cos(theta) + y * sin(theta)
                w, h = (1, 0.31) if i % 3 else (0.61, 0.16)
                pts.append(q + (radial * w + axis * h) * r)
                normals.append((axis - radial * 0.12).normalized())
                colors.append(tone)
                faces.append((t, t + 1 + i, t + 1 + (i + 1) % 15))
            target -= 1
            if not target:
                break
        if not target:
            break
    assert target == 0
    shell = bpy.data.meshes.new("sakura")
    shell.from_pydata(pts, [], faces)
    o.data = shell
    for f in shell.polygons:
        f.use_smooth = True
    shell.normals_split_custom_set_from_vertices(normals)
    ca = shell.color_attributes.new("Col", "FLOAT_COLOR", "POINT")
    rgba = [tuple(k**2.2 for k in c) + (1,) for c in colors]
    ca.data.foreach_set("color", np.asarray(rgba, dtype=np.float32).ravel())
    shell.color_attributes.active_color = ca
    save("crown" if big else "bloom", [o], False)


def crown(big, bush=False):
    start(172 if big else 91)
    u = random.uniform
    if bush:
        blobs = [(0, 0, 0.58, 0.93)]
    elif big:
        blobs = [(-0.16, 0.04, 3.38, 0.79), (0.45, -0.3, 3.25, 0.65)]
        for k in range(7):
            a = k * 2 * pi / 7 + 0.3
            blobs.append((0.87 * cos(a), 0.87 * sin(a), u(2.9, 3.17), u(0.59, 0.73)))
        for k in range(9):
            a = k * 2 * pi / 9 + 0.1
            blobs.append(((1.34 + 0.14 * cos(3 * a)) * cos(a), 1.31 * sin(a), u(2.38, 2.89), u(0.46, 0.62)))
        blobs.append((0, 0, 2.64, 0.81))
    else:
        blobs = [(0, 0.04, 1.94, 0.56), (0, 0, 1.61, 0.52)]
        for k in range(6):
            a = k * pi / 3 + 0.4
            blobs.append((0.53 * cos(a), 0.53 * sin(a), u(1.5, 1.85), u(0.39, 0.51)))
    if not bush:
        return clouds(big, blobs)
    bm = bmesh.new()
    for x, y, z, r in blobs:
        puff(bm, (x, y, z), r * 0.94, 0.84)
        for i in range(17):
            a = i * GOLD + z * 15
            h = (i - 8) / 9
            w = sqrt(1 - h * h)
            p = (x + cos(a) * w * r * 0.76, y + sin(a) * w * r * 0.76, z + h * r * 0.64)
            puff(bm, p, r * u(0.29, 0.51), 0.85)

    def relief(p):
        return 0.052 * noise.noise(p * 6) + 0.037 * noise.noise(p * 13)

    o = sculpt(bm, 0.03, 540, relief)

    def tint(p, n):
        return Vector(hexc(0x437445)).lerp(
            Vector(hexc(0x9DCC63)), max(0, min(1, p.z * 0.73 + n.z * 0.21 + 0.25 * noise.noise(p * 7)))
        )

    normals = iter([v.normal.copy() for v in o.data.vertices])
    ca = o.data.color_attributes.new("Col", "FLOAT_COLOR", "POINT")
    shades = [tuple(k**2.2 for k in tint(v.co, next(normals))) + (1,) for v in o.data.vertices]
    ca.data.foreach_set("color", np.asarray(shades, dtype=np.float32).ravel())
    o.data.color_attributes.active_color = ca
    petals = azalea_flowers(o, 19, 0.16)
    save("azalea", [o, petals])


# 老树根盘、扭转分枝
def cherry(big):
    start(54)
    bm = bmesh.new()

    def branch(points):
        rings = []
        for i, (x, y, z, r) in enumerate(points):
            p = Vector((x, y, z))
            n = (Vector(points[min(i + 1, len(points) - 1)][:3]) - Vector(points[max(i - 1, 0)][:3])).normalized()
            a = n.orthogonal().normalized() if not rings else (a - n * a.dot(n)).normalized()
            b = n.cross(a)
            ring = [bm.verts.new(p + (a * cos(k * pi / 5) + b * sin(k * pi / 5)) * r) for k in range(10)]
            if rings:
                for j in range(10):
                    bm.faces.new((rings[-1][j - 1], rings[-1][j], ring[j], ring[j - 1]))
            rings.append(ring)
        bm.faces.new(rings[0][::-1])
        bm.faces.new(rings[-1])

    branch(
        [
            (0, 0, -0.15, 0.36),
            (0.05, 0, 0.28, 0.295),
            (0.095, -0.04, 0.68, 0.235),
            (-0.05, 0, 1.22, 0.205),
            (-0.075, 0.04, 1.47, 0.226),
            (0.12, 0, 1.89, 0.15),
            (0.08, 0, 2.15, 0.115),
            (-0.24, 0.03, 2.84, 0.055),
        ]
    )
    for k in range(6):
        a = 1.047 * k + 0.12

        def pt(d, z, r, off=0):
            return (d * cos(a + off), d * sin(a + off), z, r)

        branch(
            [
                pt(0.12, 0.57, 0.132, 0.5),
                pt(0.26, 0.18, 0.14, 0.23),
                pt(0.45, 0.03, 0.09),
                pt(0.64, -0.05, 0.04, -0.17),
            ]
        )
        h = 1.33 + 0.34 * (k % 3)
        branch(
            [
                (0, 0, h, 0.16),
                pt(0.43, h + 0.31, 0.124, 0.15),
                pt(0.9, 2.04 + 0.12 * (k % 2), 0.09),
                pt(1.19, 2.19, 0.071, -0.13),
                pt(1.4, 2.69, 0.046, -0.19),
            ]
        )
        branch([pt(0.72, 1.99, 0.078, 0.06), pt(0.88, 2.3, 0.067, 0.39), pt(1.32, 2.63, 0.035, 0.57)])
    o = sculpt(
        bm, 0.03, 1720 if big else 590, lambda p: 0.021 * noise.noise(Vector((p.x * 10, p.y * 10, p.z * 3)))
    )

    def bark_tint(p, n):
        k = (
            0.96
            + 0.19 * noise.noise(Vector((p.x * 9, p.y * 9, p.z * 2)))
            + 0.11 * noise.noise(Vector((p.x * 5, p.y * 5, p.z * 34)))
        )
        return hexc(0x835044, k)

    paint(o, bark_tint)
    if not big:
        o.scale = (0.47, 0.47, 0.61)
    save("trunk" if big else "bough", [o])


def guardian():
    start(51)
    st, sd = 0xD5CDC0, 0xB9AFA5
    pieces = []
    for z, w, h, c in [
        (0.025, 0.37, 0.06, sd),
        (0.137, 0.328, 0.18, st),
        (0.235, 0.35, 0.04, sd),
        (0.28, 0.381, 0.06, st),
    ]:
        pieces.append(col(box(w, w, h, (0, 0, z), bevel=0.012, seg=1), hexc(c)))

    def oval(c, x, y, z, w, d, h, angle=0, sub=2):
        o = ball(1, (x, -y, z), 1 if max(w, d, h) < 0.041 else sub)
        o.scale = (w, d, h)
        o.rotation_euler.y = angle
        pieces.append(col(o, hexc(c)))

    oval(st, 0, -0.028, 0.438, 0.118, 0.132, 0.141)
    oval(st, 0, 0.036, 0.525, 0.11, 0.097, 0.132)
    oval(sd, 0, -0.009, 0.628, 0.147, 0.11, 0.139)
    oval(st, 0, 0.075, 0.635, 0.12, 0.095, 0.105)
    for k in range(9):
        a = k * 2 * pi / 9
        oval(0xC4B8A8, sin(a) * 0.117, 0.043, 0.628 + cos(a) * 0.111, 0.046, 0.053, 0.047)
    for s in [-1, 1]:
        oval(sd, s * 0.08, -0.072, 0.394, 0.066, 0.077, 0.087)
        oval(st, s * 0.072, 0.088, 0.421, 0.038, 0.038, 0.112, s * -0.09)
        oval(st, s * 0.075, 0.118, 0.335, 0.048, 0.057, 0.031)
        oval(st, s * 0.086, 0.032, 0.73, 0.035, 0.026, 0.058, s * 0.48)
        oval(0x43302E, s * 0.05, 0.157, 0.651, 0.015, 0.013, 0.019)
        oval(0xEFE6D4, s * 0.054, 0.154, 0.681, 0.04, 0.018, 0.016, s * -0.29)
        oval(0xE3D9CB, s * 0.026, 0.162, 0.607, 0.046, 0.04, 0.034)
    oval(0x6C554A, 0, 0.193, 0.63, 0.028, 0.017, 0.019)
    oval(st, 0, 0.148, 0.578, 0.049, 0.043, 0.023)
    for k in range(7):
        a = k * 0.65
        oval(sd, 0, -0.159 + cos(a) * 0.049, 0.50 + sin(a) * 0.065, 0.038, 0.036, 0.044)
    save("komainu", pieces)


if __name__ == "__main__":
    guardian()
    crown(True)
    crown(False)
    crown(False, True)
    cherry(True)
    cherry(False)
