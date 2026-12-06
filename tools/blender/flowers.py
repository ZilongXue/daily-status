# Blender 脚本：草地小花（花瓣 / 花心 / 花苞 / 茎）、花田郁金香（花杯 / 茎 / 叶）、草丛。
# 顶点色是灰度（明暗 + 叶脉 + 烘焙暗部），游戏里乘实例颜色；Blender 坐标 z 朝上，导出后 = three 的 y
exec(open(__file__.rsplit("/", 1)[0] + "/common.py").read())
import math, random

def mesh_from(verts, faces, name):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o
    return o
def smooth_all(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.shade_smooth()
def blade(length, width, nseg, nw, shape, curl=0.0, cup=0.0, twist=0.0, droop=0.0, solid=True):
    """一片叶 / 花瓣：沿 +x 方向长出去。shape(t) = 该处宽度比例；cup 让两边往上翘（凹面朝上）"""
    V, F = [], []
    for i in range(nseg + 1):
        t = i / nseg; w = width * shape(t); a = twist * t
        x = length * t; zc = curl * t * t - droop * t ** 3
        for j in range(nw + 1):
            s = j / nw * 2 - 1; y = s * w / 2; z = zc + cup * s * s * w
            V.append((x, y * math.cos(a) - z * 0 , z + y * math.sin(a)))
    for i in range(nseg):
        for j in range(nw):
            a = i * (nw + 1) + j; F.append((a, a + 1, a + nw + 2, a + nw + 1))
    o = mesh_from(V, F, "blade")
    if solid: m = o.modifiers.new("s", 'SOLIDIFY'); m.thickness = 0.004 * width / 0.05; m.offset = 0; apply(o, m)
    smooth_all(o); return o
def rotz(o, a, loc=(0, 0, 0), rx=0.0, ry=0.0):
    o.rotation_euler = (rx, ry, a); o.location = loc
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); return o
def gray(fn): return lambda co, n: (lambda v: (v, v, v))(fn(co, n))
def bake_soft(objs, k=0.35):
    # 小东西不放地面，只烤自身的缝隙
    sc = bpy.context.scene
    for o in objs:
        mat = bpy.data.materials.new("m"); mat.use_nodes = True; o.data.materials.append(mat)
        ao = o.data.color_attributes.new("AO", 'FLOAT_COLOR', 'POINT'); o.data.color_attributes.active_color = ao
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        sc.world = sc.world or bpy.data.worlds.new("w"); sc.render.bake.target = 'VERTEX_COLORS'; bpy.ops.object.bake(type='AO')
        col = o.data.color_attributes["Col"]
        for i in range(len(ao.data)):
            a = (1 - k) + k * ao.data[i].color[0]; c = col.data[i].color; col.data[i].color = (c[0] * a, c[1] * a, c[2] * a, 1)
        o.data.color_attributes.remove(ao); o.data.color_attributes.active_color = col; o.data.materials.clear()
def ship(name, objs, k=0.35):
    o = join(objs, name) if len(objs) > 1 else objs[0]
    bake_soft([o], k); export(name, [o])

# ---------------------------------------------------------------- 小花：一片花瓣（沿 +x，内端在 x≈-0.05，游戏里绕花心摆 5 片）
reset()
p = blade(0.115, 0.105, 7, 5, lambda t: math.sin(math.pi * min(1, t * 0.8 + 0.2)) ** 0.45 * (1 - 0.15 * t ** 4), curl=0.035, cup=0.07)
for v in p.data.vertices: v.co.x -= 0.045
paint(p, gray(lambda co, n: min(1.0, 0.72 + 0.28 * min(1, (co.x + 0.045) / 0.09)) * (0.93 + 0.07 * abs(math.cos(co.y * 90)))))
ship("fl_petal", [p], 0.2)
# 花心：小圆顶 + 一圈小颗粒
reset(); parts = []
bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=6, radius=0.042, location=(0, 0, 0)); d = bpy.context.active_object; d.scale.z = 0.6
bpy.ops.object.transform_apply(scale=True); smooth_all(d); parts.append(d)
for i in range(10):
    a = i / 10 * 2 * math.pi
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.011, location=(math.cos(a) * 0.033, math.sin(a) * 0.033, 0.012)); parts.append(bpy.context.active_object)
for o in parts: paint(o, gray(lambda co, n: 0.75 + 0.25 * max(0, n.z) + 0.08 * noise.noise(co * 120)))
ship("fl_heart", parts, 0.3)
# 花苞：水滴形 + 三片萼片
reset(); parts = []
bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.05, location=(0, 0, 0)); b = bpy.context.active_object
for v in b.data.vertices:
    t = min(1, max(0, (v.co.z / 0.05 + 1) / 2)); s = 1 - 0.55 * t ** 1.5; v.co.x *= s; v.co.y *= s; v.co.z *= 1.35
smooth_all(b); paint(b, gray(lambda co, n: 0.8 + 0.2 * max(0, n.z) + 0.06 * math.cos(math.atan2(co.y, co.x) * 5))); parts.append(b)
for i in range(3):
    s = blade(0.065, 0.04, 4, 2, lambda t: math.sin(math.pi * min(1, t * 0.9 + 0.1)), curl=0.0)
    paint(s, gray(lambda co, n: 0.62 + 0.2 * max(0, n.z)))
    rotz(s, i * 2 * math.pi / 3, (0, 0, -0.04), ry=-1.0); parts.append(s)
ship("fl_bud", parts, 0.3)
# 茎：微弯 + 一片叶子（总高 0.34，中心在原点）
reset(); parts = []
bpy.ops.curve.primitive_bezier_curve_add(location=(0, 0, 0)); c = bpy.context.active_object
sp = c.data.splines[0]; sp.bezier_points[0].co = (0, 0, -0.17); sp.bezier_points[0].handle_left = (0, 0, -0.25); sp.bezier_points[0].handle_right = (0.0, 0.02, -0.05)
sp.bezier_points[1].co = (0.015, 0, 0.17); sp.bezier_points[1].handle_left = (0.02, 0, 0.08); sp.bezier_points[1].handle_right = (0.015, 0, 0.25)
c.data.bevel_depth = 0.012; c.data.bevel_resolution = 1; c.data.resolution_u = 4
bpy.ops.object.convert(target='MESH'); st = bpy.context.active_object; smooth_all(st)
paint(st, gray(lambda co, n: 0.8 + 0.15 * (co.z + 0.17) / 0.34)); parts.append(st)
for k, (h, a) in enumerate(((-0.08, 0.3), (0.0, 3.4))):
    lf = blade(0.12, 0.045, 6, 2, lambda t: math.sin(math.pi * min(1, t * 0.92 + 0.08)) ** 0.8, curl=0.05, cup=0.15, droop=0.03)
    paint(lf, gray(lambda co, n: 0.85 + 0.12 * max(0, n.z) - 0.1 * (abs(co.y) < 0.003)))
    rotz(lf, a, (0, 0, h), ry=-0.55); parts.append(lf)
ship("fl_stem", parts, 0.3)

# ---------------------------------------------------------------- 郁金香：花杯（3 内 + 3 外瓣，中心 y=0.25）、茎（0→0.22）、两片长叶
reset(); parts = []
for ring, (r0, n0, sc) in enumerate(((0.0, 0.0, 1.0), (0.012, math.pi / 3, 0.94))):
    for i in range(3):
        a = n0 + i * 2 * math.pi / 3
        pt = blade(0.12 * sc, 0.075 * sc, 8, 4, lambda t: (math.sin(math.pi * min(1, t * 0.85 + 0.15)) ** 0.6) * (1 - 0.35 * t ** 4), curl=-0.03, cup=0.32)
        # 竖起来：花瓣沿 +z 长，凹面朝内
        rotz(pt, 0, (0, 0, 0), ry=-math.pi / 2 + 0.22)
        for v in pt.data.vertices: v.co.x += 0.032 - r0 * 0.5
        pt.rotation_euler.z = a; bpy.ops.object.select_all(action='DESELECT'); pt.select_set(True); bpy.context.view_layer.objects.active = pt; bpy.ops.object.transform_apply(rotation=True)
        for v in pt.data.vertices: v.co.z += 0.25 - 0.075
        paint(pt, gray(lambda co, n: min(1, 0.7 + 0.3 * (co.z - 0.17) / 0.12 + 0.06 * max(0, n.z)) * (0.95 + 0.05 * math.cos(math.atan2(co.y, co.x) * 14))))
        parts.append(pt)
ship("tu_cup", parts, 0.45)
reset(); parts = []
bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.011, depth=0.22, location=(0, 0, 0.11)); st = bpy.context.active_object
for v in st.data.vertices: v.co.x += 0.01 * (v.co.z / 0.22) ** 2
smooth_all(st); paint(st, gray(lambda co, n: 0.82 + 0.15 * co.z / 0.22)); parts.append(st)
ship("tu_stem", parts, 0.2)
reset(); parts = []
for k, a in enumerate((0.2, 3.1)):
    lf = blade(0.2, 0.05, 8, 3, lambda t: math.sin(math.pi * min(1, t * 0.9 + 0.1)) ** 0.7, curl=0.0, cup=0.25)
    rotz(lf, 0, (0, 0, 0), ry=-math.pi / 2 + 0.35 + 0.1 * k)
    for v in lf.data.vertices: v.co.x += 0.03 * (v.co.z / 0.2) ** 2  # 往外弯
    lf.rotation_euler.z = a; bpy.ops.object.select_all(action='DESELECT'); lf.select_set(True); bpy.context.view_layer.objects.active = lf; bpy.ops.object.transform_apply(rotation=True)
    paint(lf, gray(lambda co, n: 0.75 + 0.25 * min(1, co.z / 0.18) - 0.08 * (abs(math.atan2(co.y, co.x) % 3.14 - 1.57) < 0.02)))
    parts.append(lf)
ship("tu_leaf", parts, 0.3)

# ---------------------------------------------------------------- 草丛：7 片弯叶，长短宽窄不一、带一点扭（总高 ≈0.27，和原来一样）
reset(); random.seed(4); parts = []
for i in range(6):
    L = 0.2 + random.uniform(0, 0.1) * (1 if i % 3 else 0.6); W = random.uniform(0.032, 0.05)
    b = blade(L, W, 4, 1, lambda t: (1 - t) ** 0.9 * (1 - 0.15 * t) + 0.02, curl=0.0, twist=random.uniform(-0.6, 0.6), solid=False)
    for m in list(b.modifiers): pass
    rotz(b, 0, (0, 0, 0), ry=-math.pi / 2 + random.uniform(0.15, 0.45))
    for v in b.data.vertices: v.co.x += random.uniform(0.07, 0.12) * (v.co.z / L) ** 2
    b.rotation_euler.z = i / 6 * 2 * math.pi + random.uniform(-0.3, 0.3); b.location = (random.uniform(-0.02, 0.02), random.uniform(-0.02, 0.02), 0)
    bpy.ops.object.select_all(action='DESELECT'); b.select_set(True); bpy.context.view_layer.objects.active = b; bpy.ops.object.transform_apply(location=True, rotation=True)
    paint(b, lambda co, n: (1, 1, 1)); parts.append(b)
o = join(parts, "grass_tuft"); export("grass_tuft", [o])
