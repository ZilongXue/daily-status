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
painted = "--painted" in sys.argv
scene = reset()
scene.render.threads_mode = "FIXED"
scene.render.threads = 1
random.seed(3)
W, D = 1.0, 0.82
parts = []

# 截面按逆时针排列。只给露在外面的端面封口，省下的面数留给瓦檐和花饰。


def piece(name, verts, faces, color, angle=0):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    if angle:
        for p in me.polygons:
            p.use_smooth = True
        me.set_sharp_from_angle(angle=math.radians(angle))
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    if isinstance(color, list):
        assert len(color) == len(verts)
        colors = iter(color)
        color = lambda co, n: next(colors)
    parts.append(col(obj, color))


def loft(name, rings, color, angle=55, caps=(True, True)):
    n = len(rings[0])
    faces = []
    for r in range(len(rings) - 1):
        for i in range(n):
            a, b = r*n + i, r*n + (i+1) % n
            faces.append((a, b, b+n, a+n))
    if caps[0]:
        faces.append(tuple(reversed(range(n))))
    if caps[1]:
        faces.append(tuple(range((len(rings)-1)*n, len(rings)*n)))
    piece(name, [v for ring in rings for v in ring], faces, color, angle)


def soft_rect(w, h, cut):
    x, y = w/2, h/2
    return [(-x+cut, -y), (x-cut, -y), (x, -y+cut), (x, y-cut),
            (x-cut, y), (-x+cut, y), (-x, y-cut), (-x, -y+cut)]


def board(a, b, w, h, tint, bow=0, caps=(False, False)):
    # 横梁略有挠度，立柱中段稍粗
    a, b = Vector(a), Vector(b)
    axis = (b-a).normalized()
    u = Vector((1, 0, 0)) if abs(axis.z) > 0.96 else Vector((-axis.y, axis.x, 0)).normalized()
    v = axis.cross(u)
    rings = []
    for t in ((0, 0.5, 1) if bow else (0, 1)):
        p = a.lerp(b, t)
        k = 1.0
        if t == 0.5:
            p += v*bow
            k = 1.07
        rings.append([p + u*x + v*y for x, y in soft_rect(w*k, h*k, min(w, h)*0.17)])
    grain = max(range(3), key=lambda i: abs(axis[i]))
    loft("timber", rings, wood(tint, grain, seed=random.random()*20), caps=caps)


def panel(loop, y, depth, color):
    # 朝 -Y 的浮雕，轮廓在 XZ 平面
    loft("panel", [[(x, d, z) for x, z in loop] for d in (y, y-depth)],
         color, caps=(False, True))


# 石基与整块门阶
DX = -0.18
for side in range(4):
    start = len(parts)
    if side == 0:
        ends = [-0.568, -0.375, 0.015, 0.195, 0.39, 0.568]
    else:
        length, count = (1.136, 6) if side == 2 else (0.76, 4)
        ends = [length*(i/count - 0.5) for i in range(count+1)]
    edge = (D if side % 2 == 0 else W)/2
    for a, b in zip(ends, ends[1:]):
        step = b-a > 0.3
        h = 0.124 if step else random.uniform(0.126, 0.144)
        stone = hexc(random.choice((0xb4acab, 0xc0babb, 0xaca8a6, 0xa09996)))
        front = -edge - (0.084 if step else random.uniform(0.066, 0.081))
        # 小倒角在石块正面留出一圈柔和的亮边
        ring = [((a+b)/2+x, front, z+h/2) for x, z in soft_rect(b-a-0.003, h, 0.023)]
        face = [(x, front-0.018, z) for x, z in
                ((a+0.022, 0.02), (b-0.022, 0.02), (b-0.022, h-0.019), (a+0.022, h-0.019))]
        verts = [(x, -edge+0.035, z) for x, _, z in ring] + ring + face
        faces = [(16, 17, 18, 19)]
        for j in range(4):
            i, k = 2*j, 16+j
            faces += [(i, i+1, i+9, i+8), (i+1, (i+2)%8, (i+2)%8+8, i+9),
                      (i+8, i+9, 16+(j+1)%4, k), (i+9, (i+2)%8+8, 16+(j+1)%4)]
        piece("stone", verts, faces, [jit(stone, 0.78)]*8 + [jit(stone, 0.91)]*8 + [stone]*4, 46)
    for obj in parts[start:]:
        obj.rotation_euler.z = side*math.pi/2
parts.append(col(box(1.056, 0.872, 0.12, (0, 0, 0.06), bevel=0), hexc(0xab9081)))

# 灰泥、木框架。墙顶藏进屋板，腰梁避开窗与门。


def plaster_fn(co, n):
    shade = 1 - 0.15*min(1, max(0, (co.z-0.56)/0.29))
    return jit(hexc(0xffefce), shade + 0.04*noise.noise(co*12))


# 灰泥墙与山墙共用上沿，避免交叠的面在远处闪烁
perimeter = [(-W/2, -D/2), (0, -D/2), (W/2, -D/2), (W/2, 0),
             (W/2, D/2), (0, D/2), (-W/2, D/2), (-W/2, 0)]
loft("walls", [[(x, y, z) for x, y in perimeter] for z in (0.119, 0.46, 0.67, 0.979)],
     plaster_fn, caps=(False, False))
oak, cedar = 0x995736, 0xb67240
for s in (-1, 1):
    x, y = s*W/2, s*D/2
    piece("gable", [(x, -D/2, 0.979), (x, D/2, 0.979), (x, 0, 1.348)],
          [(0, 1, 2) if s > 0 else (0, 2, 1)], plaster_fn)
    for t in (-1, 1):
        board((x, t*D/2, 0.115), (x*0.984, t*D/2, 0.98), 0.086, 0.085, oak, 0.008*t, caps=(False, True))
    for z in (0.149, 0.851):
        board((-0.5, y, z), (0.5, y, z+0.005*s), 0.068, 0.063, cedar, -0.009)
        board((x, -0.41, z), (x, 0.41, z), 0.068, 0.063, cedar)
    board((x, 0, 0.83), (x, 0, 1.266), 0.058, 0.063, oak)
    for t in (-1, 1):
        board((x, t*0.02, 0.832), (x, t*0.224, 1.086), 0.046, 0.042, cedar)
board((-0.46, 0.41, 0.44), (0.46, 0.41, 0.44), 0.055, 0.051, cedar, -0.008)

# 屋坡沿檐略翘，两端比中间稍高。屋板、封檐、瓦片共用一张曲面。
RIDGE, EAVE, SPAN = 1.356, 0.616, 1.274


def roof(x, d, h=0):
    if painted:
        return (x*1.075, -d*1.09, 1.417-1.33*d+.59*d*d+.108*(x/.66)**4+h)
    return (x, -d, RIDGE - 0.918*d + 0.177*d*d + 0.056*(x/0.66)**2 + h)


def shingle(mid, width, start, end, tint, exposed):
    tile = hexc(tint, random.uniform(0.975, 1.03))
    half = width*0.5
    tip = end + random.uniform(-0.005, 0.005)
    roll = random.uniform(-0.0045, 0.0045)
    lift = random.uniform(0.038, 0.046)
    curve = min(1, width/0.12)*random.uniform(0.93, 1.05)
    # 瓦面从圆弧中点向两侧展开，亮色集中在瓦尖
    toe = [(-1, 0.034), (-0.86, 0.016), (-0.5, 0.004), (0, 0),
           (0.5, 0.004), (0.86, 0.016), (1, 0.034)]
    verts = [roof(mid-half, start), roof(mid+half, start)]
    shades = [0.80, 0.80]
    for u, setback in toe:
        d = tip - setback*curve + roll*u
        h = lift - 0.011*u*u + roll*u
        x = mid+half*u
        h -= max(0, abs(x)-0.61)*0.7  # 边瓦收在封檐板里
        verts.append(roof(x, d, h))
        shades.append(1.05 - 0.115*u*u)
    # 底缘稍稍缩回，接到下一排；最外一排还需封住悬挑的底面
    underside = [(-1, 0.034), (-0.55, 0.003), (0.55, 0.003), (1, 0.034)]
    for u, setback in underside:
        d = tip - 0.004 - setback*curve + roll*u
        verts.append(roof(mid+half*u*0.991, d, 0.004))
        shades.append(0.77)
    # 0–1 瓦头，2–8 上缘，9–12 下缘；沿圆弧手工布三角面，避免长多边形翻面。
    faces = [(1, 0, 5), (0, 2, 5), (2, 3, 5), (3, 4, 5), (5, 8, 1), (5, 7, 8), (5, 6, 7),
             (0, 9, 2), (2, 9, 3), (3, 9, 10, 4), (4, 10, 5), (5, 10, 11), (5, 11, 6), (6, 11, 12, 7),
             (7, 12, 8), (8, 12, 1)]
    if exposed:
        faces.append((12, 11, 10, 9))
    piece("shingle", verts, faces, [jit(tile, k) for k in shades], 60)


def slope():
    # 深色檐底与向外突出的木檐口
    profile = [(0, 0), (0.3, 0), (0.592, 0), (0.592, -0.07),
               (0.575, -0.092), (0.53, -0.09), (0.53, -0.062), (0.3, -0.062), (0, -0.062)]
    stations = [-0.65, -0.33, 0, 0.33, 0.65]
    if painted:
        stations = [i*.13 for i in range(-5,6)]
        profile = [(d, h-.026) for d,h in profile]
    colors = [0x954150]*3 + [0x87412c, 0x72352b, 0x66312a, 0x613129, 0x613129, 0x613129]
    loft("eave", [[roof(x, d, h) for d, h in profile] for x in stations],
         [hexc(c) for c in colors]*len(stations), angle=45, caps=(False, False))
    for s in (-1, 1):
        loft("rake", [[roof(0.649*s+u, d, v-offset) for u, v in soft_rect(0.057, 0.112, 0.016)]
                      for d, offset in ((0, 0.031), (0.315, 0.008), (0.599, 0.008))],
             wood(0xdb8d54, 1), caps=(False, True))

    rows, cols = 7, 10
    # 各排错开半片；相邻瓦片共用分界，避免随机偏转后出现缝隙。
    palette = (0xeb7177, 0xe66871, 0xef777d, 0xe86e76, 0xe7626d, 0xf07c73, 0xe26769)
    for row in range(rows):
        end = 0.036 + (EAVE-0.036)*(row+1)/rows
        start = max(0, end-0.128)
        stagger = row % 2
        edges = [0] + [i + 0.5*stagger + random.uniform(-0.055, 0.055)
                       for i in range(1-stagger, cols)] + [cols]
        for a, b in zip(edges, edges[1:]):
            width = (b-a)*SPAN/cols
            mid = ((a+b)/cols-1)*SPAN/2
            shingle(mid, width, start, end, random.choice(palette), row == rows-1)


for side in (0, 1):
    start = len(parts)
    slope()
    for obj in parts[start:]:
        obj.rotation_euler.z = side*math.pi

# 弧形筒瓦，逐节搭接
for i in range(8):
    x0 = (i-4)*0.17
    rings = []
    for x, r in ((x0, 0.071), (x0+0.173, 0.063)):
        z = roof(x, 0)[2]
        rings.append([(x, r*math.cos(t*math.pi/6), z+r*math.sin(t*math.pi/6)-0.032)
                      for t in range(7)])
    loft("ridge", rings, hexc(0xd95158, random.uniform(0.97, 1.04)), caps=(True, i == 7))

# 烟囱：灰浆、错缝圆角砖和内凹的烟道
CX, CY = (.354, -.193) if painted else (0.28, 0.12)


def flue(w, z, r):
    k = 1.19 if painted else 1
    return [(CX+k*x, CY+k*y, z) for x, y in soft_rect(w, w, r)]


loft("mortar", [flue(0.164, z, 0.011) for z in (1.07, 1.495)], hexc(0xffd1a1))
for row in range(5):
    z = 1.177 + row*0.064
    for s in (-1, 1):
        dx, dy = (0.044*s, 0) if row%2 else (0, 0.044*s)
        w, d = (0.082, 0.172) if row%2 else (0.172, 0.082)
        brick = hexc(random.choice((0xc76449, 0xd77753, 0xd96f4a, 0xba5949)))
        loft("brick", [[(CX+(dx+x)*(1.19 if painted else 1), CY+(dy+y)*(1.19 if painted else 1), z+t) for x, y in soft_rect(w, d, 0.012)]
                       for t in (0, 0.055)], brick, caps=(False, False))
loft("chimney pot", [flue(0.204, 1.482, 0.023), flue(0.219, 1.541, 0.022),
                     flue(0.196, 1.556, 0.019), flue(0.119, 1.556, 0.016), flue(0.11, 1.513, 0.014)],
     [hexc(c) for c in (0x9f4437, 0xc86a4e, 0xdb845d, 0xde8158, 0x462029) for _ in range(8)],
     caps=(False, False))
piece("soot", flue(0.115, 1.515, 0.014), [tuple(range(8))], hexc(0x412330))

# 拱门。竖板的上端随拱线收口，门心用一片有厚度的心形木牌。
DY, spring, radius = -D/2, 0.593, 0.16


def arch(r, base):
    return [(DX-r, base), (DX+r, base)] + [
        (DX+r*math.cos(i*math.pi/12), spring+r*math.sin(i*math.pi/12)) for i in range(13)]


panel(arch(0.204, 0.12), DY+0.006, 0.044, wood(0x81432e, 2))
for i in range(5):
    left = -radius+i*0.064+0.001
    right = left+0.062
    plank = [(DX+left, 0.124), (DX+right, 0.124)]
    for u in (right, (left+right)/2, left):
        plank.append((DX+u, spring+math.sqrt(radius**2-u*u)))
    panel(plank, DY-0.036, 0.014, wood(0xd78b48, 2, seed=i))

# 沿拱线的凸边


def border(r):
    path = arch(r, 0.12)
    return path[1:]+path[:1]


rings = [[(x, DY-y, z) for x, z in border(r)]
         for r, y in ((0.2, 0.036), (0.19, 0.068), (0.167, 0.068), (0.16, 0.045))]
for a, b in zip(rings, rings[1:]):
    n = len(a)
    piece("arch", a+b, [(i, i+1, i+n+1, i+n) for i in range(n-1)], wood(0xad6034, 2), 55)

heart = [(0, -0.057), (0.044, -0.012), (0.055, 0.012), (0.05, 0.033),
         (0.033, 0.044), (0.014, 0.042), (0, 0.028)]
heart += [(-x, z) for x, z in heart[-2:0:-1]]
loft("heart", [[(DX+x*k, DY-y, 0.59+z*k) for x, z in heart]
               for k, y in ((1, 0.05), (0.94, 0.068), (0.73, 0.077))],
     [hexc(c) for c in (0xa72941, 0xf53659, 0xff7082) for _ in heart], 68, (False, True))
parts.append(col(cyl(0.029, 0.014, (DX+0.09, DY-0.056, 0.376), (math.pi/2, 0, 0), v=8), hexc(0x733929)))
parts.append(col(ball(0.023, (DX+0.09, DY-0.079, 0.377), 1), hexc(0xffc452)))

# 窗玻璃后面垫一层天空色，给游戏另加的夜间玻璃留出原来的位置。


def window(x, y, rz):
    start = len(parts)
    def rail(w, h, dx, dy, dz, depth, tint):
        outline = [(dx-w/2, dz-h/2), (dx+w/2, dz-h/2), (dx+w/2, dz+h/2), (dx-w/2, dz+h/2)]
        panel(outline, dy, depth, hexc(tint))

    piece("sky", [(u, 0.01, v) for u, v in ((-0.11, -0.11), (0.11, -0.11), (0.11, 0.11), (-0.11, 0.11))],
          [(0, 1, 2, 3)], [hexc(c) for c in (0x9cdacb, 0xa1d6cc, 0x487685, 0x365671)])
    for s in (-1, 1):
        rail(0.032, 0.237, s*0.11, 0.014, 0, 0.041, 0xffeac6)
        sx = 0.163*s
        shutter = [(u+sx, v+s*u*0.09) for u, v in soft_rect(0.066, 0.231, 0.012)]
        panel(shutter, 0.014, 0.032, hexc(0x479887))
        for v in (-0.067, 0.067):
            rail(0.063, 0.023, sx, -0.017, v, 0.013, 0x7cc4a3)
    rail(0.016, 0.202, 0, -0.001, 0, 0.019, 0xfff3d8)
    rail(0.2, 0.016, 0, 0.001, 0, 0.019, 0xfff3d8)
    rail(0.28, 0.035, 0, 0.014, 0.112, 0.051, 0xffefcb)
    rail(0.3, 0.03, 0, 0.013, -0.113, 0.059, 0xffedc1)
    # 上宽下窄的木花箱
    loft("planter", [[(u, v-0.05, z) for u, v in soft_rect(w, d, 0.015)]
                     for z, w, d in ((-0.204, 0.27, 0.085), (-0.125, 0.316, 0.103))], wood(0xb25b32))
    rail(0.32, 0.025, 0, -0.006, -0.127, 0.105, 0xe5a061)

    # 叶片向外翻，花朝向略高的视点
    for i in range(11):
        u = (i-5)*0.029
        s = (-1)**i
        v = -0.059 + s*0.023
        dz = random.uniform(0.05, 0.083)
        leaf = [(u, -0.062, -0.134), (u+0.036, v, -0.105), (u+0.26*u, v-0.03, -0.111+dz),
                (u-0.032, v, -0.105), (u, v-0.024, -0.1+dz*0.26)]
        green = hexc(random.choice((0x629941, 0x82b943, 0x549556)))
        piece("leaf", leaf, [(4, j, (j+1)%4) for j in range(4)],
              [jit(green, k) for k in (0.67, 0.97, 1.25, 0.96, 1.1)], 90)
    for i, tint in enumerate((0xff6574, 0xffcc48, 0xfff3ca, 0xf65477, 0xffb23e)):
        cx, cz = (i-2)*0.059, -0.089 + (i%2)*0.025 + random.uniform(-0.007, 0.007)
        petals = [(cx, -0.137, cz+0.005)]
        for j in range(15):
            t = j*2*math.pi/15+i*1.41
            r = 0.031 if j%3 else 0.021
            petals.append((cx+r*math.cos(t), -0.121+r*math.sin(t)*0.45, cz+r*math.sin(t)*0.9))
        piece("flower", petals, [(0, j+1, 1+(j+1)%15) for j in range(15)],
              [hexc(0xffb32c)]+[hexc(tint)]*15, 75)
        piece("pollen", [(cx+0.011*math.cos(t), -0.139+0.005*math.sin(t), cz+0.005+0.01*math.sin(t))
                        for t in (j*math.pi/3 for j in range(6))], [tuple(range(6))], hexc(0xffde60))
    for obj in parts[start:]:
        obj.rotation_euler.z = rz
        obj.location = (x, y, 0.48)


window(0.22, -D/2-0.012, 0)
for s in (-1, 1):
    window(s*(W/2+0.012), -0.05, s*math.pi/2)

# 背面腰梁和立柱之间的斜撑
for s in (-1, 1):
    board((0.48*s, D/2, 0.449), (0.184*s, D/2, 0.804), 0.051, 0.048, cedar)

# 门口地垫、灯笼杆
loft("mat", [[(DX+x, y-0.576, z) for x, y in soft_rect(0.33, 0.16, 0.024)]
             for z in (0.121, 0.135)], hexc(0xe09751), caps=(False, True))
for s in (-1, 1):
    piece("stripe", [(DX+0.128*s+u, v-0.576, 0.136) for u, v in soft_rect(0.013, 0.15, 0.004)],
          [tuple(range(8))], hexc(0xffda87))
LX, LY = -0.47, (-.703 if painted else -D/2-0.2)
if not painted:
    parts.append(col(cyl(0.019, 0.64, (LX, LY, 0.32), v=8), wood(0x844c30, 2)))
    board((LX-0.041, LY, 0.585), (LX+0.121, LY, 0.585), 0.03, 0.03, 0x8c5131, caps=(True, True))
for r, r2, z, h, tint in ((0.056, 0.045, 0.555, 0.034, 0x61393a), (0.041, 0.05, 0.489, 0.102, 0xffc45a),
                      (0.03, 0.049, 0.433, 0.028, 0x684038)):
    parts.append(col(cyl(r, h, (LX+0.082, LY, z), v=6, r2=r2),
                     lambda co, n: jit(hexc(tint), 1+0.15*co.z/h)))

# Raised deck with split rail, turned post caps and two broad steps.
for i in range(5):
    y = -0.468 - i*0.057
    board((-0.51, y, 0.105), (0.51, y, 0.105), 0.056, 0.033,
          (0xc58049, 0xe4a25e)[i%2], caps=(True, True))
for i in range(2):
    board((DX-0.216, -0.77-i*0.085, 0.049-0.033*i),
          (DX+0.216, -0.77-i*0.085, 0.049-0.033*i), 0.102, 0.06, cedar, caps=(True, True))
for x in (-0.48, 0.062, 0.48):
    board((x, -0.68, 0), (x, -0.68, 0.343), 0.053, 0.053, oak, caps=(True, True))
    parts.append(col(ball(0.039, (x, -0.68, 0.35), 1), hexc(0xffc566)))
for x in (-0.48, 0.48):
    board((x, -0.68, 0.298), (x, -0.41, 0.298), 0.045, 0.043, cedar)
for i in range(5):
    x = 0.125 + 0.072*i
    board((x, -0.68, 0.12), (x, -0.68, 0.29), 0.024, 0.024, 0xffe4b1)
board((0.06, -0.68, 0.299), (0.48, -0.68, 0.299), 0.051, 0.042, cedar)

# A skirt below the deck and warm brass studs in the rail.
board((-0.5, -0.69, 0.057), (0.5, -0.69, 0.057), 0.048, 0.087, oak, caps=(True, True))
for x in (-0.48, 0.062, 0.48):
    parts.append(col(ball(0.012, (x, -0.707, 0.29), 1), hexc(0xffd578)))

# Gabled dormer with round attic light, cream mouldings and overlapping red courses.
loop = [(DX+x, z) for x,z in ((-0.18,0.82),(0.18,0.82),(0.18,1.089),(0,1.283),(-0.18,1.089))]
panel(loop, -0.135, 0.486, hexc(0xffdc94))
for s in (-1, 1):
    for i in range(4):
        x, z = DX+s*(0.027+i*0.058), 1.304-i*0.058
        parts.append(col(box(0.119, 0.58, 0.05, (x, -0.4, z),
                             rot=(0, s*0.78, 0), bevel=0), hexc((0xcb4357,0xef646c)[i%2])))
    board((DX, -0.695, 1.307), (DX+s*0.24, -0.695, 1.06), 0.054, 0.057, cedar, caps=(True,True))
    board((DX+s*0.155,-0.63,0.835),(DX+s*0.155,-0.63,1.13),0.037,0.038,oak,caps=(True,False))
for r,y,c in ((0.117,-0.624,oak),(0.101,-0.637,0xfff3d5),(0.083,-0.648,0xffbb57)):
    parts.append(col(cyl(r,0.018,(DX,y,1.046),(math.pi/2,0,0),v=20),hexc(c)))
board((DX,-0.663,0.96),(DX,-0.663,1.135),0.014,0.012,oak)
board((DX-0.09,-0.663,1.046),(DX+0.09,-0.663,1.046),0.014,0.012,oak)

# Dormer sill, corbels and carved finial.
board((DX-0.194,-0.637,0.846),(DX+0.194,-0.637,0.846),0.069,0.045,cedar,caps=(True,True))
for side in (-1, 1):
    x = DX + side*0.15
    board((x,-0.46,0.73),(x,-0.635,0.835),0.042,0.044,oak,caps=(True,False))
    board((DX+side*0.12,-0.642,0.875),(DX+side*0.05,-0.642,0.875),0.014,0.012,cedar,caps=(True,True))
    parts.append(col(ball(0.012,(DX+side*0.15,-0.655,1.091),1),hexc(0xffc56c)))
parts.append(col(ball(0.032,(DX,-0.7,1.307),2),hexc(0xffb646)))
if painted:
    exec(open(__file__.rsplit("/", 1)[0] + "/mn_cabin.py").read())
    sys.exit(0)
house = ground_bake(parts, 0.39)
for v in house.data.vertices:
    v.co.x *= 1.15
house.name = "mn_cabin"
export("mn_cabin", [house])
import subprocess
subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/mn_cabin.glb"])

if "--cottage-only" in sys.argv:
    sys.exit(0)

# =====================================================================  码头
scene = reset()
scene.render.threads_mode = "FIXED"
scene.render.threads = 1
random.seed(9)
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
