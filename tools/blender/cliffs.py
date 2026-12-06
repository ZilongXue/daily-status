# Blender 脚本：后山崖壁的"崖段"模块（像动森的崖壁砖）：一整段从崖底到崖顶，4～6 层圆角岩板一阶一阶往后收，
# 层与层之间一道暗缝、每层前后错开一点，最上层顶一圈草皮。高 1（游戏里按当地崖高拉伸）、宽 ~0.9（x）、
# 厚 ~0.45（y）、底在 z=0；朝外 = Blender -y（游戏里 +z）。岩层颜色直接烘进顶点色（和地形岩层同一套颜色），
# 所以所有崖段共用一个材质，合批后一次绘制。
exec(open(__file__.rsplit("/", 1)[0] + "/common.py").read())
import math, random
BANDS = [(0.80, 0.58, 0.42), (0.88, 0.70, 0.50), (0.74, 0.52, 0.40), (0.85, 0.64, 0.46), (0.78, 0.60, 0.48)]
def slab(w, d, h, loc, seed):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.active_object
    o.scale = (w, d, h); bpy.ops.object.transform_apply(scale=True)
    m = o.modifiers.new("b", 'BEVEL'); m.width = min(h, d) * 0.4; m.segments = 2; apply(o, m)
    bm = bmesh.new(); bm.from_mesh(o.data)
    es = [e for e in bm.edges if abs((e.verts[0].co - e.verts[1].co).normalized().x) > 0.9]
    bmesh.ops.subdivide_edges(bm, edges=es, cuts=2, use_grid_fill=True); bm.to_mesh(o.data); bm.free()
    for v in o.data.vertices:
        p = v.co
        p.x += noise.noise(p * 2.5 + Vector((seed, 0, 0))) * 0.025
        front = 1 if p.y < loc[1] else 0.25
        p.y += (noise.noise(Vector((p.x * 1.8, seed, p.z * 1.5))) * 0.09 + noise.noise(p * 5) * 0.02) * front
        p.z += noise.noise(p * 3 + Vector((0, 0, seed))) * h * 0.08
    bpy.ops.object.shade_smooth(); return o
for name, seed, W, layers in [("cliff_a", 3, 0.95, [0.24, 0.18, 0.22, 0.16, 0.2]),
                              ("cliff_b", 7, 0.85, [0.2, 0.25, 0.15, 0.22, 0.18]),
                              ("cliff_c", 11, 0.9, [0.3, 0.17, 0.2, 0.33])]:
    reset(); random.seed(seed); parts = []; z = 0; tot = sum(layers)
    layers = [h / tot for h in layers]
    for i, h in enumerate(layers):
        top = i == len(layers) - 1
        w = W * random.uniform(0.86, 1.1); d = 0.45 * random.uniform(0.9, 1.0)
        back = 0.035 * i + random.uniform(-0.03, 0.03)          # 越往上越往里收一点
        o = slab(w, d, h + 0.02, (random.uniform(-0.09, 0.09), back, z + h / 2), seed * 10 + i)
        band = BANDS[(i + seed) % len(BANDS)]
        def rk(co, n, band=band, top=top, zt=z + h, seed=seed):
            up = max(0, n.z)
            speck = noise.noise(co * 30) * 0.5 + noise.noise(co * 70) * 0.5
            k = 0.94 + 0.05 * speck + 0.05 * noise.noise(co * 5)
            c = Vector(band) * k * 1.16
            c = c.lerp(Vector(band) * 1.12, up * 0.6)            # 台阶顶面亮一点
            c *= 1 - 0.2 * max(0, -n.z)                          # 底面暗
            if not top and up > 0.75 and noise.noise(co * 4 + Vector((seed, i, 0))) > 0.35:
                c = c.lerp(Vector((0.55, 0.72, 0.38)), 0.7)        # 台阶上零星苔藓
            return (min(1, c.x), min(1, c.y), min(1, c.z))
        paint(o, rk); parts.append(o); z += h
    o = join(parts, name); bake_ao([o], 0.42)
    export(name, [o])
    import subprocess; subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/{name}.glb"])
