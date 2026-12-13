# Blender 脚本：草地小花（花瓣 / 花心 / 花苞 / 茎）、花田郁金香（花杯 / 茎 / 叶）、草丛。
# 顶点色是灰度（明暗 + 叶脉 + 烘焙暗部），游戏里乘实例颜色；Blender 坐标 z 朝上，导出后 = three 的 y
exec(open(__file__.rsplit("/", 1)[0] + "/common.py").read())
import math

def mesh_from(verts, faces, name):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o
    return o
def smooth_all(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.shade_smooth()

# 轮廓尺寸用毫米；颜色直接用 glTF 的线性灰度，留一点余量给 AO。
def loft(name, rows, sides, sample):
    """沿生长方向连接截面；首尾各收成一个点，避免在尖端挤出重叠面。"""
    verts, faces, tones = [], [], []
    for i, row in enumerate(rows):
        start = len(verts)
        pole = i == 0 or i == len(rows) - 1
        for j in range(1 if pole else sides):
            a = math.tau * j / sides
            co, tone = sample(row, 0 if pole else math.cos(a), 0 if pole else math.sin(a))
            verts.append(Vector(co) * 0.001)
            tones.append(tone)
        if i == 0:
            continue
        for j in range(sides):
            k = (j + 1) % sides
            if i == 1:
                faces.append((0, start + k, start + j))
            elif pole:
                faces.append((start - sides + j, start - sides + k, start))
            else:
                faces.append((start - sides + j, start - sides + k, start + k, start + j))

    o = mesh_from(verts, faces, name)
    smooth_all(o)
    col = o.data.color_attributes.new("Col", 'FLOAT_COLOR', 'POINT')
    for point, tone in zip(col.data, tones):
        point.color = (min(1.0, tone),) * 3 + (1,)
    o.data.color_attributes.active_color = col
    return o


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

# ---------------------------------------------------------------- 草地小花
# 花瓣沿 +X。花心在花瓣原点内侧 90 mm、高 20 mm，瓣根向上托住花心。
def meadow_petal():
    # x、半宽、中线高、半厚。外段多放几圈，保留圆润的肩部。
    profile = [
        (-53, 0, 16, 0), (-52.5, 17, 15, 4), (-51, 27, 13, 6.5),
        (-44, 35, 10, 8), (-32, 42, 7, 9), (-19, 47, 6, 10),
        (-4, 51, 6.5, 10.5), (11, 53, 9, 10.5), (26, 52, 13, 10),
        (39, 49, 17, 9), (50, 44, 21, 8), (59, 37, 25, 7),
        (66, 28, 28, 6), (70, 17, 30, 4), (72, 0, 31, 0),
    ]

    def section(row, u, v):
        x, w, z, depth = row
        t = (x + 53) / 125
        # 两边微翘，沿中脉缓缓起伏，瓣尖略偏向一侧。
        x -= 2.9 * u * u * math.exp(-(t / 0.125) ** 2)
        y = w * u + 2.8 * math.sin(math.pi * t) * (2 * t - 0.6)
        wave = 4 * math.sin(math.tau * t - 0.8)
        cup = 4 + 15 * math.sin(math.pi * t ** 0.85) ** 0.78
        z += w / 53 * (cup * u * u + wave * u) + depth * v
        vein = math.cos(2.6 * math.pi * u) * math.sin(math.pi * t ** 0.82)
        z -= 1.8 * vein * max(0, v)
        tone = 0.73 + 0.265 * math.sin(1.52 * t) - 0.078 * vein + 0.02 * u * u
        return (x, y, z), tone

    return loft("blade", profile, 20, section)


def heart():
    # 花粉半埋在圆顶里，沿黄金角散开，避免一圈等距的硬颗粒。
    def dome(i, c, s):
        a = math.pi * i / 8
        r = 43 * math.sin(a)
        z = -25 * math.cos(a) if i < 4 else -22 * math.cos(a)
        return (r * c, r * s, z), 0.77 + 0.14 * i / 8 + 0.02 * c * s

    def pollen(row, c, s):
        r, z = row
        return (r * c, r * s, z), 0.91 + 0.025 * z

    parts = [loft("dome", range(9), 14, dome)]
    for i in range(14):
        a = i * GOLD
        r = 36 * math.sqrt((i + 0.4) / 14)
        z = 22 * math.sqrt(1 - (r / 43) ** 2)
        size = 6.6 + 1.3 * math.sin(4 * a)
        grain = loft("pollen", [(0, -5), (size, -1.3), (size * 0.70, 1.9), (0, 3.5)], 7, pollen)
        grain.location = Vector((r * math.cos(a), r * math.sin(a), z - 0.6)) * 0.001
        grain.rotation_euler = (0, math.atan((22 / 43) ** 2 * r / z), a)
        parts.append(grain)
    return parts


def bud():
    # 饱满的下半部往上收拢，五条浅沟随花苞略微旋转。
    profile = [(-67.5, 0), (-60, 20), (-46, 30), (-30, 35), (-9, 39),
               (12, 39), (31, 33), (49, 23), (62, 11), (67.5, 0)]

    def shell(row, c, s):
        z, r = row
        t = 0.5 + z / 135
        phase = math.atan2(s, c)
        a = phase + 0.87 * t
        groove = (0.5 - 0.5 * math.cos(5 * phase)) ** 2
        r *= 1 - 0.085 * groove
        return (r * math.cos(a), r * math.sin(a), z), 0.855 + 0.145 * t - 0.095 * groove

    parts = [loft("bud", profile, 20, shell)]
    # 五片萼片顺着花苞包上去，尖端略微向外翻。
    for i in range(5):
        def sepal(row, u, v):
            z, r, w = row
            t = (z + 67) / 89
            a = math.tau * (i + 0.5) / 5 + 0.87 * (z / 135 + 0.5) + u * w
            r += 1.5 * (1 - u * u) - 3.3 * v
            z += t * t * 6 * math.sin(4 * i)
            return (r * math.cos(a), r * math.sin(a), z), 0.80 + 0.071 * t - 0.034 * abs(u)

        rows = [(-67, 4, 0), (-55, 27, 0.64), (-38, 36, 0.60),
                (-18, 39.5, 0.50), (3, 40, 0.29), (22, 41, 0)]
        parts.append(loft("sepal", rows, 6, sepal))
    return parts


# 茎叶共用生长曲线。小花的茎以中点为原点，郁金香以地面为原点。
def stem_axis(t, tulip):
    bow = math.sin(math.pi * t)
    if tulip:
        return Vector((2.5 - 4.5 * bow - 2 * t, 2.5 * bow, 220 * t))
    return Vector((15 * t - 10 * bow, 8 * bow, 340 * t - 170))


def stem(tulip=False):
    def section(t, c, s):
        radius = (11.5 if tulip else 12.5) * (1 - 0.26 * t)
        center = stem_axis(t, tulip)
        return center + radius * Vector((c, s, 0)), 0.79 + 0.16 * t

    # 两端各留一圈水平的边，端点高度不受弯曲影响。
    rows = [0, 0, 0.04, 0.2, 0.4, 0.6, 0.8, 0.96, 1, 1]
    return loft("Cylinder" if tulip else "stem", rows, 10, section)


def leaf(root, angle, reach, height, width, twist, tulip=False):
    out = Vector((math.cos(angle), math.sin(angle), 0))
    side = Vector((-out.y, out.x, 0))
    up = Vector((0, 0, 1))
    bend = 0.16 if tulip else 0.26
    n = 13 if tulip else 10

    def section(i, c, v):
        t = i / n
        u = c * (0.61 + 0.39 * c * c)
        r = reach * t * (0.90 + 0.10 * t)
        z = height * t * (1 + bend * (1 - t * t))
        sway = width * twist * t * (0.42 - 0.79 * t)
        center = root + r * out + z * up + sway * side
        dr = reach * (0.90 + 0.20 * t)
        dz = height * (1 + bend * (1 - 3 * t * t))
        normal = (dr * up - dz * out).normalized()
        # 绕切线扭转，保持宽度和叶脊厚度。
        a = twist * t * (1.55 - 0.55 * t)
        across = side * math.cos(a) + normal * math.sin(a)
        lift = normal * math.cos(a) - side * math.sin(a)
        size = math.sin(math.pi * t) ** (0.94 if tulip else 0.65)
        w = width * 0.5 * size
        rib = (1 - abs(u)) ** 8
        co = center + w * (u * across + (0.40 * u * u + 0.13 * v + 0.137 * rib) * lift)
        tone = 0.76 + 0.145 * t + size * (0.17 * rib + 0.116 * u * u)
        return co, tone

    return loft("leaf", range(n + 1), 12, section)


# ---------------------------------------------------------------- 郁金香
def tulip_petal(i):
    # 三片外瓣和三片内瓣交替。截面沿杯壁绕弧，瓣缘向内扣，花口再外翻。
    # 高度、半径、包角的一半、半厚、边缘下落量
    profile = [
        (175, 5, 0, 0, 0), (179, 34, 48, 4.5, 0), (189, 57, 48, 6, 2),
        (204, 72, 48, 7, 5), (222, 80, 47, 7, 9), (241, 81, 45, 7, 13),
        (258, 77, 42, 6, 16), (271, 74, 37, 5, 18), (279, 75, 30, 4, 15),
        (284, 78, 18, 3, 6), (286, 79, 0, 0, 0),
    ]
    inner = i % 2
    offset = i * math.pi / 3
    tip = (-2, 1, -4, -1, -3, 0)[i]

    def section(row, c, v):
        z, r, span, depth, drop = row
        t = (z - 175) / 111
        u = c * (0.57 + 0.43 * c * c)
        arc = math.radians(span) * u
        a = offset + arc + 0.135 * t * t
        r *= 1 - inner * (0.175 + 0.046 * t * t)
        r -= 0.17 * r * arc * arc + depth * v
        z += tip * t * t - drop * (u * u + 0.15 * u) + depth * v * max(0, 1 - 3 * t)
        z += inner * 4 * (1 - t)
        tone = 0.87 + 0.14 * t * t - 0.04 * inner - 0.078 * arc * arc
        return (r * math.cos(a), r * math.sin(a), z), tone

    return loft("petal", profile, 12, section)


def tulip_base():
    # 盖住茎顶（z=220），俯看时花心深处仍是花色。
    profile = [(175, 0), (182, 34), (201, 57), (207, 28), (227, 13), (225, 0)]

    def section(row, c, s):
        z, r = row
        if z == 227:
            lobe = math.cos(3 * math.atan2(s, c))
            r += 3 * lobe
            z += 2 * lobe
        return (r * c, r * s, z), 0.98 if z > 220 else 0.80

    return loft("base", profile, 12, section)


# 每个部件单独烘焙。两片小叶随茎一起导出，郁金香叶单独导出。
reset()
ship("fl_petal", [meadow_petal()], 0.08)
reset()
ship("fl_heart", heart(), 0.10)
reset()
ship("fl_bud", bud(), 0.08)
reset()
ship("fl_stem", [
    stem(),
    leaf(stem_axis(90 / 340, False), 0.30, 95, 81, 56, 0.40),
    leaf(stem_axis(0.5, False), 3.40, 89, 80, 56, -0.50),
], 0.07)
reset()
ship("tu_cup", [tulip_petal(i) for i in range(6)] + [tulip_base()], 0.095)
reset()
ship("tu_stem", [stem(tulip=True)], 0.08)
reset()
root = stem_axis(0, True)
ship("tu_leaf", [
    leaf(root, 0.16, 92, 154, 65, 1.02, tulip=True),
    leaf(root, 3.28, 115, 188, 67, -0.54, tulip=True),
], 0.10)

# ---------------------------------------------------------------- 草丛：长短草叶交错，外圈的叶尖向下弯
reset()
verts, faces, normals, tones = [], [], [], []

def grass_leaf(angle, root, reach, height, width, bend, twist, cup):
    a = math.radians(angle)
    out = Vector((math.cos(a), math.sin(a), 0))
    side = Vector((-out.y, out.x, 0))
    up = Vector((0, 0, 1))
    sway = 0.22 * height * twist
    # 五个浅槽截面和一个尖端，每片草叶 18 个三角形。
    for t, size in ((0, 0.69), (0.28, 1.0), (0.53, 0.86), (0.76, 0.56), (0.95, 0.24), (1, 0)):
        r = root + (reach - root) * t * (0.30 + 0.70 * t)
        z = height * t * (1 + bend * (1 - t * t))
        center = r * out + z * up + sway * t * t * side
        # 截面沿曲线的切向旋转，根部贴地。bend 大于 0.5 时叶尖下垂。
        dr = (reach - root) * (0.30 + 1.40 * t)
        dz = height * (1 + bend * (1 - 3 * t * t))
        tangent = (dr * out + dz * up + 2 * sway * t * side).normalized() if t else up
        normal = tangent.cross(side).normalized()
        lateral = normal.cross(tangent)
        c, s = math.cos(twist * t), math.sin(twist * t)
        across = lateral * c + normal * s
        lift = normal * c - lateral * s
        start = len(verts)
        # 截面只用两段，用抛物线的法线柔化中脊，靠近尖端时渐渐展开。
        for u in ((-1, 0, 1) if size else (0,)):
            verts.append(center + width * size * (0.5 * u * across + cup * size * u * u * lift))
            tones.append(1 - 0.055 * size * abs(u))
            normals.append((lift - 4 * cup * size * u * across).normalized())
        if not size:
            faces.extend(((start - 3, start, start - 2), (start - 2, start, start - 1)))
        elif t:
            for j in (start, start + 1):
                faces.append((j - 3, j, j + 1, j - 2))

# 方位、根部半径、伸展半径、高、宽、弯曲、扭转、卷边
grass_leaf(110, 0.023, 0.095, 0.248, 0.039, 0.40,  0.56, 0.14)
grass_leaf( 33, 0.024, 0.114, 0.207, 0.039, 0.36,  0.42, 0.14)
grass_leaf(255, 0.023, 0.066, 0.223, 0.036, 0.29,  0.60, 0.13)
grass_leaf(182, 0.023, 0.084, 0.143, 0.032, 0.34, -0.40, 0.14)
grass_leaf(323, 0.023, 0.068, 0.159, 0.033, 0.21, -0.28, 0.12)
grass_leaf( 10, 0.042, 0.155, 0.124, 0.037, 0.91,  0.49, 0.12)
grass_leaf( 67, 0.042, 0.145, 0.139, 0.037, 0.66,  0.20, 0.13)
grass_leaf(146, 0.043, 0.141, 0.172, 0.040, 0.57,  0.41, 0.14)
grass_leaf(189, 0.043, 0.150, 0.097, 0.035, 0.96,  0.47, 0.14)
grass_leaf(231, 0.042, 0.136, 0.162, 0.039, 0.39,  0.48, 0.12)
grass_leaf(281, 0.041, 0.137, 0.097, 0.035, 0.81, -0.42, 0.12)
grass_leaf(332, 0.040, 0.143, 0.156, 0.039, 0.61, -0.54, 0.13)

o = mesh_from(verts, faces, "grass_tuft")
smooth_all(o)
o.data.normals_split_custom_set_from_vertices(normals)
col = o.data.color_attributes.new("Col", 'FLOAT_COLOR', 'POINT')
for point, tone in zip(col.data, tones):
    point.color = (tone ** 2.2,) * 3 + (1,)
o.data.color_attributes.active_color = col
ship("grass_tuft", [o], 0.11)
