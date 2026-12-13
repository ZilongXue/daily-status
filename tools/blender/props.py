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

# 逆时针截面，沿轴正向连接。可传入逐点配色，省去用噪声猜测细小部件的边界。
def piece(verts, faces, color, angle=55):
    me = bpy.data.meshes.new("part")
    me.from_pydata(verts, [], faces)
    me.update()
    if angle:
        for face in me.polygons:
            face.use_smooth = True
        me.set_sharp_from_angle(angle=math.radians(angle))
    o = bpy.data.objects.new("part", me)
    bpy.context.collection.objects.link(o)
    if isinstance(color, list):
        assert len(color) == len(verts)
        colors = iter(color)
        color = lambda co, n: next(colors)
    return col(o, color)


def loft(rings, color, angle=55, caps=(True, True)):
    n = len(rings[0])
    verts = [p for ring in rings for p in ring]
    faces = []
    for start in range(0, len(verts)-n, n):
        for i in range(n):
            a, b = start+i, start+(i+1) % n
            faces.append((a, b, b+n, a+n))
    if caps[0]:
        faces.append(tuple(reversed(range(n))))
    if caps[1]:
        faces.append(tuple(range(len(verts)-n, len(verts))))
    return piece(verts, faces, color, angle)


def rounded_rect(w, d, r):
    # 每角两段圆弧
    pts = []
    for i, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        for j in range(3):
            a = (2*i+j)*math.pi/4
            pts.append(((w/2-r)*sx + r*math.cos(a), (d/2-r)*sy + r*math.sin(a)))
    return pts


def stud(center, normal, r, tint=0xefbc65):
    # 圆头黄铜钉，底面埋入木板或铁片
    axis = Vector(normal)
    u = axis.orthogonal().normalized()
    v = axis.cross(u)
    rim = [u*math.cos(i*math.tau/6) + v*math.sin(i*math.tau/6) for i in range(6)]
    return loft([[Vector(center) + r*(p*w+axis*z) for p in rim]
                 for w, z in ((1, -0.1), (0.72, 0.46))],
                [hexc(tint, s) for s in (0.77, 1) for p in rim], 75, (False, True))


def knot(o, near, tint, size=1):
    # 在指定的板面内嵌几圈木纹，沿四边形的长边展开，沿用原来的外边界和法线。
    bm = bmesh.new()
    bm.from_mesh(o.data)
    target = Vector(near)
    face = min((f for f in bm.faces if len(f.verts) == 4), key=lambda f: (f.calc_center_median()-target).length)
    corners = list(face.verts)
    bm.faces.remove(face)
    if (corners[1].co-corners[0].co).length < (corners[2].co-corners[1].co).length:
        corners = corners[1:]+corners[:1]
    u, v = corners[1].co-corners[0].co, corners[3].co-corners[0].co
    center = corners[0].co + 0.48*u + (0.64 if size < 1 else 0.44)*v
    layer = bm.verts.layers.float_color["Col"]
    outline = ((-0.20, -0.15), (-0.03, -0.20), (0.14, -0.17), (0.44, -0.07),
               (0.13, 0.095), (0.015, 0.19), (-0.15, 0.15), (-0.43, 0.035))
    for sx, sy, light in ((1, 1, 0.89), (0.55, 0.76, 0.97), (0.18, 0.44, 0.77)):
        ring = [bm.verts.new(center+size*(u*(x*sx)+v*(y*sy))) for x, y in outline]
        for p in ring:
            p[layer] = (*(k**2.2 for k in hexc(tint, light)), 1)
        outer = [p for p in corners for _ in range(8//len(corners))]
        for i, a in enumerate(outer):
            b = outer[(i+1)%8]
            bm.faces.new(([a] if a == b else [a, b]) + [ring[(i+1)%8], ring[i]]).smooth = True
        corners = ring
    bm.faces.new(corners).smooth = True
    bm.to_mesh(o.data)
    bm.free()


# ------------------------------------------------ 出货箱（0.52 × 0.3 × 0.36）
reset(); random.seed(1); P = []
W, H, D = 0.52, 0.3, 0.36
for i, tint in enumerate((0xc18851, 0xd99b5e, 0xce8e52, 0xe0a467)):
    z = 0.055 + i*0.07
    profile = rounded_rect(0.024, 0.067, 0.008)
    # 板端藏在实心角柱里，板面中部稍鼓
    for s in (-1, 1):
        front = [[(x, s*(0.168+dy+bow), z+dz) for dy, dz in profile]
                 for x, bow in ((-0.228, 0), (-0.105, 0.001), (0.094, 0.0015), (0.228, 0))]
        if s < 0:
            front.reverse()
        side = [[(s*(0.248+bow)-dx, y, z+dz) for dx, dz in profile]
                for y, bow in ((-0.148, 0), (0, 0.001), (0.148, 0))]
        P.append(loft(front, wood(tint, 0, 2, i+s), caps=(False, False)))
        if i == 2 and s < 0:
            knot(P[-1], (-0.166, -0.181, z), tint)
        P.append(loft(side, wood(tint, 1, 2, i-s), caps=(False, False)))
        if i == 1 and s > 0:
            knot(P[-1], (0.261, 0.074, z), tint, 0.72)


def bracket(sx, sy, z):
    # 一片弯折的铁皮，内侧贴着角柱，顶部收边
    rings, colors = [], []
    for dz, b, shade in ((-0.026, 0, 0.79), (0.022, 0, 1.0), (0.026, 0.003, 1.22)):
        path = [(0.275-b, 0.144+b), (0.275-b, 0.182), (0.271-b, 0.191-b),
                (0.262, 0.195-b), (0.224+b, 0.195-b), (0.224+b, 0.187),
                (0.260, 0.187), (0.267, 0.180), (0.267, 0.144+b)]
        if sx*sy < 0:
            path.reverse()
        rings.append([(sx*x, sy*y, z+dz) for x, y in path])
        colors.extend([hexc(0x626777, shade)]*len(path))
    return loft(rings, colors, 48)


for sx in (-1, 1):
    for sy in (-1, 1):
        x, y = sx*0.246, sy*0.166
        P.append(loft([[(x+u, y+v, z) for u, v in rounded_rect(w, w, 0.009)]
                       for z, w in ((0, 0.050), (H-0.006, 0.050), (H, 0.040))],
                      wood(0x995835, 2, 2, sx+sy*3)))
        for z in (0.042, H-0.042):
            P.append(bracket(sx, sy, z))
            P.append(stud((x, sy*0.195, z), (0, sy, 0), 0.009))
            P.append(stud((sx*0.275, y, z), (sx, 0, 0), 0.009))
P.append(col(box(W-0.02, D-0.02, 0.022, (0, 0, 0.013), bevel=0.005, seg=1), wood(0x995c36)))
# 正面金币牌（圆形浮雕）
P.append(metal(cyl(0.051, 0.012, (0, -0.182, 0.16), rot=(math.pi/2, 0, 0), v=8), 0x79441e))
P.append(col(cyl(0.06, 0.016, (0, -D / 2 - 0.012, 0.16), rot=(math.pi / 2, 0, 0), v=20, bevel=0.005), lambda co, n: jit(hexc(0xffcf4d), 0.9 + 0.2 * max(0, -n.y))))
P.append(col(cyl(0.035, 0.008, (0, -D / 2 - 0.022, 0.16), rot=(math.pi / 2, 0, 0), v=16, bevel=0.003), hexc(0xf2b632)))
out("bin_body", P)
# 箱盖：铰链在原点，往 -y（游戏 +z）伸 0.4，厚 0.04（底在 z=0）
reset(); random.seed(2); P = []
for i, tint in enumerate((0xc68a4e, 0xb97841, 0xd19455, 0xbf8045, 0xcd8d50)):
    o = box(0.56, 0.078, 0.026, (0, -0.04-i*0.08, 0.013), bevel=0.008, seg=2, xcuts=4)
    P.append(col(o, wood(tint, 0, 2, i)))
    if i in (1, 3):
        knot(o, ((i-2)*0.112, 0, 0.013), tint, 0.65 if i == 1 else 1)
for x in (-0.2, 0.2):
    P.append(col(box(0.05, 0.38, 0.022, (x, -0.2, 0.034), bevel=0.008), wood(0x985532, 1, 2, x)))
    for y in (-0.042, -0.358):
        P.append(metal(box(0.052, 0.054, 0.009, (x, y, 0.044), bevel=0.004, seg=1), 0x626777))
        P.append(stud((x, y, 0.0485), (0, 0, 1), 0.009))
for x in (-0.047, 0.047):
    P.append(metal(box(0.022, 0.041, 0.024, (x, -0.38, 0.033), bevel=0.006), 0x4e505c))
P.append(metal(cyl(0.014, 0.12, (0, -0.395, 0.045), rot=(0, math.pi / 2, 0), v=8)))              # 前面的拉手
out("bin_lid", P, 0.35)

# ------------------------------------------------ 心愿告示板
reset(); random.seed(3); P = []
for s in (-1, 1):
    x = s*0.30
    # 立柱上半段退到软木板背后，下端嵌进带浅色压边的木墩
    P.append(loft([[(x+u, y+v, z) for u, v in rounded_rect(w, d, 0.016)]
                   for z, y, w, d in ((0.04, 0, 0.087, 0.084), (0.29, 0.018, 0.081, 0.07),
                                      (0.34, 0.04, 0.081, 0.064), (0.732, 0.04, 0.079, 0.064))],
                  wood(0xa46139, 2, 2, s)))
    foot, colors = [], []
    for z, w, c in ((0, 0.114, 0x784430), (0.014, 0.124, 0x884d32), (0.066, 0.117, 0x965633),
                    (0.074, 0.119, 0xcd8646), (0.090, 0.116, 0xd59853), (0.097, 0.095, 0xb97542)):
        foot.append([(x+u, v, z) for u, v in rounded_rect(w, w*0.92, 0.021)])
        colors.extend([hexc(c)]*12)
    P.append(loft(foot, colors, 45, (False, True)))
    P.append(col(box(0.043, 0.048, 0.146, (x-s*0.072, 0.004, 0.234),
                     rot=(0, -s*0.80, 0), bevel=0.008, seg=1), wood(0x955536, 2)))
    P.append(stud((x, -0.025, 0.204), (0, -1, 0), 0.012))

# 原面板前沿 y=0.002-0.030/2，便签在 y=-0.025。只分割取色，保持整个贴纸区平整。
P.append(col(box(0.686, 0.031, 0.39, (0, 0.005, 0.505), bevel=0), wood(0xb27546, 0)))
nx, nz = 17, 9
verts, faces, colors = [], [], []
for j in range(nz+1):
    for i in range(nx+1):
        x, z = 0.68*(i/nx-0.5), 0.315+0.38*j/nz
        edge = min(i, nx-i, j, nz-j)
        if edge:
            x += random.uniform(-0.012, 0.012)
            z += random.uniform(-0.012, 0.012)
        verts.append((x, -0.013, z))
        light = (0.86, 0.98, 1.0)[min(2, edge)] + random.uniform(-0.036, 0.036)
        colors.append(jit(hexc(0xedb875), light))
        if i and j:
            a = len(verts)-1
            faces.append((a-nx-2, a-nx-1, a, a-1))
P.append(piece(verts, faces, colors))

# 两道框：外框榫头、内框一圈蜂蜜色细木线
for s in (-1, 1):
    P.append(col(box(0.055, 0.072, 0.428, (s*0.361, 0, 0.507), bevel=0.012), wood(0xad653b, 2, 2, s)))
    P.append(col(box(0.012, 0.016, 0.39, (s*0.331, -0.014, 0.505), bevel=0), hexc(0xde994e)))
for z in (0.318, 0.692):
    P.append(col(box(0.658, 0.016, 0.012, (0, -0.015, z), bevel=0), hexc(0xe9ab62)))
for z, tint in ((0.29, 0xb46c3b), (0.713, 0x98512e)):
    P.append(col(box(0.793, 0.096, 0.059, (0, 0, z), bevel=0.012, seg=1, xcuts=2), wood(tint, 0, 2, z)))
    if z < 0.5:
        knot(P[-1], (-0.26, -0.048, 0), tint)
    for s in (-1, 1):
        P.append(stud((s*0.358, -0.048, z), (0, -1, 0), 0.012))

# 下框中央的小星章
P.append(loft([[(r*math.cos(a*math.pi/6), y, 0.280+r*math.sin(a*math.pi/6)) for a in range(12)]
               for y, r in ((-0.041, 0.049), (-0.054, 0.049), (-0.059, 0.044))], hexc(0x92482c)))
star = []
for i in range(10):
    a, r = math.pi/2 + i*math.pi/5, (0.038 if i%2 == 0 else 0.020)
    star.append((r*math.cos(a), r*math.sin(a)))
P.append(loft([[(x*k, y, 0.280+z*k) for x, z in star] for k, y in ((1, -0.058), (0.88, -0.066))],
              hexc(0xffce57), 40, (False, True)))
for s in (-1, 1):
    P.append(stud((s*0.077, -0.048, 0.29), (0, -1, 0), 0.009))

# 单坡屋面，暗红的檐底托住两排错缝的弧头瓦
pitch = 0.33
P.append(col(box(0.838, 0.179, 0.022, (0, -0.011, 0.729),
                 rot=(math.atan(pitch), 0, 0), bevel=0.006, seg=1), wood(0x89402c)))


def tile(left, right, start, end, upper, tint):
    mid, half = (left+right)/2, (right-left)/2-0.0008
    depth = random.uniform(0.017, 0.022)
    roll = random.uniform(-0.002, 0.002)
    tip = end+random.uniform(-0.003, 0.003)
    rings, colors = [], []
    # 檐口每片有一点翘度，圆头在侧边收进去
    shape = [(-1, 1), (-0.83, 0.39), (-0.4, 0.055), (0.4, 0.055), (0.83, 0.39), (1, 1)]
    outline = [(u, tip + d*depth + u*roll) for u, d in shape] + [(1, start), (-1, start)]
    for inset, lift, lip, shade in ((0, -0.010, 0.014, 0.70), (0, -0.005, 0, 0.93), (0.004, 0, 0, 1.04)):
        ring = []
        for u, y in outline:
            t = (start-y)/(start-tip)
            h = (0.008+0.023*t) if upper else (0.004+0.021*t)
            y += inset*(2*t-1)
            h += lift - lip*t + 0.004*(1-u*u) + u*roll
            ring.append((mid+(half-inset)*u, y, 0.744+pitch*y+h))
            colors.append(jit(hexc(tint), shade*(0.88+0.14*t-0.05*u*u)))
        rings.append(ring)
    return loft(rings, colors, 50)


for upper in (False, True):
    cuts = [0] + [i+0.5*upper+random.uniform(-0.045, 0.045) for i in range(1-upper, 9)] + [9]
    xs = [(c/9-0.5)*0.86 for c in cuts]
    for a, b in zip(xs, xs[1:]):
        tint = random.choice((0xd95542, 0xe85c43, 0xeb694c, 0xe65943, 0xcb4c39))
        start, end = (0.079, -0.035) if upper else (0.014, -0.116)
        P.append(tile(a, b, start, end, upper, tint))
P.append(col(box(0.86, 0.035, 0.030, (0, 0.065, 0.781), bevel=0.008, seg=1), wood(0xc14935, 0)))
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

# ------------------------------------------------ 树桩：树皮沟在根部逐渐展开，切口和年轮共用一圈顶点
reset(); random.seed(9); P = []
N = 44
angles = [i*math.tau/N + 0.036*math.sin(i*math.tau*6/N) for i in range(N)]
ridges = [random.uniform(0.76, 1.16) for _ in range(N//4)]
rings, colors = [], []
# 高度、基础半径、根部外扩量、沟深系数、扭转
for z, radius, flare, groove, turn in (
        (0,     0.170, 0.058, 0.52, 0.09),
        (0.018, 0.169, 0.058, 0.63, 0.08),
        (0.048, 0.165, 0.050, 0.77, 0.04),
        (0.089, 0.162, 0.027, 1.00, 0),
        (0.145, 0.163, 0.006, 1.00, -0.026),
        (0.195, 0.165, 0,     0.88, 0.009),
        (0.211, 0.165, 0,     0.76, 0.018),
        (0.219, 0.159, 0,     0.49, 0.018)):
    ring = []
    for i, a in enumerate(angles):
        t = z/0.219
        b = a + turn + 0.046*math.sin(3*a+5*t)
        root = (0.5+0.5*math.cos(5*a-0.54+0.48*math.sin(2*a)))**1.45
        ridge = ridges[i//4]
        relief = (-0.015, 0.002, 0.005, 0.003)[i%4]*groove*ridge
        r = radius + flare*root + relief + 0.005*math.sin(3*b+0.5)
        r += (1-t)**2*(0.007*math.cos(b)-0.007*math.sin(b)+0.003*math.cos(b)**2)
        h = z + t*(0.0035*math.sin(3*b+1.1)+0.0014*math.sin(7*b))
        ring.append((r*math.cos(b), r*math.sin(b), h))
        light = (0.64, 1.02, 1.07, 0.92)[i%4] + 0.43*(ridge-1)
        light += 0.06*math.sin(a*18+3*t) + 0.035*math.cos(a*6-t)
        colors.append(jit(hexc(0xb47245), light*(0.78+0.25*t)))
    rings.append(ring)

# 窄深线、浅色早材、金色心材；偏心的小圈不完全平行
rim = rings[-1]
for radius, tint in (
        (0.146, 0x884729), (0.143, 0xf0b873), (0.134, 0xffda99),
        (0.122, 0xf1bd7c), (0.117, 0xc58249), (0.112, 0xf5bd78),
        (0.091, 0xf1b770), (0.086, 0xc27a45), (0.081, 0xf9c682),
        (0.057, 0xebb06a), (0.051, 0xbd7440), (0.045, 0xf3bb78),
        (0.025, 0xeaab66), (0.018, 0xbc713f), (0.011, 0xd88c4c)):
    ring = []
    k = radius/0.159
    for x, y, z in rim:
        a = math.atan2(y, x)
        wobble = 1 + 0.043*math.sin(4*a + 5*k) + 0.033*math.cos(2*a-7*k)
        r = k*(k**3+(1-k**3)*wobble)
        ring.append((x*r+0.016*(1-k), y*r-0.012*(1-k), 0.215+(z-0.219)*k*k))
        colors.append(jit(hexc(tint), 1 + 0.035*math.sin(3*a+3*k)))
    rings.append(ring)

# 两处从树皮延伸到年轮的细裂纹。把附近采样点收向裂口，末端渐细。
for i, depth in ((32, 7), (16, 4)):
    for j in range(depth+2):
        row = 8+j
        center = Vector(rings[row][i])
        t = j/depth
        if j < depth:
            center.x += 0.002*math.sin(1.6*j)
            rings[row][i] = center
            colors[row*N+i] = hexc(0x874627, 1+0.33*t)
        spread = 0.32-0.18*t if j < depth else 0.42+0.3*(j-depth)
        for s in (-1, 1):
            rings[row][i+s] = center.lerp(Vector(rings[row][i+s]), spread)
P.append(loft(rings, colors, 64))

# 在树皮截面上插值，使苔藓贴着树根起伏。上沿卷回树皮内。
def moss(start, heights):
    verts, faces, colors = [], [], []
    n = len(heights)
    for t, bulge, tint in ((0, 0.007, 0x587b38), (0.35, 0.013, 0x70943d), (0.68, 0.011, 0x92b348),
                           (0.92, 0.006, 0xabca56), (1, -0.005, 0x92b247)):
        for i, height in enumerate(heights):
            a = start + i/2
            h = t*height
            p, q = int(a), int(h)
            lo, hi = (Vector(row[p]).lerp(Vector(row[p+1]), a-p) for row in rings[q:q+2])
            v = lo.lerp(hi, h-q)
            offset = -0.005 if i in (0, n-1) else bulge
            verts.append(v + Vector((v.x, v.y, 0)).normalized()*offset)
            colors.append(jit(hexc(tint), 0.94+0.08*math.cos(a*4)))
            k = len(verts)-1
            if i and t:
                faces.append((k-n-1, k-n, k, k-1))
    P.append(piece(verts, faces, colors, 78))


moss(24, (0.6, 1.2, 1.6, 1.7, 1.5, 2.4, 2.7, 2.6, 2.2, 1.4, 1.6, 1.5, 0.8, 0.5))
moss(35, (0.4, 0.8, 1.4, 1.7, 1.9, 1.7, 1.1, 1.3, 1.2, 0.6, 0.3))
moss(6, (0.5, 1.1, 1.6, 1.5, 2.3, 2.6, 2.2, 1.3, 1.6, 1.2, 0.4))

# 一小撮新芽
base = Vector(rings[2][27])
base += Vector((base.x, base.y, 0)).normalized()*0.006
for direction in ((-0.041, -0.008, 0.031), (0.005, -0.022, 0.052), (0.028, -0.035, 0.024)):
    axis = Vector(direction)
    across = Vector((-axis.y, axis.x, 0)).normalized()
    normal = axis.cross(across).normalized()
    leaf, colors = [], []
    for t, w, bend, tint in ((0, 0.002, 0, 0x5c8936), (0.50, 0.014, 0.007, 0x94bf43),
                              (0.81, 0.011, 0.006, 0xb3d54f), (1, 0.001, 0, 0xc9de64)):
        p = base + axis*t + normal*bend
        leaf.append([p+across*w, p+normal*w*0.34, p-across*w, p-normal*w*0.22])
        colors.extend([jit(hexc(tint), s) for s in (0.88, 1, 0.96, 0.72)])
    P.append(loft(leaf, colors, 60))
out("stump", P, 0.56)

# ------------------------------------------------ 蘑菇丛：钟形菌盖、奶白菌褶
def mushroom(x, y, scale, lean, n, palette, spots):
    # 局部用毫米。菌柄略弯，伞盖和白点一起向外倾。
    def point(p):
        return Vector((x, y, 0)) + Vector(p)*(scale*0.001)

    stem, colors = [], []
    sides = 9 if n == 16 else 7
    for r, z, c in ((20, 0, 0xe5b887), (26, 14, 0xffedcd), (23, 39, 0xfff3dc), (16, 69, 0xe2b388)):
        stem.append([point((r*math.cos(a) - (65-z)*lean, r*math.sin(a), z))
                     for a in (j*math.tau/sides for j in range(sides))])
        colors.extend([hexc(c)]*sides)
    P.append(loft(stem, colors, 75, (False, False)))

    # 交错半格，三角面沿穹顶均匀展开。伞沿内收，下方一明一暗的褶向柄部汇聚。
    dark, mid, bright = palette
    profile = [(14, 65, 0xdca174), (57, 57, 0xffedc9), (67, 61, 0xffdeb2),
               (70, 70, dark), (63, 90, mid), (48, 112, bright), (26, 127, bright)]
    verts, faces, colors = [], [], []
    for j, (r, h, c) in enumerate(profile):
        for i in range(n):
            a = (i+0.5*(j%2))*math.tau/n
            w = r*(1 + 0.022*math.sin(3*a+lean*8))
            u, v = w*math.cos(a), w*math.sin(a)
            dz = (2 if i%2 else -2) if j == 1 else 0
            verts.append(point((u+lean*(h-65), v, h-lean*u+0.05*v+dz)))
            light = (0.77 if i%2 else 1) if j < 2 else (0.98+0.04*math.cos(3*a+j))
            colors.append(jit(hexc(c), light))
            if j:
                a, b = (j-1)*n+i, (j-1)*n+(i+1)%n
                if j%2:
                    faces.extend(((a, b, a+n), (b, b+n, a+n)))
                else:
                    faces.extend(((a, b, b+n), (a, b+n, a+n)))
    peak = len(verts)
    verts.append(point((67*lean, 0, 132)))
    colors.append(hexc(bright))
    for i in range(n):
        faces.append((peak-n+i, peak-n+(i+1)%n, peak))
    cap = piece(verts, faces, colors, 80)
    P.append(cap)

    # 斑点顺着伞面的三角网格铺开，边沿落在相邻棱上，不让白色插值到整块伞面。
    for row, column, radius in spots:
        idx = row*n+column
        p = verts[idx]
        fan = {}
        for f in faces:
            if idx in f:
                j = f.index(idx)
                fan[f[(j+1)%3]] = f[(j+2)%3]
        normal = cap.data.vertices[idx].normal
        dot = [p + normal*(0.001*scale)]
        k = next(iter(fan))
        for _ in fan:
            dot.append(p + (verts[k]-p).normalized()*(0.001*radius*scale) + normal*(0.00018*scale))
            k = fan[k]
        P.append(piece(dot, [(0, 1+i, 1+(i+1)%len(fan)) for i in range(len(fan))],
                       hexc(0xfff3d9), 85))


for name, palette in (("mush_red", (0xcf3740, 0xeb4844, 0xff6a56)),
                      ("mush_orange", (0xe76629, 0xfa8b32, 0xffb54e))):
    reset(); P = []
    mushroom(-0.0145, 0.027, 1, -0.08, 16, palette,
             [(4, 0, 7), (4, 3, 10), (4, 6, 7), (4, 9, 8), (4, 12, 6), (4, 15, 7),
              (5, 1, 8), (5, 7, 9), (5, 10, 11), (5, 13, 10), (6, 4, 10), (6, 12, 9)])
    mushroom(0.0755, -0.025, 0.575, 0.18, 12, palette,
             [(4, 1, 8), (4, 6, 9), (4, 9, 10), (5, 3, 10), (5, 7, 8), (5, 10, 11), (6, 0, 9)])
    mushroom(-0.053, -0.0435, 0.38, -0.14, 10, palette,
             [(4, 3, 11), (4, 7, 9), (4, 9, 8), (5, 5, 10), (5, 8, 10), (6, 1, 10)])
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

# ------------------------------------------------ 踏脚石：圆角不规则轮廓、宽浅的肩面、微凹的浅灰色石面
reset(); random.seed(13)
outline = [(-0.94, -0.46), (-0.57, -0.909), (0.11, -0.90), (0.72, -0.70),
           (1.11, -0.20), (1.07, 0.28), (0.67, 0.66), (0.04, 0.865),
           (-0.52, 0.77), (-0.94, 0.39), (-0.96, 0.02)]
# 在长边之间插圆角，几层倒角共用同一组转折点
rim = []
for i, p in enumerate(outline):
    corner = Vector(p)
    a = corner.lerp(Vector(outline[i-1]), 0.28)
    b = corner.lerp(Vector(outline[(i+1)%len(outline)]), 0.28)
    rim.extend((a, (a+2*corner+b)*0.25, b))

rings, colors = [], []
for z, scale, shade in ((0, 0.81, 0.68), (0.035, 0.91, 0.72), (0.108, 0.978, 0.78),
                        (0.20, 1, 0.78), (0.286, 0.998, 0.79), (0.376, 0.963, 0.82),
                        (0.46, 0.87, 0.85), (0.485, 0.786, 0.87), (0.489, 0.62, 0.86),
                        (0.479, 0.36, 0.855), (0.475, 0.14, 0.85)):
    ring = []
    shoulder = max(0, 1-abs(z-0.41)/0.13)
    # 中心收平，避免跨过顶面的大三角形把起伏拉成折痕
    variation = min(1, max(0, (scale-0.14)/0.48))
    for i, (x, y) in enumerate(rim):
        a = math.atan2(y, x)
        wave = math.sin(3*a+0.6) + 0.45*math.cos(5*a-0.7)
        w = scale + 0.026*wave*shoulder
        h = z + min(1, z*5)*scale*variation*(0.013*wave+0.009*math.sin(2*a-0.4))
        ring.append((x*w, y*w, h))
        face = math.cos((i//3)*4.3+0.5)
        value = shade + variation*(scale*(0.018*wave + 0.029*face) + 0.027*noise.noise(Vector((x*w, y*w, h))*5))
        colors.append((value,)*3)
    rings.append(ring)
stone = loft(rings, colors, 46)
# 仅在肩面上留几道转折，底部和踩踏面仍然柔和
for edge in stone.data.edges:
    a, b = sorted(edge.vertices)
    row, i = divmod(a, len(rim))
    if b-a == len(rim) and i%3 == 1 and 2 <= row <= 6:
        edge.use_edge_sharp = True
    if row == 6 and b//len(rim) == row:
        edge.use_edge_sharp = True
out("step_stone", [stone], 0.4)
