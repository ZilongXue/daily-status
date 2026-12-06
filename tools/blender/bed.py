# Blender 脚本：双人床（游戏里的床：长沿 x、床头在 -x，宽沿游戏 z = Blender -y，左右对称）。
# 圆角木床架 + 四只小圆脚、绗缝床垫、垂下床沿的粉色绗缝被子（白色小爱心）、翻折白边、两个蓬松枕头（蓝 / 粉）、
# 云朵床头（中间粉色爱心浮雕）、床尾板 + 两颗圆球。高度和代码版一致（人躺在 y≈0.5）。地毯、小灯串仍在代码
exec(open(__file__.rsplit("/", 1)[0] + "/parts.py").read())
import subprocess
BW = 1.72
reset(); random.seed(1); P = []
WOOD, WOOD2 = 0xe3ab74, 0xf2c592
def puff(o, k):   # 往球形鼓一点，软乎
    for v in o.data.vertices:
        c = v.co; n = c.normalized(); v.co = c.lerp(Vector((n.x * abs(c.x), n.y * abs(c.y), n.z * abs(c.z))), 0) ; v.co = c
    return o
# 床架
o = box(2.02, BW + 0.06, 0.26, (0, 0, 0.19), bevel=0.08, seg=4, xcuts=6)
P.append(col(o, lambda co, n: jit(hexc(WOOD), 0.9 + 0.06 * noise.noise(Vector((co.x * 3, co.y * 50, co.z * 50))) + 0.08 * max(0, n.z) - (0.08 if abs(co.z - 0.19) < 0.012 and abs(n.z) < 0.5 else 0))))
for x in (-0.92, 0.92):
    for y in (-0.8, 0.8):
        P.append(col(cyl(0.07, 0.08, (x, y, 0.04), v=14, bevel=0.025, r2=0.06), wood(0xc98f5a, 2, 2, x + y)))
# 床垫：上面压几道绗缝
o = box(1.86, BW - 0.08, 0.18, (0, 0, 0.39), bevel=0.07, seg=4, xcuts=10)
P.append(col(o, lambda co, n: jit(hexc(0xfff8ee), (0.9 if (math.sin(co.x * 21) > 0.93 or math.sin(co.y * 21) > 0.93) and n.z < 0.6 else 1.0) * (0.93 + 0.07 * max(0, n.z)))))
# 被子：网格盖在床垫上（x 从 -0.25 到 0.97），两侧和床尾垂下去，表面按绗缝格子鼓起
bpy.ops.mesh.primitive_grid_add(x_subdivisions=32, y_subdivisions=28, size=1, location=(0, 0, 0)); o = active()
X0, X1, Y = -0.25, 1.0, BW / 2 + 0.03
for v in o.data.vertices:
    u, w = v.co.x + 0.5, v.co.y + 0.5                                   # 0..1
    L = (X1 - X0) + 0.14                                                 # 顶面 + 床尾垂下
    s = u * L
    side = (w - 0.5) * 2 * (Y + 0.16)                                    # 顶面宽 + 两边垂下
    x = X0 + min(s, X1 - X0); y = max(-Y, min(Y, side)); z = 0.53
    d1, d2 = max(0, s - (X1 - X0)), max(0, abs(side) - Y)
    if d1: x = X1 + 0.012
    if d2: y = math.copysign(Y + 0.012, side)
    z -= math.hypot(d1, d2) * 1.02                                       # 床尾和两边一起往下垂，角上不打折
    q = (math.sin((x - X0) * 13) * math.sin(y * 13)) ** 2                # 绗缝格子鼓包
    if z > 0.5: z += 0.025 * q
    z += 0.006 * noise.noise(Vector((x * 4, y * 4, 0)))
    v.co = Vector((x, y, z))
m = o.modifiers.new("t", 'SOLIDIFY'); m.thickness = 0.03; m.offset = 1; apply(o, m)
smooth(o, 70)
def quilt(co, n):
    c = hexc(0xffb7c9); k = 0.92 + 0.08 * max(0, n.z)
    sx, sy = math.sin((co.x + 0.25) * 13), math.sin(co.y * 13)
    if abs(sx) < 0.08 or abs(sy) < 0.08: k *= 0.9                        # 缝线
    if co.x > X1 - 0.08 or abs(co.y) > Y - 0.06: k *= 1.06                 # 被子边一圈浅一点的包边
    return jit(c, k)
P.append(col(o, quilt))
# 被子上几颗白色小爱心（贴着绗缝鼓包的高度）
def heart_pts(sc):
    out = []
    for i in range(28):
        t = i / 28 * 2 * math.pi
        hx = 16 * math.sin(t) ** 3; hy = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        out.append((hx / 17 * sc, hy / 17 * sc))
    return out
for (hx, hy, hs, rz) in ((0.62, 0.42, 1, 0.3), (0.2, -0.5, 0.85, -0.4), (0.8, -0.36, 0.7, 0.8), (0.36, 0.0, 0.75, -0.1), (0.05, 0.45, 0.6, 0.5)):
    bm = bmesh.new()
    vs = []
    for (a, b) in heart_pts(0.065 * hs):
        ca, sa = math.cos(rz), math.sin(rz)
        x = hx - (a * sa + b * ca); y = hy + (a * ca - b * sa)          # 心尖朝床头
        q = (math.sin((x - X0) * 13) * math.sin(y * 13)) ** 2
        vs.append(bm.verts.new((x, y, 0.53 + 0.03 + 0.025 * q + 0.006)))
    bm.faces.new(vs); me = bpy.data.meshes.new("h"); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new("h", me); bpy.context.scene.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    m = o.modifiers.new("t", 'SOLIDIFY'); m.thickness = 0.006; apply(o, m)
    P.append(col(o, (1.0, 0.96, 0.97)))
# 翻折的白边
o = cyl(0.1, BW + 0.06, (X0 - 0.02, 0, 0.53), rot=(math.pi / 2, 0, 0), v=16, bevel=0.03); o.scale.z = 0.95
P.append(col(o, lambda co, n: jit(hexc(0xfff3f6), 0.93 + 0.07 * max(0, n.z))))
# 枕头：细分方块往外鼓，四角收、中间压个窝
for y, c in ((0.4, 0xd6e9ff), (-0.4, 0xffe0ea)):
    o = box(0.42, 0.66, 0.16, (0, 0, 0), bevel=0.06, seg=2, sub=1)
    for v in o.data.vertices:
        p = v.co; ex = 1 - (abs(p.x) / 0.21) ** 2; ey = 1 - (abs(p.y) / 0.33) ** 2
        p.z *= 0.6 + 0.6 * max(0, ex) * max(0, ey)
        if p.z > 0: p.z -= 0.025 * math.exp(-((p.x / 0.1) ** 2 + (p.y / 0.15) ** 2))
    o.location = (-0.64, y, 0.55); o.rotation_euler = (0, -0.12, 0)
    bpy.ops.object.transform_apply(location=True, rotation=True)
    smooth(o, 80)
    P.append(col(o, lambda co, n, c=c: jit(hexc(c), 0.92 + 0.08 * max(0, n.z) + 0.02 * noise.noise(co * 20))))
# 云朵床头：在 yz 平面画轮廓（y = 宽，z = 高），往 x 挤出
W2 = BW / 2 + 0.04
pts = [(-W2, 0), (-W2, 0.55)]
def arc(cx, cy, r, a0, a1, n=14):
    return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cy + r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]
pts += arc(-W2 + 0.3, 0.55, 0.3, math.pi, math.pi * 0.25)
pts += arc(0, 0.72, 0.42, math.pi * 0.85, math.pi * 0.15, 20)
pts += arc(W2 - 0.3, 0.55, 0.3, math.pi * 0.75, 0)
pts += [(W2, 0)]
bm = bmesh.new()
vs = [bm.verts.new((0, y, z)) for (y, z) in pts]
f = bm.faces.new(vs)
r = bmesh.ops.extrude_face_region(bm, geom=[f])
for v in [e for e in r["geom"] if isinstance(e, bmesh.types.BMVert)]: v.co.x += 0.12
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
me = bpy.data.meshes.new("hb"); bm.to_mesh(me); bm.free()
o = bpy.data.objects.new("hb", me); bpy.context.scene.collection.objects.link(o)
bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
m = o.modifiers.new("b", 'BEVEL'); m.width = 0.035; m.segments = 3; m.limit_method = 'ANGLE'; apply(o, m)
o.location = (-1.04, 0, 0.12); bpy.ops.object.transform_apply(location=True)
smooth(o, 50)
P.append(col(o, lambda co, n: jit(hexc(WOOD2), 0.9 + 0.06 * noise.noise(Vector((co.x * 50, co.y * 3, co.z * 3))) + 0.08 * max(0, n.x))))
# 床头正中的爱心浮雕（朝 +x，床里面那面）
hp = []
for i in range(40):
    t = i / 40 * 2 * math.pi
    hx = 16 * math.sin(t) ** 3; hy = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
    hp.append((hx / 17 * 0.15, hy / 17 * 0.15))
bm = bmesh.new(); vs = [bm.verts.new((0, y, z)) for (y, z) in hp]; f = bm.faces.new(vs)
r = bmesh.ops.extrude_face_region(bm, geom=[f])
for v in [e for e in r["geom"] if isinstance(e, bmesh.types.BMVert)]: v.co.x += 0.04
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
me = bpy.data.meshes.new("ht"); bm.to_mesh(me); bm.free()
o = bpy.data.objects.new("ht", me); bpy.context.scene.collection.objects.link(o)
bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
m = o.modifiers.new("b", 'BEVEL'); m.width = 0.012; m.segments = 2; m.limit_method = 'ANGLE'; apply(o, m)
o.location = (-0.93, 0, 0.82); bpy.ops.object.transform_apply(location=True); smooth(o, 50)
P.append(col(o, lambda co, n: jit(hexc(0xff7d9c), 0.92 + 0.1 * max(0, n.x))))
# 床尾板 + 两颗圆球
o = box(0.12, BW + 0.06, 0.36, (0.98, 0, 0.3), bevel=0.05, seg=4, xcuts=0)
P.append(col(o, lambda co, n: jit(hexc(WOOD2), 0.9 + 0.06 * noise.noise(Vector((co.x * 50, co.y * 3, co.z * 50))) + 0.08 * max(0, n.z))))
for y in (-1, 1):
    P.append(col(ball(0.075, (0.98, y * (BW / 2 + 0.02), 0.52), sub=3), lambda co, n: jit(hexc(WOOD), 0.92 + 0.1 * max(0, n.z))))
o = ground_bake(P, 0.45); o.name = "bed"
export("bed", [o]); subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/bed.glb"])
