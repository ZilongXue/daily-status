# Blender 脚本：生成小岛的树 / 灌木 / 石头（顶点色 = 底色 × 烘焙 AO），导出 glb
import bpy, bmesh, math, random, sys, colorsys
from mathutils import Vector, noise
OUT = sys.argv[-1]
GOLD = math.pi * (3 - math.sqrt(5))

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = 48; s.cycles.device = 'CPU'
    return s

def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join(); o = bpy.context.active_object; o.name = name; return o

def apply(o, mod):
    bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier=mod.name)

CLUMPS = []
TUFT_F, TUFT_AMP = 7.0, 0.05
def tuft(co):
    # 一簇簇小叶团：Voronoi 每个格子中间鼓起来、格子之间压出缝
    d, _ = noise.voronoi(co * TUFT_F, distance_metric='DISTANCE', exponent=2.5)
    e = min(1, (d[1] - d[0]) * 2.2)          # 0 在缝里，1 在格子中央
    return e * e * (3 - 2 * e) - 0.5
def blob_canopy(blobs, seed, voxel=0.02, dec=0.16, squash=0.88):
    random.seed(seed); parts = []; CLUMPS.clear()
    for i, (c, r) in enumerate(blobs):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=r * 0.8, location=c); parts.append(bpy.context.active_object)
        CLUMPS.append((Vector(c) * 1, r * 0.8, random.uniform(-1, 1), random.uniform(-1, 1)))
        n = 7 if r > 0.4 else 5
        for k in range(n):
            y = 1 - (k + 0.5) / n * 1.5; rr = math.sqrt(max(0, 1 - y * y)); th = k * GOLD + i + seed
            d = Vector((math.cos(th) * rr, math.sin(th) * rr, y))
            cr = r * random.uniform(0.38, 0.5); cc = Vector(c) + d * (r * 0.78)
            bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=cr, location=cc); parts.append(bpy.context.active_object)
            CLUMPS.append((cc.copy(), cr, random.uniform(-1, 1), random.uniform(-1, 1)))
    o = join(parts, "canopy"); o.scale.z = squash
    for i, (cc, cr, a, b) in enumerate(CLUMPS): CLUMPS[i] = (Vector((cc.x, cc.y, cc.z * squash)), cr, a, b)
    bpy.ops.object.transform_apply(scale=True)
    m = o.modifiers.new("r", 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = voxel; apply(o, m)
    m = o.modifiers.new("s", 'SMOOTH'); m.factor = 0.5; m.iterations = 4; apply(o, m)
    for v in o.data.vertices: v.co += v.normal * (voxel * 0.3 * noise.noise(v.co * 14) + TUFT_AMP * tuft(v.co))
    m = o.modifiers.new("s2", 'SMOOTH'); m.factor = 0.5; m.iterations = 2; apply(o, m)   # 叶团边缘圆一点，不要碎石头感
    m = o.modifiers.new("d", 'DECIMATE'); m.ratio = dec; apply(o, m)
    bpy.ops.object.shade_smooth(); return o

def trunk(pts, radii, branches=()):
    bm = bmesh.new(); vs = [bm.verts.new(p) for p in pts]
    for a, b in zip(vs, vs[1:]): bm.edges.new((a, b))
    extra = []
    for (i, p, r) in branches:
        v = bm.verts.new(p); bm.edges.new((vs[i], v)); extra.append(r)
    for k in range(4):
        a = k * math.pi / 2 + 0.4; v = bm.verts.new((math.cos(a) * radii[0] * 1.7, math.sin(a) * radii[0] * 1.7, -0.03)); bm.edges.new((vs[0], v)); extra.append(radii[0] * 0.4)
    me = bpy.data.meshes.new("trunk"); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new("trunk", me); bpy.context.scene.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    sk = o.modifiers.new("skin", 'SKIN')
    for sv, rr in zip(o.data.skin_vertices[0].data, list(radii) + extra): sv.radius = (rr, rr)
    sub = o.modifiers.new("sub", 'SUBSURF'); sub.levels = 2
    apply(o, sk); apply(o, sub)
    for v in o.data.vertices: v.co += v.normal * 0.01 * noise.noise(Vector((v.co.x * 3, v.co.y * 3, v.co.z * 22)))
    bpy.ops.object.shade_smooth(); return o

def paint(o, fn):
    ca = o.data.color_attributes.new("Col", 'FLOAT_COLOR', 'POINT')
    for i, v in enumerate(o.data.vertices):
        c = fn(v.co, v.normal); ca.data[i].color = (c[0] ** 2.2, c[1] ** 2.2, c[2] ** 2.2, 1)
    o.data.color_attributes.active_color = ca

def bake_ao(objs, k=0.5):
    sc = bpy.context.scene
    g = bpy.data.objects.new("g", bpy.data.meshes.new("g")); bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=5); bm.to_mesh(g.data); bm.free(); sc.collection.objects.link(g)
    for o in objs:
        mat = bpy.data.materials.new("m"); mat.use_nodes = True; o.data.materials.append(mat)
        ao = o.data.color_attributes.new("AO", 'FLOAT_COLOR', 'POINT'); o.data.color_attributes.active_color = ao
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        sc.render.bake.target = 'VERTEX_COLORS'; bpy.ops.object.bake(type='AO')
        col = o.data.color_attributes["Col"]
        for i in range(len(ao.data)):
            a = (1 - k) + k * ao.data[i].color[0]; c = col.data[i].color; col.data[i].color = (c[0] * a, c[1] * a, c[2] * a, 1)
        o.data.color_attributes.remove(ao); o.data.color_attributes.active_color = col; o.data.materials.clear()
    bpy.data.objects.remove(g)

def export(name, objs, height=None):
    o = join(objs, name) if len(objs) > 1 else objs[0]
    if height:
        h = max(v.co.z for v in o.data.vertices); s = height / h
        o.scale = (s, s, s); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.transform_apply(scale=True)
    tris = sum(len(p.vertices) - 2 for p in o.data.polygons)
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f"{OUT}/{name}.glb", export_format='GLB', use_selection=True, export_vertex_color='ACTIVE', export_normals=True, export_texcoords=False, export_materials='NONE')
    print("EXPORT", name, tris)

SUN = Vector((0.5, -0.6, 0.8)).normalized()  # 游戏里太阳的方向（Blender 坐标）
def leaf_fn(hue, sat=0.42, lit=0.33, z0=1.0, zr=1.2):
    def f(co, n):
        t = max(0, min(1, (co.z - z0) / zr)); up = max(0, n.z)
        # 属于哪一团叶子：每团自己的色相 / 亮度偏一点，团与团分得开
        best, ja, jb, edge = 1e9, 0, 0, 0
        for cc, cr, a, b in CLUMPS:
            d = (co - cc).length - cr
            if d < best: best, ja, jb = d, a, b
        sun = max(0, n.dot(SUN))
        fleck = noise.noise(co * 30) * 0.5 + noise.noise(co * 61) * 0.3  # 细碎的叶影
        tf = tuft(co) + 0.5                                               # 叶团中央亮、缝里暗
        h = hue - 0.06 * t - 0.03 * sun + 0.018 * ja + 0.02 * (0.6 - tf)
        l = lit + 0.1 * t + 0.06 * up + 0.1 * sun ** 2 + 0.035 * jb + 0.04 * fleck + 0.09 * (tf - 0.6) + 0.05 * tf * sun
        sa = sat + 0.1 * sun - 0.04 * (1 - up)
        return colorsys.hls_to_rgb(h, max(0.08, min(0.9, l)), max(0, min(1, sa)))
    return f
def bark(co, n):
    a = math.atan2(co.y, co.x)
    groove = abs(math.sin(a * 7 + noise.noise(Vector((co.x * 3, co.y * 3, co.z * 4))) * 3 + co.z * 1.5))
    k = 0.78 + 0.16 * groove ** 0.5 + 0.08 * noise.noise(Vector((co.x * 8, co.y * 8, co.z * 40)))
    k *= 0.8 + 0.2 * min(1, co.z / 0.3)  # 根部暗一点
    c = Vector((0.52 * k, 0.35 * k, 0.23 * k))
    if co.z < 0.35 and n.y > 0.2 and noise.noise(co * 9) > 0.0: c = c.lerp(Vector((0.36, 0.48, 0.22)), 0.55)  # 背阴面根部一点苔藓
    return c
# ---------------- round trees: 3 variants
TREES = [
    ("tree_a", 3, [((0, 0, 1.55), 0.62), ((0.42, 0.12, 1.32), 0.46), ((-0.4, 0.1, 1.36), 0.45), ((0.05, -0.32, 1.42), 0.44), ((0.02, 0.38, 1.3), 0.42), ((0.1, 0.02, 1.95), 0.4), ((-0.28, -0.2, 1.75), 0.36), ((0.3, -0.18, 1.78), 0.34)], 0.34),
    ("tree_b", 7, [((0, 0, 1.45), 0.55), ((0.36, -0.1, 1.3), 0.42), ((-0.34, 0.14, 1.28), 0.4), ((0.0, 0.3, 1.62), 0.38), ((0.05, -0.05, 1.85), 0.36)], 0.31),
    ("tree_c", 11, [((0, 0, 1.6), 0.5), ((0.3, 0.2, 1.4), 0.4), ((-0.32, -0.1, 1.45), 0.4), ((0.1, -0.3, 1.5), 0.36), ((-0.05, 0.05, 2.0), 0.36), ((0.0, 0.0, 2.3), 0.26)], 0.36),
]
for name, seed, blobs, hue in TREES:
    reset(); random.seed(seed)
    c = blob_canopy(blobs, seed)
    t = trunk([(0, 0, 0), (0.02, 0, 0.45), (0.0, 0.03, 0.9), (0.04, 0.0, 1.25)], [0.13, 0.1, 0.085, 0.06], [(2, (0.3, 0.05, 1.28), 0.04), (2, (-0.28, -0.04, 1.3), 0.04)])
    paint(c, leaf_fn(hue)); paint(t, bark); bake_ao([c, t]); export(name, [c, t], height=1.75)

# ---------------- pine: stacked drooping tiers
reset(); random.seed(5); tiers = []; PT = []
for i in range(5):
    r0 = 0.62 - i * 0.11; h = 0.55 - i * 0.04; z = 0.35 + i * 0.32
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=r0, radius2=0.02, depth=h, location=(0, 0, z + h / 2))
    o = bpy.context.active_object
    for v in o.data.vertices:  # 下沿一圈圆圆的波浪往下垂
        if v.co.z < -h / 2 + 1e-3:
            a = math.atan2(v.co.y, v.co.x); w = 0.5 + 0.5 * math.cos(a * 9 + i)
            v.co.x *= 1 + 0.08 * w; v.co.y *= 1 + 0.08 * w; v.co.z -= 0.07 * w
    tiers.append(o); PT.append((Vector((0, 0, z + h * 0.3)), r0 * 0.55, random.uniform(-1, 1), random.uniform(-1, 1)))
p = join(tiers, "pine")
m = p.modifiers.new("r", 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = 0.02; apply(p, m)
m = p.modifiers.new("s", 'SMOOTH'); m.factor = 0.5; m.iterations = 3; apply(p, m)
def ridge(co):  # 顺着枝条方向的一道道针叶棱
    a = math.atan2(co.y, co.x); return math.sin(a * 34 + noise.noise(co * 5) * 2.5) * 0.5 + 0.5
for v in p.data.vertices:
    if abs(v.normal.z) < 0.97: v.co += v.normal * 0.016 * (ridge(v.co) - 0.5)
m = p.modifiers.new("d", 'DECIMATE'); m.ratio = 0.2; apply(p, m); bpy.ops.object.shade_smooth()
t = trunk([(0, 0, 0), (0, 0, 0.5)], [0.08, 0.06])
CLUMPS[:] = PT; pf = leaf_fn(0.40, 0.42, 0.25, 0.3, 1.6)
paint(p, lambda co, n: [c * (0.86 + 0.26 * ridge(co)) for c in pf(co, n)]); paint(t, bark); bake_ao([p, t]); export("pine", [p, t], height=1.7)

# ---------------- bushes
for name, seed, blobs in [("bush_a", 21, [((0, 0, 0.32), 0.34), ((0.3, 0.08, 0.24), 0.26), ((-0.28, 0.06, 0.25), 0.25), ((0, -0.22, 0.28), 0.24)]),
                          ("bush_b", 23, [((0, 0, 0.28), 0.3), ((0.24, -0.1, 0.22), 0.22), ((-0.2, 0.12, 0.2), 0.22)])]:
    reset(); c = blob_canopy(blobs, seed, voxel=0.022, dec=0.25)
    for v in c.data.vertices:
        if v.co.z < 0: v.co.z = 0
    paint(c, leaf_fn(0.33, 0.42, 0.3, 0.0, 0.6)); bake_ao([c]); export(name, [c], height=0.5)

# ---------------- rocks: unit radius
for name, seed, sx, sy, sz in [("rock_a", 1, 1.15, 0.95, 0.68), ("rock_b", 2, 1.0, 1.0, 0.8), ("rock_c", 4, 1.25, 0.85, 0.55)]:
    reset(); random.seed(seed); r = 1.0
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=r); o = bpy.context.active_object
    o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(scale=True)
    cuts = [(Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(0.2, 1))).normalized(), r * random.uniform(0.55, 0.75)) for _ in range(10)]
    for v in o.data.vertices:
        p = v.co.copy()
        for n, d in cuts:
            k = p.dot(n) - d
            if k > 0: p -= n * k
        if p.z < -r * 0.3: p.z = -r * 0.3
        p += p.normalized() * r * 0.04 * noise.noise(p * 6 + Vector((seed, 0, 0)))
        p += p.normalized() * r * 0.015 * noise.noise(p * 25)
        v.co = p
    m = o.modifiers.new("s", 'SMOOTH'); m.factor = 0.35; m.iterations = 2; apply(o, m)
    m = o.modifiers.new("d", 'DECIMATE'); m.ratio = 0.35; apply(o, m); bpy.ops.object.shade_smooth()
    for v in o.data.vertices: v.co.z += r * 0.3
    def rk(co, n, seed=seed):
        up = max(0, n.z); nn = noise.noise(co * 3 + Vector((seed, 0, 0)))
        strata = 0.5 + 0.5 * math.sin(co.z * 16 + noise.noise(co * 2) * 3)          # 一层层的纹路
        speck = noise.noise(co * 40) * 0.5 + noise.noise(co * 90) * 0.5              # 细碎的颗粒
        c = Vector((0.6, 0.6, 0.63)) * (0.84 + 0.1 * nn + 0.1 * strata + 0.08 * speck)
        c = c.lerp(Vector((0.8, 0.76, 0.66)), up * 0.55 + 0.2 * max(0, n.dot(SUN)))
        mo = noise.noise(co * 4 + Vector((0, seed, 0)))
        if up > 0.45: c = c.lerp(Vector((0.45, 0.62, 0.3)) * (0.88 + 0.2 * speck), max(0, min(0.95, (mo + 0.2) * 3.5 * (up - 0.45) * 2.5)))  # 顶上一片片苔藓
        return c
    paint(o, rk); bake_ao([o], 0.55); export(name, [o])

# ---------------- 门口的桃树：灰度顶点色（亮度 + 烘焙暗部），游戏里用材质色按季节上色
LEAVES = [[0, 1.35, 0, 0.62], [0.42, 1.2, 0.18, 0.45], [-0.4, 1.22, 0.1, 0.47], [0.05, 1.25, -0.4, 0.48], [0.1, 1.75, 0.05, 0.47], [-0.22, 1.6, 0.32, 0.36], [0.3, 1.58, -0.22, 0.36], [0.02, 2.08, 0, 0.3]]
reset(); random.seed(31)
c = blob_canopy([((x, -z, y), r * 0.95) for x, y, z, r in LEAVES], 31, voxel=0.021, dec=0.17, squash=1.0)
t = trunk([(0, 0, 0), (0.01, 0, 0.5), (0.0, 0.02, 0.95), (0.03, 0, 1.2)], [0.19, 0.15, 0.12, 0.09], [(2, (0.38, -0.05, 1.12), 0.05), (2, (-0.33, 0.04, 1.15), 0.05)])
def neutral(co, n):
    t = max(0, min(1, (co.z - 0.9) / 1.4)); up = max(0, n.z); tf = tuft(co) + 0.5
    l = 0.58 + 0.18 * t + 0.12 * up + 0.12 * (tf - 0.5) + 0.05 * noise.noise(co * 40)
    return (l, l, l)
paint(c, neutral); paint(t, bark); bake_ao([c, t]); export("tree_peach", [c]); export("peach_trunk", [t])
