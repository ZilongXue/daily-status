# 毛绒小恐龙。按游戏坐标缝合各圈，最后统一转成 Blender 坐标。
import os
from math import sin, cos, sqrt, pi, tau
from pathlib import Path

import bpy
import bmesh
import numpy as np
from mathutils import Vector, Euler
from mathutils.bvhtree import BVHTree

exec(Path(__file__).with_name("common.py").read_text())
scene = reset()
scene.render.fps = 30
scene.frame_start = 0
preview_dir = Path("/tmp/astra_dino")
STRIDE = .60
STANCE = 16 / 30
SIDES = (-1, 1)


def blender(p):
    x, y, z = p
    return Vector((x, -z, y))


def color(hexcode):
    return Vector((((hexcode >> i & 255) / 255 + .055) / 1.055) ** 2.4 for i in (16, 8, 0))


def smooth(a, b, t):
    u = min(1., max(0., (t - a) / (b - a)))
    return u * u * (3 - 2 * u)


BACK, FRONT = color(0xb3cb7f), color(0xd8e99f)
FELT, TAIL = color(0x507d43), color(0xbed382)
points, colors, weights, faces = [], [], [], []
seams = set()
relax = {}


def point(p, c, w, softness=0):
    i = len(points)
    points.append(Vector(p))
    colors.append(c)
    weights.append(w)
    if softness:
        relax[i] = softness
    return i


def seam(row, closed=False):
    for a, b in zip(row, row[1:] + row[:int(closed)]):
        seams.add(tuple(sorted((a, b))))


def sew(rows, holes=()):
    # 在布片上留出肩窝、腿根等开口，边界顶点由相邻布片共享
    n = len(rows[0])
    for j, (a, b) in enumerate(zip(rows, rows[1:])):
        for i in range(n):
            if any(l <= i < r and lo <= j < hi for l, r, lo, hi in holes):
                continue
            k = (i + 1) % n
            faces.append((a[i], a[k], b[k], b[i]))


def socket(rows, box, direction=1):
    l, r, lo, hi = box
    mid = (l + r) // 2
    edge = ([(i, hi) for i in range(mid, r)] + [(r, j) for j in range(hi, lo, -1)]
            + [(i, lo) for i in range(r, l, -1)] + [(l, j) for j in range(lo, hi)]
            + [(i, hi) for i in range(l, mid)])
    rim = [rows[j][direction * i] for i, j in edge]
    seam(rim, True)
    for i in rim:
        relax[i] = .5
    return rim


def cap(row, center):
    for i, v in enumerate(row):
        faces.append((row[i-1], v, center))


def split(rows, positions, end=None):
    for i in positions:
        seam([r[i] for r in rows] + ([] if end is None else [end]))


def taper(t):
    return 1 - .085 * t - .032 * t * t


def torso_weights(y):
    head = smooth(.48, .815, y)
    hips = 1 - smooth(.19, .48, y)
    return dict(head=head, chest=1-head-hips, hips=hips)


def limb_weights(bone, w, y):
    return {**{k: v * (1-w) for k, v in torso_weights(y).items()}, bone: w}


# 上下梨形共用领口。眼、牙及白肚皮下保持原来的截面。
N = 56
levels = [.025, .033, .046, .062, .081, .104, .13, .16, .193, .23, .27, .31,
          .35, .39, .43, .47, .51, .546, .58, .61, .632, .65, .666, .68, .692]
levels += [1 + .47 * sin(-.68 + i * (pi/2 + .68) / 22) for i in range(22)]
body = []
for y in levels:
    t, q = (y-.436)/.414, (y-1)/.47
    b = taper(t) * sqrt(max(0, 1-t*t))
    h = taper(q) * sqrt(max(0, 1-q*q))
    f = smooth(.65, .715, y)
    # 领口用圆弧过渡
    rounding = .012 * 4 * f * (1-f)
    rx = .544*b*(1-f) + .5*h*f + rounding
    rz = .492*b*(1-f) + .47*h*f + rounding
    row = []
    for i in range(N):
        a = tau*i/N
        x, z = rx*sin(a), .01*f + rz*cos(a)
        shade = BACK.lerp(FRONT, .5 + .5*cos(a)*(b*(1-f)+h*f))
        # 后腰向上收，给脚跟留出空间
        waist = .069*(1-smooth(.034, .24, y))*(1-smooth(.11, .235, z))
        lift = waist + .034*smooth(.06, .18, abs(x))*(1-smooth(.06, .25, y))*(1-smooth(.11, .25, z))
        row.append(point((x, y+lift, z), shade, torso_weights(y)))
    body.append(row)
bottom = point((0, .091, 0), BACK.lerp(FRONT, .5), {'hips': 1})
crown = point((0, 1.47, .01), BACK.lerp(FRONT, .5), {'head': 1})
cap(body[0], bottom)
cap(body[-1], crown)
shoulder, hip, rump = (7, 15, 11, 18), (6, 14, 1, 7), (24, 32, 4, 12)
holes = [rump, shoulder, hip]
holes += [(N-r, N-l, lo, hi) for l, r, lo, hi in (shoulder, hip)]
sew(body, holes)
seam(body[23], True)
split(body[:24], (17, -17), None)
seam([body[0][17], bottom, body[0][-17]])
split(body[23:], (16, -16), crown)


def mitten(index, s):
    # 截面由肩部逐渐向下翻，手心朝前；腕部微收
    rows = [socket(body, shoulder, s)]
    n = len(rows[0])
    bone = f'arm_{index}'
    for row in body:
        for i in row:
            x, y, z = points[i]
            d = ((x*s-.49)/.19)**2 + ((y-.444)/.23)**2 + ((z-.17)/.29)**2
            if d < 1.4:
                weights[i] = limb_weights(bone, .30*(1-smooth(.14, 1.4, d)), y)
    # 距中轴、高度、方位角、半宽、半高、外倾、手臂权重
    profile = [
        (.523, .434, 1.19, .172, .121, .16, .30),
        (.542, .431, 1.16, .147, .105, .34, .46),
        (.556, .428, 1.14, .124, .093, .58, .64),
        (.571, .421, 1.12, .114, .081, .87, .79),
        (.585, .405, 1.11, .115, .079, 1.12, .92),
        (.596, .383, 1.10, .122, .084, 1.32, .97),
        (.604, .36, 1.09, .125, .09, 1.47, 1),
        (.611, .335, 1.08, .125, .096, 1.58, 1),
        (.615, .31, 1.07, .119, .098, 1.67, 1),
        (.617, .286, 1.06, .108, .091, 1.70, 1),
        (.617, .265, 1.05, .09, .08, 1.71, 1),
        (.616, .248, 1.05, .066, .06, 1.72, 1),
        (.615, .237, 1.05, .036, .033, 1.73, 1)]
    for j, (d, y, angle, w, h, tilt, weight) in enumerate(profile):
        row = []
        for k in range(n):
            a = tau*k/n
            d1 = d + .019*smooth(0, 6, j)
            r, u = d1 + h*cos(a)*sin(tilt), w*sin(a)
            w_arm = weight - (.09*cos(a)+.055*sin(a))*sin(pi*weight)
            p = (s*(r*sin(angle)+u*cos(angle)), y+h*cos(a)*cos(tilt), r*cos(angle)-u*sin(angle))
            tint = BACK.lerp(FRONT, .62 - .27*sin(a))
            row.append(point(p, tint, limb_weights(bone, w_arm, p[1]), .38 if j < 5 else .14))
        rows.append(row)
    end = point((s*.549, .226, .315), BACK.lerp(FRONT, .73), {bone: 1})
    opening = (20, 25, 5, 10)
    sew(rows, [opening])
    cap(rows[-1], end)
    split(rows, (7, 16), end)
    # 拇指从掌心的开口长出
    thumb = [socket(rows, opening)]
    for j, (x, y, z, w, h) in enumerate([
            (.473, .345, .389, .052, .064), (.469, .343, .403, .051, .061),
            (.467, .34, .422, .048, .055), (.466, .338, .438, .04, .044),
            (.466, .337, .45, .025, .027)]):
        row = []
        for k in range(len(thumb[0])):
            a = tau*k/len(thumb[0])
            p = (s*(x+.009+w*sin(a)), y-h*cos(a), z+.012*sin(a))
            row.append(point(p, color(0xd1e59b), {bone: 1}, .36))
        thumb.append(row)
    end = point((s*.466, .337, .456), color(0xd1e59b), {bone: 1})
    sew(thumb)
    cap(thumb[-1], end)
    split(thumb, (0, 10), end)


def foot(index, s):
    bone = f'foot_{index}'
    rows = [socket(body, hip, s)]
    n = len(rows[0])
    # 后跟向臀部渐隐，腹贴下不跟脚走
    for row in body[:11]:
        for i in row:
            x, y, z = points[i]
            d = ((s*x-.24)/.29)**2 + ((z-.105)/.24)**2
            if d < 1 and s*x > .04:
                w = .36*(1-smooth(.08, 1, d))*smooth(.04, .14, s*x)
                weights[i] = limb_weights(bone, w, y)
    # 脚背从腹底向前探，脚底压扁，留一圈蜂蜜色滚边
    for j, (z, y, w, length, slope, weight) in enumerate([
            (.167, .102, .136, .133, .023, .10),
            (.194, .098, .132, .134, .016, .26),
            (.222, .099, .137, .145, .015, .46),
            (.247, .102, .146, .164, .021, .68),
            (.267, .103, .157, .185, .024, .86),
            (.278, .092, .166, .201, .02, .97),
            (.282, .069, .17, .211, .01, 1),
            (.282, .05, .164, .204, .003, 1),
            (.282, .037, .149, .185, 0, 1),
            (.282, .031, .131, .163, 0, 1),
            (.282, .027, .126, .157, 0, 1),
            (.282, .021, .124, .154, 0, 1),
            (.282, .013, .12, .149, 0, 1),
            (.282, .005, .107, .132, 0, 1),
            (.282, .001, .082, .102, 0, 1),
            (.282, 0, .051, .064, 0, 1)]):
        row = []
        for i in range(n):
            a = tau*(i+3)/n
            u, v = w*sin(a), length*cos(a) + z - .24
            p = (s*(.22+u*cos(.12)+v*sin(.12)), y+slope*cos(a), .24+v*cos(.12)-u*sin(.12))
            # 内脚背绕开梨形腹底
            inner = smooth(13, 18, i)*(1-smooth(21, 25, i))
            drop = [.044, .041, .04, .039, .035, .026, .012, .004][j] if j < 8 else 0.
            inset = smooth(11, 16, i)*(1-smooth(20, 24, i))
            bias = [.074, .062, .047, .032, .018, .009, .003][j] if j < 7 else 0
            arch = .023*(1-smooth(0, 3, j))*smooth(7, 13, i)*(1-smooth(17, 20, i))
            heel = .012*smooth(1, 4, j)*(1-smooth(4, 7, j))*smooth(8, 12, i)*(1-smooth(16, 19, i))
            p = (p[0]+s*inset*bias, p[1]-inner*drop+arch-heel, p[2])
            tint = BACK.lerp(FRONT, .5+.5*cos(a))
            if j >= 9:
                tint = color(0xa6b66a if j == 9 else 0xeac583 if j <= 11 else 0xffedbc)
            blend = weight + .21*(1-smooth(0, 5, j))
            row.append(point(p, tint, limb_weights(bone, blend, p[1]), .44 if j < 6 else 0))
        rows.append(row)
    end = point((s*.225, 0, .282), color(0xffedbc), {bone: 1})
    sew(rows)
    cap(rows[-1], end)
    seam(rows[10], True)
    split(rows[:11], (18,))


def tail_weights(z):
    a, b, c = smooth(.36, .542, -z), smooth(.51, .68, -z), smooth(.655, .792, -z)
    return {'hips': 1-a, 'tail_1': a-b, 'tail_2': b-c, 'tail_3': c}


def tail_shape(t):
    return .158-.059*t+.064*t*t, (.94-.5*t)*sqrt(1-t*t), -.526-.277*t


def tail():
    rows = [socket(body, rump)]
    for i in range(16):
        t = sin(-.25 + (pi/2+.25)*i/16)
        y, r, z = tail_shape(t)
        row = []
        for k in range(len(rows[0])):
            a = tau*k/len(rows[0])
            p = (-.17*r*sin(a), y+.154*r*cos(a), z-.048*cos(a)*max(0, 1-i/4))
            tint = TAIL * (.92 + .14*t)
            row.append(point(p, tint, tail_weights(p[2]), .54 if i < 4 else .1))
        rows.append(row)
    end = point((0, .163, -.803), TAIL*1.06, {'tail_3': 1})
    sew(rows)
    cap(rows[-1], end)
    split(rows, (9, -9), end)


for index, s in enumerate(SIDES):
    mitten(index, s)
    foot(index, s)
tail()


# 软毡片的极轴沿厚度方向，边缘比中心略深
def plate(y, z, size, w):
    rows = []
    for j in range(1, 9):
        a = pi*j/9
        x, r = size*.48*cos(a)*(1.26-.26*cos(a)**2), size*sin(a)
        row = []
        for i in range(16):
            b = tau*i/16
            row.append(point((x, y+r*cos(b), z+r*sin(b)), FELT*(.7+.42*abs(cos(a))), w))
        rows.append(row)
    sew(rows)
    seam(rows[3], True)
    for s, row in [(1, rows[0]), (-1, rows[-1])]:
        cap(row, point((s*.48*size, y, z), FELT*1.12, w))


for angle, size in [(-.09, .064), (.22, .076), (.56, .081), (.9, .081),
                    (1.23, .078), (1.54, .074), (1.82, .068)]:
    q = cos(angle)
    plate(1+.479*q, .01-(.47*taper(q)+.009)*sin(angle), size, {'head': 1})
for y, size in [(.492, .065), (.369, .06)]:
    q = (y-.436)/.414
    plate(y, -.492*taper(q)*sqrt(1-q*q)-.008, size, torso_weights(y))
for t, size in [(.12, .052), (.46, .044), (.76, .035)]:
    y, r, z = tail_shape(t)
    plate(y+.154*r+.005, z, size, tail_weights(z))


def make_skin():
    # 只松弛接缝附近的网格
    links = [set() for _ in points]
    for f in faces:
        for a, b in zip(f, f[1:]+f[:1]):
            links[a].add(b)
            links[b].add(a)
    for _ in range(5):
        nxt = points.copy()
        for i, k in relax.items():
            if not links[i]:
                continue
            avg = sum((points[j] for j in links[i]), Vector())/len(links[i])
            nxt[i] = points[i].lerp(avg, k)
        points[:] = nxt
    # 肩顶多随上臂转动，腋下留给胸骨
    for (x, y, z), w in zip(points, weights):
        bone = 'arm_0' if x < 0 else 'arm_1'
        a = w.get(bone, 0)
        if 0 < a < 1:
            gain = min(1-a, max(-a, sin(pi*a)*(.10+1.8*(y-.44))))
            for key in w:
                if key != bone:
                    w[key] *= 1-gain/(1-a)
            w[bone] += gain
    used = [i for i, neighbors in enumerate(links) if neighbors]
    ids = {old: new for new, old in enumerate(used)}
    data = bpy.data.meshes.new('skin')
    data.from_pydata([blender(points[i]) for i in used], [], [[ids[j] for j in f] for f in faces])
    for e in data.edges:
        e.use_seam = tuple(sorted(used[v] for v in e.vertices)) in seams
    bm = bmesh.new()
    bm.from_mesh(data)
    assert all(e.is_manifold for e in bm.edges)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    print('Volume', bm.calc_volume(signed=True))
    bm.to_mesh(data)
    bm.free()
    data.update()
    obj = bpy.data.objects.new('skin', data)
    scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.shade_smooth()
    for j, i in enumerate(used):
        for bone, w in weights[i].items():
            if w > 0:
                group = obj.vertex_groups.get(bone) or obj.vertex_groups.new(name=bone)
                group.add([j], w, 'REPLACE')
    # 余弦半球采样，远处遮挡逐渐淡出
    tree = BVHTree.FromPolygons([v.co for v in data.vertices], [p.vertices for p in data.polygons])
    rays = []
    for k in range(96):
        r = sqrt((k+.5)/96)
        rays.append(Vector((r*cos(k*GOLD), r*sin(k*GOLD), sqrt(1-r*r))))
    ao = []
    for v in data.vertices:
        rot = v.normal.to_track_quat('Z', 'Y')
        origin = v.co + .0005*v.normal
        blocked = 0
        for ray in rays:
            d = tree.ray_cast(origin, rot @ ray, .38)[3]
            if d is not None:
                blocked += 1-smooth(.02, .38, d)
        ao.append(1-.45*blocked/len(rays))
    col = data.color_attributes.new("Col", 'FLOAT_COLOR', 'POINT')
    for j, i in enumerate(used):
        a = .55*ao[j] + .45*sum(ao[ids[v]] for v in links[i])/len(links[i])
        col.data[j].color = (*colors[i]*a, 1.)
    data.color_attributes.active_color = col
    print("Triangles", sum(len(p.vertices)-2 for p in data.polygons))
    return obj


def unwrap(data):
    # 展开与导出采用相同对角线，避免脚弓内侧翻面
    bm = bmesh.new()
    bm.from_mesh(data)
    bmesh.ops.triangulate(bm, faces=bm.faces[:], quad_method="BEAUTY")
    bm.to_mesh(data)
    bm.free()
    data.update()
    # 分片展开，按实际面积调节密度，用纵向投影统一绒毛方向
    data.uv_layers.new(name='Fur')
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.unwrap(method='MINIMUM_STRETCH', iterations=20, no_flip=True, margin=.002)
    bpy.ops.object.mode_set(mode='OBJECT')
    uv = data.uv_layers.active.data
    parents = list(range(len(data.polygons)))

    def root(i):
        while parents[i] != i:
            i = parents[i]
        return i

    shared = {}
    for poly in data.polygons:
        for l in poly.loop_indices:
            e = data.loops[l].edge_index
            if not data.edges[e].use_seam:
                parents[root(poly.index)] = root(shared.setdefault(e, poly.index))
    islands = {}
    for poly in data.polygons:
        islands.setdefault(root(poly.index), []).append(poly)
    for polys in islands.values():
        loops = [l for p in polys for l in p.loop_indices]
        xy = np.array([uv[l].uv for l in loops])
        xyz = np.array([data.vertices[data.loops[l].vertex_index].co for l in loops])
        xy -= xy.mean(axis=0)
        xyz -= xyz.mean(axis=0)
        dv = xy.T @ xyz[:, 2]
        if np.ptp(xyz[:, 2]) < .45*np.ptp(xyz[:, 1]):
            dv = xy.T @ xyz[:, 1]
        dv /= np.linalg.norm(dv)
        area = sum(p.area for p in polys)
        m = 0
        for p in polys:
            q = [uv[l].uv for l in p.loop_indices]
            m += abs(sum(x.cross(y) for x, y in zip(q, q[1:]+q[:1])))*.5
        xy = xy @ np.array([[dv[1], dv[0]], [-dv[0], dv[1]]]) * (sqrt(area/m)/.55)
        for l, pair in zip(loops, xy):
            uv[l].uv = pair
    print('UV islands', len(islands))


# 骨头局部坐标直接对应游戏的 XYZ
def rig_skin(obj):
    arm = bpy.data.armatures.new('dino')
    rig = bpy.data.objects.new('dino', arm)
    scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')

    def bone(name, p, parent=None):
        b = arm.edit_bones.new(name)
        b.head = blender(p)
        b.tail = b.head + Vector((0, 0, .1))
        if parent:
            b.parent = arm.edit_bones[parent]

    bone('hips', (0, .3, 0))
    bone('chest', (0, .44, 0), 'hips')
    bone('head', (0, .95, 0), 'chest')
    for i, s in enumerate(SIDES):
        bone(f'arm_{i}', (.44*s, .5, .1), 'chest')
        bone(f'foot_{i}', (.22*s, .07, .24))
    bone('tail_1', (0, .2, -.36), 'hips')
    bone('tail_2', (0, .15, -.555), 'tail_1')
    bone('tail_3', (0, .143, -.687), 'tail_2')
    bpy.ops.object.mode_set(mode='OBJECT')
    obj.parent = rig
    obj.modifiers.new('skin', 'ARMATURE').object = rig
    return rig


def pose(name, rot=(0, 0, 0), loc=(0, 0, 0)):
    b = rig.pose.bones[name]
    b.rotation_quaternion = Euler(rot, 'ZYX').to_quaternion()
    b.location = loc


def motion(clip, t):
    a = tau*t
    for b in rig.pose.bones:
        pose(b.name)
    if clip == 'idle':
        breath, sway = sin(2*a-.45), sin(a)
        pose('hips', (0, .012*sway, -.01*sway), (.009*sway, 0, 0))
        pose('chest', (-.013*breath, -.009*sway, .007*sway), (0, .005*breath, .003*breath))
        pose('head', (.021*breath, .034*sin(a-.4), .012*sin(a-.9)))
        for i, s in enumerate(SIDES):
            pose(f'arm_{i}', (-.018*breath, 0, s*.016*breath))
        for i in range(1, 4):
            pose(f'tail_{i}', (.035*sin(2*a-.5*i), .098*sin(a-.55*i), 0))
    elif clip == 'walk':
        sway, bob = sin(a), -cos(2*a-.52)
        pose('hips', (0, .078*cos(a), .062*sway), (-.04*sway, .007+.018*(1+bob), 0))
        pose('chest', (-.035+.022*sin(2*a), -.147*cos(a-.22), -.033*sway))
        pose('head', (.036-.02*sin(2*a-.23), .053*cos(a-.42), -.022*sway))
        for i in range(1, 4):
            pose(f'tail_{i}', (.062*sin(2*a-.49*i), .115*sin(a-.52*i), 0))
        for i, s in enumerate(SIDES):
            u = (t+.5*i) % 1
            phase = tau*u
            pose(f'arm_{i}', (.39*cos(phase-.21)-.045, 0, s*(.057+.06*sin(phase))))
            # 着地段匀速向后，离地段用抬脚、滚趾和摆动衔接
            dz = STRIDE*(STANCE/2-u)
            lift = pitch = 0.
            if u > STANCE:
                r = (u-STANCE)/(1-STANCE)
                dz += STRIDE*smooth(0, 1, r)
                pitch = .24*sin(tau*r)*sin(pi*r)
                lift = .045*sin(pi*r)**2 + .154*max(0, pitch)
            pose(f'foot_{i}', (pitch, 0, 0), (.045*s*lift/.1, lift, dz))
    elif clip.startswith('wave'):
        pose('arm_1', (0, 0, 2.4))
    elif clip == 'ride':
        for i, s in enumerate(SIDES):
            pose(f'foot_{i}', (.5, 0, s*.55), (.25*s, -.12, -.11))
            pose(f'arm_{i}', (-.6, 0, 0))
        pose('tail_1', (-.35, 0, 0))
    elif clip == 'reach':
        pose('head', (.35, .8, .2))
        pose('arm_1', (-1.3, 0, 0))
        pose('tail_1', (0, .35, 0))


def actions():
    rig.animation_data_create()
    for name, frames in [('idle', 120), ('walk', 30)]:
        action = bpy.data.actions.new(name)
        action.use_fake_user = True
        rig.animation_data.action = action
        for frame in range(frames+1):
            motion(name, frame/frames)
            for b in rig.pose.bones:
                b.keyframe_insert('rotation_quaternion', frame=frame)
                b.keyframe_insert('location', frame=frame)
        rig.animation_data.action = None
    motion('rest', 0)
    scene.frame_set(0)
    print('Stride', STRIDE)


def render_previews(obj):
    preview_dir.mkdir(parents=True, exist_ok=True)
    scene.render.resolution_x = scene.render.resolution_y = 440
    scene.render.resolution_percentage = 100
    scene.cycles.samples = 8
    scene.cycles.max_bounces = 2
    scene.cycles.use_denoising = True
    scene.view_settings.view_transform = 'Standard'
    scene.world = bpy.data.worlds.new("sky")
    scene.world.color = (.68, .76, .81)
    scene.render.film_transparent = True
    mat = bpy.data.materials.new("cloth")
    mat.use_nodes = True
    nt = mat.node_tree
    cloth = nt.nodes.new("ShaderNodeBsdfDiffuse")
    col = nt.nodes.new("ShaderNodeVertexColor")
    col.layer_name = "Col"
    nt.links.new(col.outputs[0], cloth.inputs[0])
    nt.links.new(cloth.outputs[0], nt.nodes['Material Output'].inputs[0])
    obj.data.materials.append(mat)
    bpy.ops.object.camera_add()
    cam = scene.camera = bpy.context.object
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = 1.93
    for pos, power, size in [((-3, -4, 5), 420, 4), ((2, 3, 4), 330, 3)]:
        bpy.ops.object.light_add(type='AREA', location=pos)
        light = bpy.context.object
        light.data.energy = power
        light.data.shape = 'DISK'
        light.data.size = size
        light.rotation_euler = (-light.location).to_track_quat('-Z', 'Y').to_euler()
    views = [('front', 0, .11), ('three', .76, .2), ('side', pi/2, .12), ('back', pi, .24),
             ('wave', .32, .04), ('wave_side', 1.45, .05), ('ride', .57, -.05), ('reach', 1.09, .1), ('sole', .25, -1.24)]
    views += [(f'walk{i}', 1.06, .1) for i in (0, 7, 15, 22)]
    for view, angle, elevation in views:
        motion('walk' if view.startswith('walk') else view, int(view[4:])/30 if view.startswith('walk') else 0)
        direction = Vector((sin(angle), -cos(angle), elevation))
        cam.location = Vector((0, .074, .725 if view != 'ride' else .64)) + direction*4
        cam.rotation_euler = (-direction).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = str(preview_dir / (view+'.png'))
        bpy.ops.render.render(write_still=True)


skin = make_skin()
unwrap(skin.data)
rig = rig_skin(skin)
actions()
bpy.ops.export_scene.gltf(filepath=str(Path(OUT)/'char_dino.glb'), export_format='GLB',
                          export_materials='NONE', export_vertex_color='ACTIVE',
                          export_yup=True, export_animation_mode='ACTIONS',
                          export_optimize_animation_keep_anim_armature=False)
if os.getenv("DINO_PREVIEW"):
    render_previews(skin)
