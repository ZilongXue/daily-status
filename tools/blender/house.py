# Blender 脚本：主岛小木屋 + 码头（顶点色 × 烘焙 AO），导出 glb。Blender 坐标 z 朝上，门朝 -y（游戏里的 +z）
exec(open(__file__.rsplit("/", 1)[0] + "/common.py").read())
import math, random

def ground_bake(objs, k=0.55, gz=0.0, size=5):
    sc = bpy.context.scene
    g = bpy.data.objects.new("g", bpy.data.meshes.new("g")); bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=size); bm.to_mesh(g.data); bm.free(); sc.collection.objects.link(g); g.location.z = gz
    o = join(objs, "tmp") if len(objs) > 1 else objs[0]
    mat = bpy.data.materials.new("m"); mat.use_nodes = True; o.data.materials.append(mat)
    ao = o.data.color_attributes.new("AO", 'FLOAT_COLOR', 'POINT'); o.data.color_attributes.active_color = ao
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    sc.render.bake.target = 'VERTEX_COLORS'; bpy.ops.object.bake(type='AO')
    col = o.data.color_attributes["Col"]
    for i in range(len(ao.data)):
        a = (1 - k) + k * ao.data[i].color[0]; c = col.data[i].color; col.data[i].color = (c[0] * a, c[1] * a, c[2] * a, 1)
    o.data.color_attributes.remove(ao); o.data.color_attributes.active_color = col; o.data.materials.clear()
    bpy.data.objects.remove(g); return o

def active(): return bpy.context.active_object
def smooth(o, angle=40):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))
def finish(o, bevel=0.0, seg=2, sub=0):
    if sub:
        m = o.modifiers.new("sd", 'SUBDIVIDE' if False else 'SUBSURF'); m.levels = sub; m.subdivision_type = 'SIMPLE'; apply(o, m)
    if bevel:
        m = o.modifiers.new("b", 'BEVEL'); m.width = bevel; m.segments = seg; m.limit_method = 'ANGLE'; apply(o, m)
    smooth(o); return o
def box(sx, sy, sz, loc, rot=(0, 0, 0), bevel=0.012, seg=2, sub=0, xcuts=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = active()
    o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if xcuts:  # 只沿 x 方向切几刀（木纹要顶点）
        bm = bmesh.new(); bm.from_mesh(o.data)
        es = [e for e in bm.edges if abs((e.verts[0].co - e.verts[1].co).normalized().x) > 0.9]
        bmesh.ops.subdivide_edges(bm, edges=es, cuts=xcuts, use_grid_fill=True); bm.to_mesh(o.data); bm.free()
    return finish(o, bevel, seg, sub)
def cyl(r, h, loc, rot=(0, 0, 0), v=12, bevel=0.0, r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=h, location=loc, rotation=rot)
    else: bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r, radius2=r2, depth=h, location=loc, rotation=rot)
    return finish(active(), bevel)
def ball(r, loc, sub=2):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=r, location=loc); o = active(); smooth(o, 80); return o
def col(o, fn):
    if isinstance(fn, tuple): c0 = fn; fn = lambda co, n: c0
    paint(o, fn); return o
def hexc(h, k=1.0): return tuple(((h >> s) & 255) / 255 * k for s in (16, 8, 0))
def jit(c, j): return tuple(max(0, min(1, x * j)) for x in c)

def wood(base, grain_axis=0, scale=1.0, seed=0):
    b = hexc(base)
    def f(co, n):
        u = co[grain_axis] * 3 * scale
        g = noise.noise(Vector((u, co[(grain_axis + 1) % 3] * 40, co[(grain_axis + 2) % 3] * 40 + seed)))
        k = 0.92 + 0.1 * g + 0.04 * noise.noise(co * 9 + Vector((seed, 0, 0)))
        return jit(b, k)
    return f

# =====================================================================  小木屋
reset(); random.seed(3)
W, D, H = 1.0, 0.82, 0.62; parts = []
# 石头地基：一圈圆润的石块
stone = hexc(0xd2c6b6)
for side in range(4):
    L = W + 0.14 if side % 2 == 0 else D + 0.14
    n = 7 if side % 2 == 0 else 6
    for i in range(n):
        t = -L / 2 + (i + 0.5) * L / n; w = L / n * 1.02
        if side == 0: loc = (t, -(D + 0.14) / 2 + 0.03, 0.065)
        elif side == 2: loc = (t, (D + 0.14) / 2 - 0.03, 0.065)
        elif side == 1: loc = ((W + 0.14) / 2 - 0.03, t, 0.065)
        else: loc = (-(W + 0.14) / 2 + 0.03, t, 0.065)
        sx, sy = (w, 0.09) if side % 2 == 0 else (0.09, w)
        o = box(sx, sy, 0.13 + random.uniform(-0.01, 0.015), loc, bevel=0.028, seg=1)
        parts.append(col(o, jit(stone, random.uniform(0.88, 1.06))))
parts.append(col(box(W + 0.06, D + 0.06, 0.12, (0, 0, 0.06), bevel=0.01), jit(stone, 0.85)))
# 墙：奶油色灰泥，带一点不均匀
plaster = hexc(0xfff0da)
def plaster_fn(co, n):
    k = 0.96 + 0.035 * noise.noise(co * 14) + 0.02 * noise.noise(co * 40) - 0.05 * max(0, 0.25 - co.z) * 4
    return jit(plaster, k)
walls = box(W, D, H, (0, 0, 0.12 + H / 2), bevel=0.01, sub=2)
parts.append(col(walls, plaster_fn))
# 山墙三角（左右两侧，屋顶下面）
ROOF_B, ROOF_T, HALF = 0.72, 1.32, 0.6
for sx in (-1, 1):
    bm = bmesh.new()
    vs = [bm.verts.new((sx * W / 2 * 0.995, y, z)) for y, z in [(-D / 2, 0.12 + H), (D / 2, 0.12 + H), (0, ROOF_T - 0.04)]]
    bm.faces.new(vs if sx > 0 else vs[::-1]); me = bpy.data.meshes.new("gable"); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new("gable", me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o
    m = o.modifiers.new("s", 'SOLIDIFY'); m.thickness = 0.04; apply(o, m)
    parts.append(col(finish(o, 0.004), plaster_fn))
# 木框架：角柱、腰线、山墙上的斜撑
timber = 0xb8834f
for sx in (-1, 1):
    for sy in (-1, 1):
        parts.append(col(box(0.085, 0.085, H + 0.03, (sx * W / 2, sy * D / 2, 0.12 + H / 2), bevel=0.014), wood(timber, 2, seed=sx + sy * 3)))
for z in (0.12 + 0.02, 0.12 + H * 0.42, 0.12 + H - 0.015):
    for sy in (-1, 1): parts.append(col(box(W + 0.03, 0.05, 0.045, (0, sy * (D / 2 + 0.008), z), bevel=0.01), wood(timber + 0x080808, 0, seed=z * 9 + sy)))
    for sx in (-1, 1): parts.append(col(box(0.05, D + 0.03, 0.045, (sx * (W / 2 + 0.008), 0, z), bevel=0.01), wood(timber + 0x080808, 1, seed=z * 7 + sx)))
for sx in (-1, 1):  # 山墙：中间一根竖木 + 两根斜木
    x = sx * (W / 2 + 0.012)
    parts.append(col(box(0.045, 0.045, ROOF_T - 0.12 - H - 0.06, (x, 0, (0.12 + H + ROOF_T) / 2 - 0.03), bevel=0.008), wood(timber, 2)))
# 屋顶：两片厚板 + 一排排鱼鳞瓦，瓦片颜色深浅不一
roofc = hexc(0xee7d84)
slope = math.atan2(ROOF_T - ROOF_B, HALF); sl = math.hypot(ROOF_T - ROOF_B, HALF)
LEN = W + 0.3
for sy in (-1, 1):
    # 底板
    cy, cz = sy * HALF / 2, (ROOF_T + ROOF_B) / 2 - 0.02
    parts.append(col(box(LEN, sl + 0.04, 0.05, (0, cy, cz), rot=(-sy * slope, 0, 0), bevel=0.012), jit(roofc, 0.7)))
    rows, cols = 5, 8
    for r in range(rows):
        t = (r + 0.5) / rows; off = 0.5 * (r % 2)
        tw0 = LEN / cols
        cells = [(-LEN / 2 + (c + 0.5) * tw0, tw0) for c in range(cols)] if r % 2 == 0 else \
                [(-LEN / 2 + tw0 / 4, tw0 / 2)] + [(-LEN / 2 + (c + 1) * tw0, tw0) for c in range(cols - 1)] + [(LEN / 2 - tw0 / 4, tw0 / 2)]
        for x, tw in cells:
            d = sl * (1 - t) + 0.02   # 从屋脊往下的距离
            y = sy * (d * math.cos(slope)); z = ROOF_T - d * math.sin(slope) + 0.04
            o = box(tw * 1.02, sl / rows * 1.45, 0.035, (x, y, z), rot=(-sy * (slope + 0.08) + random.uniform(-0.03, 0.03), random.uniform(-0.03, 0.03), random.uniform(-0.04, 0.04)), bevel=0.012, seg=1)
            k = random.uniform(0.9, 1.08) * (0.94 + 0.08 * t)
            parts.append(col(o, (lambda kk: (lambda co, n: jit(roofc, kk * (0.97 + 0.05 * noise.noise(co * 30)))))(k)))
# 屋脊：圆木
parts.append(col(cyl(0.05, LEN + 0.06, (0, 0, ROOF_T + 0.05), rot=(0, math.pi / 2, 0), v=14, bevel=0.01), jit(hexc(0xc75d68), 1)))
# 山墙封檐板
for sx in (-1, 1):
    for sy in (-1, 1):
        parts.append(col(box(0.04, sl + 0.08, 0.07, (sx * (LEN / 2 + 0.01), sy * HALF / 2, (ROOF_T + ROOF_B) / 2 + 0.02), rot=(-sy * slope, 0, 0), bevel=0.01), wood(0xc8915f, 1)))
# 烟囱：砖砌（顶点色画砖缝）+ 帽
brick = hexc(0xc8765a)
CX, CY = 0.28, 0.12
def brick_fn(co, n_):
    zz = (co.z - 1.0) / 0.06; row = math.floor(zz); u = (co.x if abs(n_.x) < 0.5 else co.y) / 0.075 + 0.5 * (row % 2)
    mortar = min(abs(zz - round(zz)), abs(u - round(u))) < 0.09
    if mortar: return jit(hexc(0xe8d8c4), 0.9)
    return jit(brick, 0.86 + 0.18 * (noise.noise(Vector((row * 3.1, math.floor(u) * 1.7, 0))) * 0.5 + 0.5))
o = box(0.16, 0.16, 0.5, (CX, CY, 1.27), bevel=0.006, sub=3); parts.append(col(o, brick_fn))
parts.append(col(box(0.21, 0.21, 0.05, (CX, CY, 1.53), bevel=0.012), jit(hexc(0xa95f48), 1)))
# 门：竖木板 + 拱顶 + 门把手 + 小雨棚
DY = -D / 2 - 0.012
for i in range(4):
    x = -0.18 - 0.1 + i * 0.067
    parts.append(col(box(0.064, 0.035, 0.42, (x, DY, 0.12 + 0.21), bevel=0.006), wood(0xb27b4d, 2, seed=i)))
bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.135, depth=0.035, location=(-0.18, DY, 0.12 + 0.42), rotation=(math.pi / 2, 0, 0)); a = active()
bm = bmesh.new(); bm.from_mesh(a.data); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(0, 1, 0), clear_inner=True)  # 只留上半圆（局部 y 为竖直）
bm.to_mesh(a.data); bm.free()
parts.append(col(finish(a, 0.006), wood(0xb27b4d, 2)))
for x, z in ((-0.18 - 0.14, 0.12 + 0.2), (-0.18 + 0.14, 0.12 + 0.2)):
    pass
parts.append(col(box(0.04, 0.03, 0.47, (-0.18 - 0.155, DY - 0.005, 0.12 + 0.23), bevel=0.008), wood(timber, 2)))
parts.append(col(box(0.04, 0.03, 0.47, (-0.18 + 0.155, DY - 0.005, 0.12 + 0.23), bevel=0.008), wood(timber, 2)))
parts.append(col(ball(0.022, (-0.09, DY - 0.03, 0.32)), hexc(0xffd36b)))
# 雨棚：一排小波浪布
for i in range(5):
    x = -0.18 - 0.17 + i * 0.085
    o = box(0.09, 0.2, 0.025, (x, -D / 2 - 0.09, 0.12 + 0.6), rot=(0.35, 0, 0), bevel=0.01)
    parts.append(col(o, jit(hexc(0xee7d84) if i % 2 == 0 else hexc(0xfff2e6), 1)))
# 心形门牌
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.026, location=(-0.198, DY - 0.03, 0.475)); h1 = active()
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.026, location=(-0.162, DY - 0.03, 0.475)); h2 = active()
bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=0.04, depth=0.05, location=(-0.18, DY - 0.03, 0.448), rotation=(math.pi, 0, 0)); h3 = active()
for h in (h1, h2, h3): h.scale.y = 0.4
heart = join([h1, h2, h3], "heart"); smooth(heart, 60); parts.append(col(heart, hexc(0xff6b8b)))
# 窗框（玻璃在游戏里另做，晚上会亮）+ 窗台花箱 + 小花
def window(x, y, z, ry):
    ps = []
    for dx, dz, sx, sz in ((0, 0.11, 0.25, 0.035), (0, -0.11, 0.25, 0.035), (-0.11, 0, 0.035, 0.25), (0.11, 0, 0.035, 0.25), (0, 0, 0.018, 0.19), (0, 0, 0.19, 0.018)):
        ps.append(col(box(sx, 0.04, sz, (dx, 0, dz), bevel=0.006), hexc(0xfffaf2)))
    ps.append(col(box(0.3, 0.07, 0.025, (0, -0.02, -0.135), bevel=0.008), hexc(0xf2e4d0)))
    ps.append(col(box(0.27, 0.075, 0.065, (0, -0.045, -0.17), bevel=0.01), wood(0xb07e52, 0)))
    for i, c in enumerate((0xff8fab, 0xffd166, 0xc3a6ff, 0xff8fab, 0xffffff)):
        fx = -0.1 + i * 0.05
        ps.append(col(ball(0.022, (fx, -0.05, -0.12 + 0.012 * (i % 2)), 1), hexc(0x6fae55)))
        for k in range(4):
            a = k * 2 * math.pi / 4 + 0.4
            ps.append(col(ball(0.011, (fx + math.cos(a) * 0.014, -0.075, -0.105 + 0.012 * (i % 2) + math.sin(a) * 0.014), 1), hexc(c)))
        ps.append(col(ball(0.008, (fx, -0.085, -0.105 + 0.012 * (i % 2)), 1), hexc(0xffe08a)))
    g = join(ps, "win")
    g.rotation_euler.z = ry; g.location = (x, y, z)
    bpy.ops.object.select_all(action='DESELECT'); g.select_set(True); bpy.context.view_layer.objects.active = g
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return g
parts.append(window(0.22, -D / 2 - 0.012, 0.12 + 0.36, 0))
parts.append(window(W / 2 + 0.012, 0.05 * -1, 0.12 + 0.36, math.pi / 2))
parts.append(window(-W / 2 - 0.012, 0.05 * -1, 0.12 + 0.36, -math.pi / 2))
# 门口地垫 + 灯笼杆
parts.append(col(box(0.32, 0.17, 0.016, (-0.18, -D / 2 - 0.16, 0.03), bevel=0.006, xcuts=12), lambda co, n: jit(hexc(0xe6a96b), 0.85 + 0.15 * (math.sin(co.x * 160) > 0))))
parts.append(col(cyl(0.016, 0.64, (-0.47, -D / 2 - 0.2, 0.32), v=8), wood(0x7a5a3e, 2)))
parts.append(col(box(0.11, 0.016, 0.016, (-0.47, -D / 2 - 0.2, 0.585), bevel=0.004), wood(0x7a5a3e, 0)))
house = ground_bake(parts, 0.45)
export("cabin", [house])
import subprocess; subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/cabin.glb"])

# =====================================================================  码头
reset(); random.seed(9)
LEN = (6.2 - 2.45) * 1.25 + 0.5   # 跟 world3d 的 len 一样
SEA = -0.85; parts = []
# 木板还是游戏里画木纹贴图的那套（贴图比顶点色细），这里只做木板下面的结构
# 下面两根纵梁
for sx in (-1, 1):
    parts.append(col(box(0.07, LEN, 0.08, (sx * 0.26, -LEN / 2, -0.095), bevel=0.012), wood(0x8a6040, 1)))
# 桩：粗木桩，水线以下长青苔，顶上绕一圈绳
postY = []
z = 0.5
while z < LEN - 0.6: postY.append(z); z += 1.1
postY.append(LEN - 0.1)
for sx in (-1, 1):
    for py in postY:
        o = cyl(0.058, 1.7, (sx * 0.31, -py, -0.75), v=12, bevel=0.01)
        def postf(co, n_):
            k = 0.88 + 0.12 * noise.noise(Vector((co.x * 20, co.y * 20, co.z * 2)))
            c = jit(hexc(0x9a6f4a), k)
            if co.z < SEA + 0.12: c = tuple(a * 0.55 + b * 0.45 for a, b in zip(c, (0.32, 0.45, 0.3)))  # 水边青苔
            if co.z > 0.08: c = jit(c, 1.08)
            return c
        parts.append(col(o, postf))
        parts.append(col(cyl(0.064, 0.012, (sx * 0.31, -py, 0.06), v=12), jit(hexc(0x7a5a3e), 1)))
        for k in range(3):  # 绳圈
            bpy.ops.mesh.primitive_torus_add(major_radius=0.064, minor_radius=0.011, major_segments=12, minor_segments=4, location=(sx * 0.31, -py, -0.2 - k * 0.024)); t = active(); smooth(t, 80)
            parts.append(col(t, jit(hexc(0xe2c99a), 0.95 + 0.05 * k)))
# 斜撑
for sx in (-1, 1):
    for a, b in zip(postY, postY[1:]):
        L = b - a
        o = box(0.035, math.hypot(L, 0.45), 0.05, (sx * 0.31, -(a + b) / 2, -0.38), rot=(math.atan2(0.45, L), 0, 0), bevel=0.008)
        parts.append(col(o, wood(0x8a6040, 1)))
# 码头尽头：一卷绳子 + 小木桶
for k in range(4):
    bpy.ops.mesh.primitive_torus_add(major_radius=0.07 - k * 0.012, minor_radius=0.013, major_segments=18, minor_segments=6, location=(-0.2, -(LEN - 0.35), 0.03 + k * 0.01)); t = active(); smooth(t, 80)
    parts.append(col(t, hexc(0xe2c99a)))
o = cyl(0.07, 0.16, (-0.2, -(LEN - 0.75), 0.1), v=16, bevel=0.01, r2=0.08)
parts.append(col(o, lambda co, n_: jit(hexc(0xb27b4d), 0.9 + 0.12 * (math.sin(math.atan2(co.y + LEN - 0.75, co.x + 0.2) * 9) > 0))))
for zz in (0.05, 0.15):
    bpy.ops.mesh.primitive_torus_add(major_radius=0.076 + (zz - 0.05) * 0.07, minor_radius=0.008, major_segments=18, minor_segments=4, location=(-0.2, -(LEN - 0.75), zz)); t = active(); smooth(t, 80)
    parts.append(col(t, hexc(0x5d5a58)))
# 灯笼杆（灯泡、光晕在游戏里另做，晚上会亮）
parts.append(col(cyl(0.028, 0.56, (0.3, -(LEN - 0.1), 0.27), v=10), wood(0x7a5a3e, 2)))
parts.append(col(cyl(0.045, 0.03, (0.3, -(LEN - 0.1), 0.52), v=10), hexc(0x5d4a3a)))
parts.append(col(cyl(0.06, 0.03, (0.3, -(LEN - 0.1), 0.665), v=10, r2=0.015), hexc(0x5d4a3a)))
dock = ground_bake(parts, 0.55, gz=SEA, size=8)
export("dock", [dock])
subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/dock.glb"])
