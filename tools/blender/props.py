# Blender 脚本：近景道具（出货箱、心愿告示板、工坊招牌和四台机器、树桩、蘑菇丛、木梯零件、踏脚石）。
# 顶点色 × 烘焙 AO；原点在地面中心，Blender z 朝上、正面朝 -y（游戏里的 +z）。会动的小零件（箱盖、便签、火苗、烟）仍由代码做
exec(open(__file__.rsplit("/", 1)[0] + "/parts.py").read())
import subprocess
def out(name, parts, k=0.5):
    o = ground_bake(parts, k); o.name = name
    export(name, [o]); subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/{name}.glb"])
def plank(sx, sy, sz, loc, base, axis=0, seed=0, bevel=0.006, rot=(0, 0, 0)):
    o = box(sx, sy, sz, loc, rot=rot, bevel=bevel, seg=1, xcuts=4 if axis == 0 and sx > 0.2 else 0)
    return col(o, wood(base, axis, 2.0, seed))
def metal(o, c=0x5d6066): return col(o, lambda co, n: jit(hexc(c), 0.9 + 0.25 * max(0, n.z) + 0.05 * noise.noise(co * 30)))

# ------------------------------------------------ 出货箱（0.52 × 0.3 × 0.36）
reset(); random.seed(1); P = []
W, H, D = 0.52, 0.3, 0.36
for i in range(4):   # 前后左右四面都是横木板，板间留细缝
    z = 0.02 + i * 0.07 + 0.035
    for y in (-D / 2 + 0.012, D / 2 - 0.012):
        P.append(plank(W - 0.03, 0.022, 0.064, (0, y, z), random.choice([0xc98f5a, 0xc48a55, 0xcf965f]), 0, i + y * 10))
    for x in (-W / 2 + 0.012, W / 2 - 0.012):
        P.append(plank(0.022, D - 0.03, 0.064, (x, 0, z), 0xc48a55, 1, i + x * 10))
for x in (-1, 1):    # 四根角柱
    for y in (-1, 1):
        P.append(plank(0.045, 0.045, H, (x * (W / 2 - 0.01), y * (D / 2 - 0.01), H / 2), 0x8a5a33, 2, x + y * 3))
P.append(plank(W - 0.02, D - 0.02, 0.02, (0, 0, 0.012), 0x8a5a33, 0))           # 底板
for x in (-1, 1):    # 铁角片 + 铆钉
    for y in (-1, 1):
        for z in (0.04, H - 0.04):
            P.append(metal(box(0.05, 0.05, 0.05, (x * (W / 2 - 0.006), y * (D / 2 - 0.006), z), bevel=0.008, seg=1)))
# 正面金币牌（圆形浮雕）
P.append(col(cyl(0.06, 0.016, (0, -D / 2 - 0.012, 0.16), rot=(math.pi / 2, 0, 0), v=20, bevel=0.005), lambda co, n: jit(hexc(0xffcf4d), 0.9 + 0.2 * max(0, -n.y))))
P.append(col(cyl(0.035, 0.008, (0, -D / 2 - 0.022, 0.16), rot=(math.pi / 2, 0, 0), v=16, bevel=0.003), hexc(0xf2b632)))
out("bin_body", P)
# 箱盖：铰链在原点，往 -y（游戏 +z）伸 0.4，厚 0.04（底在 z=0）
reset(); random.seed(2); P = []
for i in range(5):
    P.append(plank(0.56, 0.078, 0.026, (0, -0.04 - i * 0.08, 0.013), random.choice([0xb07a45, 0xb8834f, 0xa9733f]), 0, i))
for x in (-0.2, 0.2): P.append(plank(0.05, 0.38, 0.022, (x, -0.2, 0.034), 0x8a5a33, 1, x))
P.append(metal(cyl(0.014, 0.12, (0, -0.395, 0.045), rot=(0, math.pi / 2, 0), v=8)))              # 前面的拉手
out("bin_lid", P, 0.35)

# ------------------------------------------------ 心愿告示板：两根柱子、木框板、小瓦片顶（板正面在 y=-0.025，便签贴在前面）
reset(); random.seed(3); P = []
for x in (-0.3, 0.3):
    P.append(col(cyl(0.038, 0.74, (x, 0, 0.37), v=10, bevel=0.006, r2=0.034), wood(0x8a5a33, 2, 1.5, x)))
for i in range(5):
    P.append(plank(0.66, 0.03, 0.078, (0, 0.002, 0.33 + i * 0.08 + 0.04), random.choice([0xd9a86c, 0xdcae73, 0xd3a065]), 0, i))
for z in (0.3, 0.71): P.append(plank(0.74, 0.05, 0.035, (0, 0, z), 0x9a6a3f, 0, z))
for x in (-0.355, 0.355): P.append(plank(0.035, 0.05, 0.44, (x, 0, 0.505), 0x9a6a3f, 2, x))
for r in range(2):   # 屋顶：两排瓦，往前探、前低后高
    o = box(0.86, 0.12, 0.03, (0, -0.06 + r * 0.085, 0.735 + r * 0.03), rot=(0.34, 0, 0), bevel=0.01, seg=2, xcuts=8)
    P.append(col(o, lambda co, n: jit(hexc(0xd9573f), (0.86 if math.sin(co.x * 52) > 0.82 else 1.0) * (0.92 + 0.12 * max(0, n.z) + 0.04 * noise.noise(co * 30)))))
P.append(plank(0.84, 0.035, 0.035, (0, 0.045, 0.775), 0x8a5a33, 0))
out("wishboard", P)

# ------------------------------------------------ 工坊招牌（柱高 0.5，牌子 0.4 × 0.2，中心 z=0.46）
reset(); random.seed(4); P = []
P.append(col(cyl(0.032, 0.52, (0, 0, 0.26), v=10, bevel=0.006), wood(0x8a5a33, 2, 1.5)))
P.append(plank(0.42, 0.04, 0.2, (0, -0.02, 0.46), 0xe8c28e, 0, 1, bevel=0.01))
for z in (0.36, 0.56): P.append(plank(0.44, 0.045, 0.022, (0, -0.02, z), 0x9a6a3f, 0, z))
for x in (-0.15, 0.15): P.append(metal(cyl(0.012, 0.01, (x, -0.045, 0.53), rot=(math.pi / 2, 0, 0), v=8)))
out("ws_sign", P)

# ------------------------------------------------ 腌菜罐：釉面陶罐、布带、木盖
reset(); random.seed(5); P = []
bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=0.17, location=(0, 0, 0.17)); o = active(); o.scale.z = 1.05
bpy.ops.object.transform_apply(scale=True)
for v in o.data.vertices:
    if v.co.z < 0.03: v.co.z = 0.03 + (v.co.z - 0.03) * 0.25
smooth(o, 80)
P.append(col(o, lambda co, n: jit(hexc(0x8fc7b8), 0.86 + 0.22 * max(0, n.z) + 0.05 * noise.noise(co * 25) - 0.12 * max(0, 0.12 - co.z) * 6)))
P.append(col(cyl(0.095, 0.07, (0, 0, 0.35), v=16, r2=0.105, bevel=0.01), jit(hexc(0x7ab3a4), 1.0)))
P.append(col(cyl(0.12, 0.03, (0, 0, 0.395), v=18, bevel=0.01), wood(0xa9733f, 0, 3)))
P.append(col(ball(0.03, (0, 0, 0.42)), wood(0x8a5a33, 0, 3)))
bpy.ops.mesh.primitive_torus_add(major_radius=0.172, minor_radius=0.013, major_segments=28, minor_segments=6, location=(0, 0, 0.2)); o = active(); smooth(o, 80)
P.append(col(o, lambda co, n: jit(hexc(0xf4e2b8), 0.92 + 0.08 * noise.noise(co * 60))))
bpy.ops.mesh.primitive_torus_add(major_radius=0.1, minor_radius=0.008, major_segments=20, minor_segments=5, location=(0, 0, 0.33)); o = active(); smooth(o, 80)
P.append(col(o, hexc(0xc79a5a)))
out("m_jar", P)

# ------------------------------------------------ 熏鱼箱：木板小屋、瓦顶、铁皮烟囱、小铁门
reset(); random.seed(6); P = []
for i in range(4):
    z = 0.02 + i * 0.07 + 0.035
    for y in (-0.13, 0.13): P.append(plank(0.3, 0.02, 0.066, (0, y, z), random.choice([0x9c6a3f, 0xa47045, 0x94643a]), 0, i + y))
    for x in (-0.15, 0.15): P.append(plank(0.02, 0.26, 0.066, (x, 0, z), 0x94643a, 1, i + x))
for x in (-1, 1):
    for y in (-1, 1): P.append(plank(0.035, 0.035, 0.3, (x * 0.15, y * 0.13, 0.15), 0x6b4a2e, 2, x + y))
for sg in (-1, 1):    # 两坡屋顶（整块板，瓦缝画在顶点色里）
    o = box(0.38, 0.2, 0.03, (0, sg * 0.075, 0.355), rot=(sg * 0.5, 0, 0), bevel=0.01, seg=2, xcuts=6)
    P.append(col(o, lambda co, n: jit(hexc(0x7a5233), (0.82 if math.sin(co.x * 60) > 0.85 else 1.0) * (0.9 + 0.12 * max(0, n.z) + 0.05 * noise.noise(co * 30)))))
P.append(plank(0.37, 0.03, 0.03, (0, 0, 0.395), 0x5a3d26, 0))
P.append(metal(cyl(0.03, 0.18, (0.08, 0.05, 0.42), v=10), 0x55595e))
P.append(metal(cyl(0.04, 0.02, (0.08, 0.05, 0.51), v=10), 0x45494e))
P.append(metal(box(0.17, 0.012, 0.15, (0, -0.142, 0.13), bevel=0.004, seg=1), 0x3d3a36))
P.append(metal(cyl(0.012, 0.015, (0.06, -0.15, 0.13), rot=(math.pi / 2, 0, 0), v=8), 0xc9a24a))
out("m_smoker", P)

# ------------------------------------------------ 果酱锅：三脚铁架、铜锅、果酱面、木勺
reset(); random.seed(7); P = []
for a in (0, 2.1, 4.2):
    x, y = math.cos(a) * 0.14, math.sin(a) * 0.14
    P.append(metal(cyl(0.013, 0.24, (x * 0.85, y * 0.85, 0.11), rot=(-math.sin(a) * 0.25, math.cos(a) * 0.25, 0), v=6), 0x4f5b66))
for z in (0.05,): 
    bpy.ops.mesh.primitive_torus_add(major_radius=0.12, minor_radius=0.008, major_segments=16, minor_segments=4, location=(0, 0, z)); P.append(metal(active(), 0x4f5b66))
P.append(col(cyl(0.17, 0.18, (0, 0, 0.27), v=22, r2=0.13, bevel=0.012), lambda co, n: jit(hexc(0xd98a4f), 0.85 + 0.3 * max(0, -n.y) * 0 + 0.2 * max(0, n.z) + 0.1 * noise.noise(co * 18))))
bpy.ops.mesh.primitive_torus_add(major_radius=0.17, minor_radius=0.014, major_segments=24, minor_segments=6, location=(0, 0, 0.36)); o = active(); smooth(o, 80); P.append(col(o, hexc(0xc77a42)))
P.append(col(cyl(0.155, 0.02, (0, 0, 0.345), v=22), lambda co, n: jit(hexc(0xd93a5a), 0.9 + 0.15 * noise.noise(co * 30))))
o = cyl(0.012, 0.3, (0.06, 0, 0.42), rot=(0, 0.4, 0), v=6); P.append(col(o, wood(0xe8c28e, 2, 3)))
for s in (-1, 1): P.append(metal(box(0.04, 0.02, 0.02, (s * 0.18, 0, 0.33), bevel=0.006, seg=1), 0x6b6f75))
# 锅底的柴火
for a in (0.3, 1.9, 3.5): P.append(col(cyl(0.018, 0.16, (math.cos(a) * 0.03, math.sin(a) * 0.03, 0.02), rot=(math.pi / 2, 0, a), v=6), wood(0x6b4a2e, 1, 3, a)))
out("m_jam", P)

# ------------------------------------------------ 蜂箱：木架、两层蜂箱（蜂巢纹）、红瓦顶、入口
reset(); random.seed(8); P = []
P.append(plank(0.32, 0.32, 0.05, (0, 0, 0.035), 0x8a5a33, 0))
for x in (-1, 1):
    for y in (-1, 1): P.append(plank(0.04, 0.04, 0.03, (x * 0.13, y * 0.13, 0.01), 0x6b4a2e, 2))
for i, (z, c) in enumerate([(0.13, 0xffe08a), (0.25, 0xfff2c2)]):
    w = 0.28 - i * 0.02
    P.append(col(box(w, w, 0.115, (0, 0, z), bevel=0.012, seg=2, xcuts=3), lambda co, n, c=c: jit(hexc(c), 0.9 + 0.06 * noise.noise(Vector((co.x * 4, co.y * 4, co.z * 60))) + 0.08 * max(0, n.z))))
    P.append(plank(w + 0.012, w + 0.012, 0.016, (0, 0, z + 0.062), 0xc9a24a, 0))
P.append(col(box(0.34, 0.34, 0.035, (0, 0, 0.335), bevel=0.01, seg=2), lambda co, n: jit(hexc(0xd9573f), 0.9 + 0.1 * max(0, n.z) + 0.05 * noise.noise(co * 25))))
P.append(col(box(0.24, 0.24, 0.03, (0, 0, 0.365), bevel=0.012, seg=2), jit(hexc(0xc94a35), 1)))
P.append(col(box(0.09, 0.02, 0.022, (0, -0.141, 0.1), bevel=0.004, seg=1), hexc(0x3d2a1a)))
P.append(plank(0.12, 0.03, 0.01, (0, -0.15, 0.085), 0xc9a24a, 0))
out("m_hive", P)

# ------------------------------------------------ 树桩：外扩的根、树皮沟、年轮顶面、一点青苔（半径 ~0.2，高 0.2）
reset(); random.seed(9)
bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=0.17, depth=0.22, location=(0, 0, 0.11)); o = active()
bm = bmesh.new(); bm.from_mesh(o.data)
bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if abs((e.verts[0].co - e.verts[1].co).normalized().z) > 0.9], cuts=4, use_grid_fill=True)
bmesh.ops.inset_region(bm, faces=[f for f in bm.faces if f.normal.z > 0.9], thickness=0.025, depth=-0.01)
bm.to_mesh(o.data); bm.free()
for v in o.data.vertices:
    p = v.co; a = math.atan2(p.y, p.x); r = math.hypot(p.x, p.y); zz = p.z + 0.11   # 网格坐标以圆柱中心为原点
    if r > 0.05:
        flare = 1 + 0.35 * (max(0, 0.1 - zz) / 0.1) ** 1.6 * (0.5 + 0.5 * (0.5 + 0.5 * math.sin(a * 5 + 1)))
        k = flare * (1 + 0.05 * noise.noise(Vector((math.cos(a) * 2, math.sin(a) * 2, zz * 3))))
        p.x *= k; p.y *= k
    if zz > 0.2: p.z += 0.006 * noise.noise(p * 12)
smooth(o, 50)
def stump_fn(co, n):
    r = math.hypot(co.x, co.y)
    if n.z > 0.7 and co.z > 0.19:
        ring = 0.5 + 0.5 * math.sin(r * 160 + noise.noise(co * 20) * 1.5)
        return jit(hexc(0xe7c08f), 0.9 + 0.1 * ring - 0.25 * max(0, 0.03 - r) * 10)
    c = jit(hexc(0xa87248), 0.86 + 0.1 * noise.noise(Vector((co.x * 30, co.y * 30, co.z * 4))) + 0.1 * math.sin(math.atan2(co.y, co.x) * 22 + noise.noise(co * 8) * 2))
    if n.z > -0.2 and noise.noise(co * 7 + Vector((3, 0, 0))) > 0.42 and co.z < 0.1: c = tuple(a * 0.3 + b * 0.7 for a, b in zip(c, hexc(0x7da54e)))
    return c
P = [col(o, stump_fn)]
out("stump", P, 0.6)

# ------------------------------------------------ 蘑菇丛：大小三朵，奶白柄、红 / 橙伞、白点（两种颜色各一个模型）
for name, cap in (("mush_red", 0xf0605a), ("mush_orange", 0xffa05a)):
    reset(); random.seed(10); P = []
    for (x, y, s) in ((0, 0, 1.0), (0.07, 0.04, 0.65), (-0.05, 0.06, 0.5)):
        st = cyl(0.022 * s, 0.075 * s, (x, y, 0.0375 * s), v=10, r2=0.017 * s, bevel=0.004)
        P.append(col(st, lambda co, n: jit(hexc(0xfff1dc), 0.92 + 0.6 * co.z)))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.07 * s, location=(x, y, 0.066 * s)); o = active()
        for v in o.data.vertices:
            if v.co.z < 0: v.co.z *= 0.2   # 网格坐标以球心为原点：下半球压扁成伞底
            else: v.co.z *= 0.95
        smooth(o, 80)
        def cap_fn(co, n, x=x, y=y, s=s, cap=cap):
            if n.z < -0.3: return jit(hexc(0xf6e6cf), 0.85)
            d, _ = noise.voronoi((co - Vector((x, y, 0))) * (60 / s), distance_metric='DISTANCE')
            if d[0] < 0.32 and n.z > 0.1: return (0.98, 0.96, 0.93)
            return jit(hexc(cap), 0.88 + 0.18 * max(0, n.z))
        P.append(col(o, cap_fn))
    out(name, P, 0.45)

# ------------------------------------------------ 木梯零件：立柱（长 1，沿 z，游戏里按梯子长度拉伸）、横档（长 0.3，沿 x，两头绑绳）
reset(); random.seed(11)
o = box(0.05, 0.05, 1.0, (0, 0, 0.5), bevel=0.01, seg=2)
bm = bmesh.new(); bm.from_mesh(o.data)
bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if abs((e.verts[0].co - e.verts[1].co).normalized().z) > 0.9], cuts=8, use_grid_fill=True); bm.to_mesh(o.data); bm.free()
for v in o.data.vertices: v.co.x += noise.noise(Vector((0, 0, v.co.z * 2))) * 0.006; v.co.y += noise.noise(Vector((5, 0, v.co.z * 2))) * 0.006
smooth(o, 40)
out("ladder_rail", [col(o, wood(0xb07e52, 2, 0.6))], 0.3)
reset(); random.seed(12); P = []
o = cyl(0.02, 0.3, (0, 0, 0.1), rot=(0, math.pi / 2, 0), v=8); P.append(col(o, wood(0xd29a66, 0, 3)))
for x in (-0.14, 0.14):
    bpy.ops.mesh.primitive_torus_add(major_radius=0.026, minor_radius=0.008, major_segments=10, minor_segments=4, location=(x, 0, 0.1), rotation=(0, math.pi / 2, 0)); o = active(); smooth(o, 80)
    P.append(col(o, hexc(0xd8c49a)))
o = ground_bake(P, 0.3); o.name = "ladder_rung"
for v in o.data.vertices: v.co.z -= 0.1
export("ladder_rung", [o]); subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/ladder_rung.glb"])

# ------------------------------------------------ 踏脚石：扁平、边缘圆润、顶面微凹，浅灰白顶点色（游戏里乘石头颜色），半径 1
reset(); random.seed(13)
bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=1, depth=0.5, location=(0, 0, 0.25)); o = active()
m = o.modifiers.new("b", 'BEVEL'); m.width = 0.2; m.segments = 3; apply(o, m)
for v in o.data.vertices:
    p = v.co; a = math.atan2(p.y, p.x); k = 1 + 0.1 * math.sin(a * 3 + 1) + 0.06 * noise.noise(p * 2)
    p.x *= k; p.y *= k * 0.85
    if p.z > 0.4: p.z -= 0.05 * max(0, 1 - math.hypot(p.x, p.y)) - 0.03 * noise.noise(p * 3)
smooth(o, 60)
out("step_stone", [col(o, lambda co, n: jit((1, 1, 1), 0.88 + 0.08 * noise.noise(co * 6) + 0.06 * max(0, n.z)))], 0.4)
