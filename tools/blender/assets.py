# Blender 脚本：生成小岛的树 / 灌木 / 石头（顶点色 = 底色 × 烘焙 AO），导出 glb
import bpy, bmesh, math, random, sys
from mathutils import Vector, noise
from mathutils.bvhtree import BVHTree
OUT = sys.argv[-1]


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


def mesh(name, verts, faces):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.shade_smooth()
    me.update()
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    return o


def loft(name, rings, bottom, top):
    # All rings run counterclockwise from above. Keep the origin at ground level.
    sides = len(rings[0])
    verts = [v for ring in rings for v in ring]
    end = len(verts)
    verts.extend((bottom, top))
    faces = []
    for j in range(sides):
        k = (j + 1) % sides
        faces.append((end, k, j))
        for i in range(0, end - sides, sides):
            faces.append((i + j, i + k, i + sides + k, i + sides + j))
        faces.append((end - sides + j, end - sides + k, end + 1))
    return mesh(name, verts, faces)


def simplify(o, triangles):
    m = o.modifiers.new("Simplify", 'DECIMATE')
    m.ratio = min(1, triangles / len(o.data.loop_triangles))
    apply(o, m)
    o.data.shade_smooth()
    o.data.update()


def smoothstep(x):
    x = min(1.0, max(0.0, x))
    return x * x * (3 - 2 * x)


def palette(*swatches):
    return [Vector(((rgb >> 16) / 255, (rgb >> 8 & 255) / 255, (rgb & 255) / 255))
            for rgb in swatches]


def gradient(colors, value):
    x = max(0, min(1, value)) * (len(colors) - 1)
    i = min(int(x), len(colors) - 2)
    return colors[i].lerp(colors[i + 1], x - i)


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
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f"{OUT}/{name}.glb", export_format='GLB', use_selection=True, export_vertex_color='ACTIVE', export_normals=True, export_texcoords=False, export_materials='NONE')
    print("EXPORT", name, tris)

SUN = Vector((0.5, -0.6, 0.8)).normalized()  # 游戏里太阳的方向（Blender 坐标）

# ---------------- foliage
# Shadow, body, sunlit green and warm tips. The peach uses this same ramp in gray.
MEADOW = palette(0x195548, 0x2D7948, 0x62AB45, 0xACD65A)
SPRING = palette(0x265948, 0x437F3C, 0x80B13D, 0xC0D960)
JADE = palette(0x154B47, 0x24774D, 0x48A456, 0x8DCE60)
PEACH = palette(0x6B6B6B, 0x8D8D8D, 0xB2B2B2, 0xDADADA)
FIR = palette(0x12423D, 0x18624A, 0x329357, 0x79C95C)


def sprigs(surface, center, length, sites):
    # A few pairs of small folded leaves, hugging the actual triangulated surface.
    verts, faces = [], []
    for a, height, tilt in sites:
        out = Vector((math.cos(a), math.sin(a), height)).normalized()
        right = Vector((-math.sin(a), math.cos(a), 0))
        down = right.cross(out)
        base = surface.ray_cast(center, out)[0]
        for spread, scale in [(-0.58, 1.0), (0.58, 0.77)]:
            b = tilt + spread
            along = down * math.cos(b) + right * math.sin(b)
            across = out.cross(along)
            start = len(verts)
            size = length * scale * (0.96 + 0.14 * math.cos(4 * a + tilt))
            for x, y, lift in [(0, 0, -0.012), (0.34, -0.21, 0.04), (0.64, -0.20, 0.05),
                               (1, 0, 0.08), (0.64, 0.20, 0.05), (0.34, 0.21, 0.04),
                               (0.50, 0, 0.075)]:
                p = base + size * (along * x + across * y)
                q = surface.ray_cast(center, p - center)[0]
                verts.append(q + out * (length * lift))
            for i in range(6):
                faces.append((start + i, start + (i + 1) % 6, start + 6))
    return mesh("sprigs", verts, faces)


def puff(center, radii, angle, triangles, grounded):
    # A broad off-centre crown and four low shoulders. Fade the lobes into
    # one another on the unit sphere, before stretching the whole cluster.
    lobes = [
        (Vector((0.24, -0.12, 1)).normalized(), 0.25),
        (Vector((1, 0.05, -0.16)).normalized(), 0.28),
        (Vector((-0.14, 1, 0.12)).normalized(), 0.20),
        (Vector((-1, -0.12, 0.02)).normalized(), 0.28),
        (Vector((0.04, -1, -0.27)).normalized(), 0.24),
    ]
    c, s = math.cos(angle), math.sin(angle)
    rx, ry, rz = radii

    def point(a, lat):
        d = Vector((math.cos(a) * math.cos(lat), math.sin(a) * math.cos(lat), math.sin(lat)))
        r = 0.855 + sum(amp * smoothstep((d.dot(axis) - 0.52) / 0.51) for axis, amp in lobes)
        x, y = rx * d.x * r, ry * d.y * r
        z = center.z + rz * (d.z * r + 0.08 * d.x)
        return (center.x + c * x - s * y, center.y + s * x + c * y, max(0, z) if grounded else z)

    # Sample the curved profile densely, then keep more vertices on tight bends.
    sides, rows = 56, 27
    rings = [[point(math.tau * j / sides, math.pi * (i / (rows + 1) - 0.5))
              for j in range(sides)] for i in range(1, rows + 1)]
    o = loft("puff", rings, point(0, -math.pi / 2), point(0, math.pi / 2))
    simplify(o, triangles)
    if grounded:
        for v in o.data.vertices:
            v.co.z = max(0, v.co.z)
        o.data.update()
    return o


def sprig_sites(center, angle, grounded, crown):
    if crown:
        count = 4 if grounded else 7
        return [(angle + i * math.tau / count, 0.62 + 0.45 * math.cos(i * 2.5),
                 0.82 * math.sin(i * 3.5 + angle)) for i in range(count)]
    a = math.atan2(center.y, center.x) + 0.23 * math.sin(angle * 4)
    sites = [(a - 0.50, 0.54, 0.50), (a + 0.67, 0.23, -0.62)]
    if not grounded:
        sites.append((a + 1.44, 0.58, 0.38))
    return sites


def canopy(layout, colors, grounded=False):
    # The last, highest clump gets extra triangles for its exposed silhouette.
    side_budget, crown_budget = (242, 320) if grounded else (400, 520)
    crown = len(layout) - 1
    parts = []
    surfaces = []
    for i, (center, radii, angle, _) in enumerate(layout):
        budget = crown_budget if i == crown else side_budget
        o = puff(Vector(center), radii, angle, budget, grounded)
        parts.append(o)
        surfaces.append(BVHTree.FromPolygons([v.co for v in o.data.vertices],
                                             [f.vertices[:] for f in o.data.polygons]))
    for i, (center, radii, angle, tone) in enumerate(layout):
        center = Vector(center)
        rx, _, rz = radii
        neighbors = surfaces[:i] + surfaces[i + 1:]

        def leaf(co, n, accent=0):
            # Grade each puff from cool to warm. Shade the contact band on
            # both sides of a seam before baking the cast shadows.
            gap = min(s.find_nearest(co)[3] for s in neighbors)
            shade = 0.17 * (1 - smoothstep(gap / (0.44 * rx)))
            above = smoothstep(0.48 + (co.z - center.z) / (1.95 * rz))
            sun = smoothstep(0.42 + n.dot(SUN) * 0.58)
            wash = noise.noise(co * (2.8 / rx)) + 0.54 * noise.noise(co * (6.0 / rx))
            value = 0.10 + tone + 0.52 * above + 0.21 * sun + 0.125 * wash
            return gradient(colors, value - shade + accent)

        paint(parts[i], leaf)
        sites = sprig_sites(center, angle, grounded, i == crown)
        tips = sprigs(surfaces[i], center, 0.36 * min(rx, 0.52), sites)
        paint(tips, lambda co, n: leaf(co, n, 0.115) * 1.025)
        parts.append(tips)
    return join(parts, "canopy")


# ---------------- tapered trunks and forks
def bark(co, n):
    grain = noise.noise(Vector((co.x * 13, co.y * 13, co.z * 2.7)))
    light = 0.13 * n.dot(SUN) + 0.23 * grain + 0.045 * noise.noise(co * 17)
    k = 0.80 + 0.20 * smoothstep(co.z / 0.32) + light
    return Vector((0.59, 0.38, 0.235)) * k


def branch(start, end, width):
    # Keep the cut ends buried in the trunk and the foliage.
    d = end - start
    across = Vector((-d.y, d.x, 0)).normalized()
    rings = []
    for t, radius in [(0, 0.75), (0.20, 0.65), (0.46, 0.49), (0.74, 0.36), (1, 0.30)]:
        center = start + Vector((d.x * t, d.y * t, d.z * t * (0.44 + 0.56 * t)))
        tangent = Vector((d.x, d.y, d.z * (0.44 + 1.12 * t)))
        up = tangent.cross(across).normalized()
        rings.append([center + (math.cos(a) * across + math.sin(a) * up) * width * radius
                      for a in (math.tau * j / 9 for j in range(9))])
    return loft("branch", rings, start, end)


def trunk(width, bend, forks=(), height=1.4):
    # Five flutes fade into the shaft, broad at the soil and narrow at the waist.
    profile = [(0, 1.48, 1.0), (0.035, 1.34, 0.82), (0.10, 1.12, 0.43),
               (0.21, 1.00, 0.15), (0.34, 0.93, 0.06), (0.46, 0.89, 0.03),
               (0.59, 0.76, 0), (0.76, 0.57, 0), (1.0, 0.38, 0)]

    def spine(t):
        return Vector((bend * math.sin(math.tau * t), 0.025 * math.sin(4 * t), height * t))

    rings = []
    for t, scale, flare in profile:
        ring = []
        for j in range(20):
            a = math.tau * j / 20 + 0.28 + 0.4 * t
            root = 0.5 + 0.5 * math.cos(5 * a - 2.18 - 2 * t)
            r = width * (scale + flare * root * (0.72 + 0.23 * math.cos(3 * a)))
            ring.append(spine(t) + Vector((r * math.cos(a), r * math.sin(a), 0)))
        rings.append(ring)
    body = loft("trunk", rings, spine(0), spine(1))
    if forks:
        arms = [branch(spine(t), Vector(end), width) for t, end in forks]
        body = join([body] + arms, "trunk")
        # Round the branch crotches, then spend a fixed triangle budget on the fork.
        m = body.modifiers.new("Weld forks", 'REMESH')
        m.mode = 'VOXEL'
        m.voxel_size = width / 9
        apply(body, m)
        m = body.modifiers.new("Round junctions", 'SMOOTH')
        m.factor = 0.7
        m.iterations = 6
        apply(body, m)
        simplify(body, 520)
        for v in body.data.vertices:
            v.co.z = max(0.0, v.co.z - 0.01)
        body.data.update()
    paint(body, bark)
    return body


# Centre, half-extents in local axes, turn about Z, shift along the color ramp.
# In each layout, the second and third clumps anchor the left and right forks.
TREES = [
    ("tree_a", MEADOW, -0.047, [
        (( 0.04,  0.40, 1.52), (0.55, 0.45, 0.40), -0.28, -0.03),
        ((-0.48, -0.02, 1.57), (0.50, 0.50, 0.43),  2.40,  0.03),
        (( 0.47, -0.07, 1.40), (0.50, 0.47, 0.39),  0.23, -0.04),
        ((-0.10, -0.43, 1.48), (0.43, 0.37, 0.34), -0.32,  0.01),
        (( 0.09,  0.01, 1.89), (0.62, 0.60, 0.49),  0.42,  0.10),
    ]),
    ("tree_b", SPRING, 0.065, [
        ((-0.19,  0.36, 1.42), (0.53, 0.39, 0.39), -0.30, -0.03),
        ((-0.56, -0.09, 1.35), (0.39, 0.41, 0.32),  2.82, -0.04),
        (( 0.43,  0.07, 1.55), (0.58, 0.55, 0.48),  0.24,  0.02),
        (( 0.17, -0.39, 1.41), (0.40, 0.35, 0.30), -0.20, -0.05),
        ((-0.27, -0.08, 1.77), (0.53, 0.54, 0.46), -0.47,  0.11),
    ]),
    ("tree_c", JADE, 0.043, [
        (( 0.06,  0.30, 1.52), (0.51, 0.43, 0.40),  0.27, -0.03),
        ((-0.37, -0.03, 1.41), (0.43, 0.43, 0.40), -0.45,  0.01),
        (( 0.34, -0.14, 1.55), (0.47, 0.45, 0.45),  1.15, -0.05),
        ((-0.09, -0.37, 1.70), (0.36, 0.34, 0.35),  0.67,  0.02),
        ((-0.06,  0.04, 2.02), (0.53, 0.49, 0.55),  2.31,  0.09),
    ]),
]
for name, colors, bend, layout in TREES:
    reset()
    c = canopy(layout, colors)
    t = trunk(0.135, bend, [(0.39, layout[1][0]), (0.47, layout[2][0])])
    bake_ao([c, t])
    export(name, [c, t], height=1.75)


# ---------------- pine
def tier(z, radius, height, lobes, turn, level):
    # Cross section from the recessed underside, around the rolled lip, up
    # the bough. Carry the scallops up the slope, fading before the next tier.
    profile = [(0.59, 0.01, 0.22), (0.88, -0.018, 0.90), (0.98, 0.025, 1.00),
               (1.00, 0.09, 0.95), (0.84, 0.24, 0.74), (0.51, 0.52, 0.38),
               (0.24, 0.80, 0.10)]
    leader = level == 3
    if leader:
        profile.append((0.105, 0.95, 0.02))
    rings = []
    for size, rise, fold in profile:
        ring = []
        for j in range(lobes * 6):
            a = math.tau * j / (lobes * 6) + turn + 0.11 * rise
            scallop = abs(math.cos(math.pi * j / 6)) ** 0.85
            reach = scallop * (1 + 0.22 * math.cos(3 * a + level)) + 0.12 * math.sin(2 * a)
            r = radius * (size + 0.18 * (reach - 0.64) * fold)
            h = z + height * rise - (0.05 + 0.092 * radius) * fold * reach
            lean = 0.046 * rise**2 if leader else 0
            ring.append((r * math.cos(a) + lean, r * math.sin(a), h))
        rings.append(ring)
    o = loft("tier", rings, (0, 0, z + 0.05), (0.046 if leader else 0, 0, z + height))

    def needles(co, n):
        a = math.atan2(co.y, co.x)
        ridge = 0.5 + 0.5 * math.cos(lobes * (a - turn))
        edge = smoothstep((math.hypot(co.x, co.y) / radius - 0.49) / 0.41)
        light = 0.05 + 0.045 * level + 0.12 * n.dot(SUN) + 0.37 * edge
        light += 0.26 * ridge * (0.4 + 0.6 * edge) + 0.12 * noise.noise(co * 9)
        light += 0.035 * edge * math.cos(3 * lobes * (a - turn))
        if leader:
            light += 0.50 * smoothstep((co.z - z) / height)
        return gradient(FIR, light * smoothstep(0.92 + n.z))

    paint(o, needles)
    return o


reset()
p = join([tier(0.55, 0.71, 0.76, 9, 0.19, 0),
          tier(0.91, 0.59, 0.72, 8, 0.54, 1),
          tier(1.26, 0.46, 0.67, 7, 0.01, 2),
          tier(1.58, 0.32, 0.66, 5, 0.42, 3)], "pine")
t = trunk(0.108, 0.008, height=0.85)
bake_ao([p, t])
export("pine", [p, t], height=1.7)


# ---------------- bushes
BUSHES = [
    ("bush_a", MEADOW, [
        ((-0.30,  0.04, 0.19), (0.28, 0.29, 0.26),  2.9, -0.02),
        (( 0.32,  0.05, 0.21), (0.27, 0.26, 0.28),  0.5,  0.02),
        (( 0.03, -0.22, 0.18), (0.26, 0.22, 0.24), -0.2, -0.06),
        ((-0.04,  0.10, 0.31), (0.34, 0.31, 0.33), -0.8,  0.07),
    ]),
    ("bush_b", JADE, [
        ((-0.21, -0.09, 0.16), (0.25, 0.24, 0.24), 2.4, -0.03),
        (( 0.24, -0.10, 0.20), (0.23, 0.25, 0.27), 0.7,  0.01),
        ((-0.01,  0.09, 0.27), (0.30, 0.29, 0.32), 1.6,  0.08),
    ]),
]
for name, colors, layout in BUSHES:
    reset()
    c = canopy(layout, colors, grounded=True)
    bake_ao([c])
    export(name, [c], height=0.5)

# ---------------- rocks: unit radius
for name, seed, sx, sy, sz in [("rock_a", 1, 1.15, 0.95, 0.68), ("rock_b", 2, 1.0, 1.0, 0.8), ("rock_c", 4, 1.25, 0.85, 0.55)]:
    reset(); random.seed(seed); r = 1.0
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=r); o = bpy.context.active_object
    o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(scale=True)
    cuts = [(Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(0.2, 1))).normalized(), r * random.uniform(0.55, 0.75)) for _ in range(10)]
    for v in o.data.vertices:
        p = v.co.copy()
        for n, d in cuts:
            k = p.dot(n) - d
            if k > 0: p -= n * k
        if p.z < -r * 0.3: p.z = -r * 0.3
        p += p.normalized() * r * 0.04 * noise.noise(p * 6 + Vector((seed, 0, 0)))
        p += p.normalized() * r * 0.015 * noise.noise(p * 25)
        v.co = p
    m = o.modifiers.new("s", 'SMOOTH'); m.factor = 0.35; m.iterations = 2; apply(o, m)
    m = o.modifiers.new("d", 'DECIMATE'); m.ratio = 0.35; apply(o, m); bpy.ops.object.shade_smooth()
    for v in o.data.vertices: v.co.z += r * 0.3
    def rk(co, n, seed=seed):
        up = max(0, n.z); nn = noise.noise(co * 3 + Vector((seed, 0, 0)))
        strata = 0.5 + 0.5 * math.sin(co.z * 16 + noise.noise(co * 2) * 3)          # 一层层的纹路
        speck = noise.noise(co * 40) * 0.5 + noise.noise(co * 90) * 0.5              # 细碎的颗粒
        c = Vector((0.6, 0.6, 0.63)) * (0.84 + 0.1 * nn + 0.1 * strata + 0.08 * speck)
        c = c.lerp(Vector((0.8, 0.76, 0.66)), up * 0.55 + 0.2 * max(0, n.dot(SUN)))
        mo = noise.noise(co * 4 + Vector((0, seed, 0)))
        if up > 0.45: c = c.lerp(Vector((0.45, 0.62, 0.3)) * (0.88 + 0.2 * speck), max(0, min(0.95, (mo + 0.2) * 3.5 * (up - 0.45) * 2.5)))  # 顶上一片片苔藓
        return c
    paint(o, rk); bake_ao([o], 0.55); export(name, [o])

# ---------------- 门口的桃树：灰度顶点色（亮度 + 烘焙暗部），游戏里用材质色按季节上色
reset()
c = canopy([
    (( 0.02,  0.39, 1.31), (0.54, 0.47, 0.44),  0.30, -0.02),
    (( 0.43, -0.10, 1.24), (0.47, 0.50, 0.43), -0.05, -0.04),
    ((-0.42, -0.08, 1.31), (0.45, 0.49, 0.44),  2.70,  0.00),
    ((-0.02, -0.44, 1.46), (0.41, 0.40, 0.36),  0.36,  0.02),
    (( 0.01,  0.02, 1.83), (0.63, 0.60, 0.51),  0.85,  0.09),
], PEACH)
t = trunk(0.153, -0.044, [(0.28, (0.54, -0.10, 1.24)), (0.35, (-0.52, -0.08, 1.31))])
bake_ao([c, t])
export("tree_peach", [c])
export("peach_trunk", [t])
