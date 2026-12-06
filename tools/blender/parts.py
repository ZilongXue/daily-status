# 共用零件（从 house.py 抽出来）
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

