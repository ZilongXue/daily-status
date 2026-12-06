# Blender 脚本：三座外岛（樱花 / 雪 / 火山）的模型。
# 1) 石头"形状"：rk_a/b/c（圆润）、lv_a/b/c（火山石，一面一面的）—— 顶点色只存烘焙的 AO（灰度），
#    游戏里照旧用代码的颜色（积雪顶、苔、各岛石色），再乘上 AO：岛上所有 softRock / lavaRock 一次换掉。
#    半径 ~1、中心在原点（和代码 softRock / lavaRock 同一个约定）。
# 2) 整件带色：sk_pine（盆景松）、sk_andon（行灯木架，纸罩代码画、夜里发光）、sk_toro（石灯笼，火袋代码画）、
#    sk_azalea（修剪的杜鹃球）、sn_bush（积雪红果灌木）、vo_torch（提基火把：竹竿 + 编织杯，杯口的油代码画）。
exec(open(__file__.rsplit("/", 1)[0] + "/parts.py").read())
import random, subprocess
Q = lambda n: subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/{n}.glb"])

def chip(o, seed, n=5, depth=(0.12, 0.3), soft=True):
    # 削几刀：随机方向的平面，凸出去的部分压回平面上（像被劈开的石面）
    random.seed(seed)
    for _ in range(n):
        d = Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-0.3, 1))).normalized()
        cut = 1 - random.uniform(*depth)
        for v in o.data.vertices:
            k = v.co.dot(d)
            if k > cut: v.co -= d * (k - cut) * (0.9 if soft else 1.0)

# ---------------------------------------------------------------- 1) 石头形状（AO 灰度）
def shape_rock(name, seed, sub=3, flat=False, n=6):
    reset(); random.seed(seed)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=1); o = active()
    for v in o.data.vertices:
        p = v.co; p *= 1 + 0.14 * noise.noise(p * 1.4 + Vector((seed, 0, 0))) + 0.05 * noise.noise(p * 3.3)
    chip(o, seed, n, (0.08, 0.26) if not flat else (0.1, 0.32), not flat)
    for v in o.data.vertices:
        if v.co.z < -0.55: v.co.z = -0.55 + (v.co.z + 0.55) * 0.2      # 底下平一点（贴地不悬空）
    if not flat:
        m = o.modifiers.new("s", 'SMOOTH'); m.factor = 0.35; m.iterations = 2; apply(o, m)
        smooth(o, 38)
    else:
        bpy.ops.object.shade_flat()
    def g(co, n):
        k = 0.94 + 0.06 * noise.noise(co * 5 + Vector((seed, 0, 0)))
        if not flat: k -= 0.06 * max(0, -n.z)                           # 背光的下面稍暗
        return (k, k, k)
    paint(o, g)
    # 烘 AO 的时候垫一块地（压在石头底下 0.3），底部贴地处就有一圈暗
    o = ground_bake([o], 0.75, gz=-0.62, size=6)

    export(name, [o]); Q(name)

shape_rock("rk_a", 3); shape_rock("rk_b", 8); shape_rock("rk_c", 13)
shape_rock("lv_a", 21, sub=2, flat=True, n=7); shape_rock("lv_b", 27, sub=2, flat=True, n=6); shape_rock("lv_c", 33, sub=2, flat=True, n=8)

# ---------------------------------------------------------------- 2a) 盆景松（高 ~1.9，原点在地面）
reset(); random.seed(5)
tr = trunk([(0, 0, 0), (0.06, 0, 0.35), (0.0, 0.02, 0.7), (0.18, 0, 1.0), (0.32, 0, 1.3), (0.2, 0, 1.6)],
           [0.14, 0.11, 0.09, 0.075, 0.06, 0.045],
           [(2, (-0.38, 0.12, 1.08), 0.035), (3, (0.5, -0.1, 1.02), 0.035)])
def pbark(co, n):
    a = math.atan2(co.y, co.x)
    k = 0.8 + 0.14 * abs(math.sin(a * 5 + co.z * 9 + noise.noise(co * 6) * 2)) + 0.06 * noise.noise(co * 30)
    return (0.46 * k, 0.33 * k, 0.26 * k)
paint(tr, pbark)
pads = []
for (c, r) in [((0.18, 0.0, 1.62), 0.42), ((-0.42, 0.14, 1.2), 0.33), ((0.52, -0.1, 1.08), 0.31), ((0.12, 0.02, 1.9), 0.27)]:
    blobs = [(c, r)]
    for k in range(6):
        a = k * 1.05 + r * 9
        blobs.append(((c[0] + math.cos(a) * r * 0.62, c[1] + math.sin(a) * r * 0.62, c[2] + random.uniform(-0.03, 0.05)), r * random.uniform(0.42, 0.55)))
    # 扁扁的一团：先做球团再压扁
    p = blob_canopy(blobs, int(r * 100), voxel=0.035, dec=0.16, squash=1.0)
    for v in p.data.vertices: v.co.z = c[2] + (v.co.z - c[2]) * 0.55
    pads.append(p)
pad = join(pads, "pads")
def needles(co, n):
    up = max(0, n.z); sun = max(0, n.dot(SUN)); tf = tuft(co) + 0.5
    fleck = noise.noise(co * 34) * 0.5
    l = 0.33 + 0.12 * up + 0.08 * sun + 0.07 * (tf - 0.5) + 0.03 * fleck - 0.08 * max(0, -n.z)
    return colorsys.hls_to_rgb(0.31 - 0.03 * sun, max(0.1, l), 0.38 + 0.08 * up)
paint(pad, needles)
bake_ao([tr, pad], 0.55)
export("sk_pine", [tr, pad]); Q("sk_pine")

# ---------------------------------------------------------------- 2b) 行灯木架（高 ~0.99；纸罩 0.17³ 在 y=0.76 由代码画）
reset()
WD = 0x5d4334
def wd(seed): return wood(WD, 2, 1.6, seed)
parts_ = [
    col(box(0.065, 0.065, 0.64, (0, 0, 0.32), bevel=0.01), wd(1)),
    col(box(0.24, 0.24, 0.032, (0, 0, 0.638), bevel=0.008), wood(WD, 0, 2, 2)),
    col(box(0.12, 0.12, 0.05, (0, 0, 0.6), bevel=0.01), wd(3)),                          # 托座
]
for sx, sy in [(-1, -1), (1, -1), (1, 1), (-1, 1)]: parts_.append(col(box(0.028, 0.028, 0.25, (sx * 0.092, sy * 0.092, 0.765), bevel=0.006), wd(4)))
for z in (0.66, 0.87):   # 纸罩上下两圈细框
    for a in range(4):
        r = (0, 0, a * math.pi / 2); d = 0.092
        parts_.append(col(box(0.2, 0.02, 0.018, (math.cos(a * math.pi / 2 + math.pi / 2) * d, math.sin(a * math.pi / 2 + math.pi / 2) * d, z), rot=r, bevel=0.004), wd(5)))
# 屋顶：四坡，檐口微微上翘
bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.2, radius2=0.03, depth=0.11, location=(0, 0, 0.935), rotation=(0, 0, math.pi / 4)); roof = active()
for v in roof.data.vertices:
    if v.co.z < 0: v.co.z += 0.02
m = roof.modifiers.new("b", 'BEVEL'); m.width = 0.012; m.segments = 2; apply(roof, m); smooth(roof, 35)
parts_.append(col(roof, wood(0x4a352a, 0, 3, 6)))
parts_.append(col(ball(0.026, (0, 0, 0.99)), hexc(0x4a352a)))
parts_.append(col(cyl(0.05, 0.03, (0, 0, 0.015), v=8, bevel=0.006), hexc(0x9a948a)))    # 脚下一块小石座
o = join(parts_, "andon"); ground_bake([o], 0.5)
export("sk_andon", [active()]); Q("sk_andon")

# ---------------------------------------------------------------- 2c) 石灯笼（春日式，高 ~0.85；火袋里的发光芯由代码画）
reset()
ST, SD = 0xcfc8bd, 0xb6ada2
def stone(base):
    b = hexc(base)
    def f(co, n):
        k = 0.9 + 0.08 * noise.noise(co * 18) + 0.05 * noise.noise(co * 5) + 0.05 * max(0, n.z)
        c = jit(b, k)
        if n.z > 0.5 and noise.noise(co * 7 + Vector((3, 0, 0))) > 0.35: c = tuple(x * 0.7 + y * 0.3 for x, y in zip(c, (0.55, 0.65, 0.4)))   # 顶面一点青苔
        return c
    return f
P_ = []
P_.append(col(cyl(0.19, 0.07, (0, 0, 0.035), v=6, bevel=0.012, r2=0.17), stone(SD)))     # 基础
P_.append(col(cyl(0.15, 0.06, (0, 0, 0.1), v=6, bevel=0.01, r2=0.12), stone(ST)))
bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.06, depth=0.32, location=(0, 0, 0.29)); stem = active()
for v in stem.data.vertices:
    v.co.x *= 1 + 0.12 * math.cos((v.co.z - 0.29) * 9); v.co.y *= 1 + 0.12 * math.cos((v.co.z - 0.29) * 9)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.subdivide(number_cuts=3); bpy.ops.object.mode_set(mode='OBJECT')
for v in stem.data.vertices:
    t = v.co.z - 0.29; k = 1 + 0.18 * math.exp(-(t * 22) ** 2)   # 中节（竿的一圈凸起）
    v.co.x *= k; v.co.y *= k
smooth(stem, 50); P_.append(col(stem, stone(ST)))
P_.append(col(cyl(0.155, 0.07, (0, 0, 0.48), v=6, bevel=0.012, r2=0.1), stone(SD)))     # 中台（倒过来）
for v in P_[-1].data.vertices: pass
for i in range(6):   # 火袋的六根柱 + 上下框
    a = i / 6 * math.pi * 2 + math.pi / 6
    P_.append(col(box(0.035, 0.035, 0.15, (math.cos(a) * 0.1, math.sin(a) * 0.1, 0.585), rot=(0, 0, a), bevel=0.006), stone(ST)))
P_.append(col(cyl(0.125, 0.025, (0, 0, 0.5), v=6, bevel=0.006), stone(ST)))
P_.append(col(cyl(0.125, 0.025, (0, 0, 0.67), v=6, bevel=0.006), stone(ST)))
# 笠：六角，檐角翘起（蕨手）
bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=0.24, radius2=0.045, depth=0.11, location=(0, 0, 0.72)); kasa = active()
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.subdivide(number_cuts=2); bpy.ops.object.mode_set(mode='OBJECT')
for v in kasa.data.vertices:
    r = math.hypot(v.co.x, v.co.y); a = math.atan2(v.co.y, v.co.x)
    corner = abs(math.cos(3 * a)) ** 6
    if r > 0.18: v.co.z += 0.035 * corner * (r - 0.18) / 0.06
    v.co.z -= 0.015 * (1 - corner) * max(0, r - 0.1) / 0.14       # 每面微微凹（屋面曲线）
m = kasa.modifiers.new("b", 'BEVEL'); m.width = 0.01; m.segments = 2; apply(kasa, m); smooth(kasa, 40)
P_.append(col(kasa, stone(SD)))
P_.append(col(cyl(0.05, 0.035, (0, 0, 0.79), v=10, bevel=0.008), stone(ST)))     # 请花
bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.048, location=(0, 0, 0.84)); hj = active()
for v in hj.data.vertices:
    if v.co.z > 0: v.co.z *= 1.5
smooth(hj, 80); P_.append(col(hj, stone(ST)))                                     # 宝珠（尖一点）
o = join(P_, "toro"); ground_bake([o], 0.55)
export("sk_toro", [active()]); Q("sk_toro")

# ---------------------------------------------------------------- 2d) 圆团灌木：杜鹃球（粉花点点）、积雪灌木（红果）。半径 ~1，底在 0
def round_bush(name, seed, paint_fn, berries=None):
    reset(); random.seed(seed)
    blobs = [((0, 0, 0.62), 0.92)]
    for k in range(5):
        a = k * 1.26 + seed
        blobs.append(((math.cos(a) * 0.5, math.sin(a) * 0.5, 0.45 + random.uniform(-0.05, 0.12)), random.uniform(0.5, 0.62)))
    o = blob_canopy(blobs, seed, voxel=0.05, dec=0.22, squash=0.78)
    for v in o.data.vertices:
        if v.co.z < 0.04: v.co.z = 0.04 + (v.co.z - 0.04) * 0.1
    paint(o, paint_fn); objs = [o]
    if berries:
        random.seed(seed + 1); bs = []
        verts = [v for v in o.data.vertices if v.normal.z > -0.2 and v.normal.z < 0.55]
        for v in random.sample(verts, min(berries, len(verts))):
            b = ball(0.075, tuple(v.co + v.normal * 0.04), sub=1); col(b, (0.82, 0.14, 0.16)); bs.append(b)
        objs.append(join(bs, "berries"))
    bake_ao(objs, 0.55)
    export(name, objs); Q(name)

def azalea(co, n):
    up = max(0, n.z); sun = max(0, n.dot(SUN)); tf = tuft(co) + 0.5
    if noise.noise(co * 5.5 + Vector((2, 0, 0))) > 0.18 - 0.2 * up and n.z > -0.3:   # 一片片粉花（顶上多）
        l = 0.74 + 0.08 * sun + 0.05 * noise.noise(co * 30)
        return colorsys.hls_to_rgb(0.94, l, 0.75)
    l = 0.33 + 0.1 * up + 0.08 * sun + 0.07 * (tf - 0.5) - 0.07 * max(0, -n.z)
    return colorsys.hls_to_rgb(0.27, max(0.1, l), 0.42)
round_bush("sk_azalea", 4, azalea)

def snowbush(co, n):
    up = n.z; sun = max(0, n.dot(SUN)); tf = tuft(co) + 0.5
    l = 0.33 + 0.08 * max(0, up) + 0.07 * sun + 0.06 * (tf - 0.5) - 0.06 * max(0, -up)
    g = colorsys.hls_to_rgb(0.39, max(0.08, l), 0.3)
    # 积雪只盖在顶上，边缘柔和过渡（不要一块块碎白斑）
    t = max(0, min(1, (up - 0.5 + 0.12 * noise.noise(co * 3)) / 0.18)) * max(0, min(1, (co.z - 0.55) / 0.15))
    w = 0.92 + 0.05 * sun
    return tuple(a * (1 - t) + b * t for a, b in zip(g, (w * 0.96, w * 0.98, w)))
round_bush("sn_bush", 7, snowbush, berries=9)

# ---------------------------------------------------------------- 2e) 提基火把（h=1：竹竿 + 竹节 + 编织杯 + 绳箍 + 脚下三块火山石）
reset()
BB, BD = hexc(0xdccb82), hexc(0xb3a262)
def bamboo(co, n):
    k = 0.93 + 0.07 * noise.noise(Vector((co.x * 40, co.y * 40, co.z * 3))) + 0.05 * max(0, n.dot(SUN))
    return jit(BB, k)
T = [col(cyl(0.03, 1.0, (0, 0, 0.5), v=8, r2=0.026), bamboo)]
for z in (0.12, 0.34, 0.62, 0.86):
    bpy.ops.mesh.primitive_torus_add(major_radius=0.031, minor_radius=0.009, major_segments=8, minor_segments=3, location=(0, 0, z)); r_ = active(); smooth(r_, 80)
    T.append(col(r_, BD))
# 编织杯：口大底小，表面按"一上一下"的编织起伏
bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=0.05, radius2=0.088, depth=0.16, location=(0, 0, 1.06), end_fill_type='NOTHING'); cup = active()
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.subdivide(number_cuts=1); bpy.ops.object.mode_set(mode='OBJECT')
m = cup.modifiers.new("t", 'SOLIDIFY'); m.thickness = 0.01; apply(cup, m)
def weave(co, n):
    a = math.atan2(co.y, co.x); u = math.floor((a + math.pi) / (2 * math.pi) * 10); w = math.floor((co.z - 0.98) * 34)
    k = 1.0 if (u + w) % 2 else 0.78
    return jit(hexc(0xb08a4e), k * (0.94 + 0.06 * noise.noise(co * 40)))
for v in cup.data.vertices:
    a = math.atan2(v.co.y, v.co.x); u = math.floor((a + math.pi) / (2 * math.pi) * 10); w = math.floor((v.co.z - 0.98) * 34)
    d = 0.004 if (u + w) % 2 else -0.002
    r = math.hypot(v.co.x, v.co.y)
    if r > 1e-4: v.co.x += v.co.x / r * d; v.co.y += v.co.y / r * d
smooth(cup, 60); T.append(col(cup, weave))
bpy.ops.mesh.primitive_torus_add(major_radius=0.088, minor_radius=0.014, major_segments=12, minor_segments=4, location=(0, 0, 1.138)); rim = active(); smooth(rim, 80)
T.append(col(rim, hexc(0x5a4028)))
for z in (0.99, 1.02):   # 杯底下绑在竹竿上的绳子
    bpy.ops.mesh.primitive_torus_add(major_radius=0.04, minor_radius=0.01, major_segments=8, minor_segments=3, location=(0, 0, z)); t_ = active(); smooth(t_, 80); T.append(col(t_, hexc(0xd9c08a)))
def basalt(co, n):
    k = 0.85 + 0.12 * noise.noise(co * 30) + 0.08 * max(0, n.z)
    return jit(hexc(0x5a5268), k)
for i in range(3):
    a = i * 2.1 + 0.4
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.075, location=(math.cos(a) * 0.075, math.sin(a) * 0.075, 0.02)); rk = active()
    chip(rk, 40 + i, 3); rk.scale.z = 0.6; bpy.ops.object.transform_apply(scale=True); bpy.ops.object.shade_flat()
    T.append(col(rk, basalt))
o = join(T, "torch"); ground_bake([o], 0.5)
export("vo_torch", [active()]); Q("vo_torch")
