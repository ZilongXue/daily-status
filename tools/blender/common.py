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
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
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
