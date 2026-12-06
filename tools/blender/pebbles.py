# Blender 脚本：河岸鹅卵石 pebble_a/b/c（被水冲圆的扁石头，半径 ~1、底在 z=0，游戏里缩到 0.05～0.12）。
# 顶点色：灰米色底 + 细小斑点 + 顶上受光提亮 + 一侧零星青苔；底下一圈湿痕偏深。烘 AO
exec(open(__file__.rsplit("/", 1)[0] + "/common.py").read())
import random
for name, seed, sq, tint in [("pebble_a", 2, 0.55, (0.80, 0.77, 0.72)), ("pebble_b", 5, 0.68, (0.74, 0.74, 0.74)), ("pebble_c", 9, 0.48, (0.84, 0.79, 0.70))]:
    reset(); random.seed(seed)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1); o = bpy.context.active_object
    sx, sy = random.uniform(1.0, 1.35), random.uniform(0.8, 1.0)
    for v in o.data.vertices:
        p = v.co; d = noise.noise(p * 1.3 + Vector((seed, 0, 0))) * 0.16 + noise.noise(p * 3.1) * 0.04
        p *= 1 + d; p.x *= sx; p.y *= sy; p.z *= sq
        if p.z < -0.05 * sq: p.z = -0.05 * sq + (p.z + 0.05 * sq) * 0.15   # 底平
        p.z += 0.12 * sq
    m = o.modifiers.new("s", 'SMOOTH'); m.factor = 0.5; m.iterations = 3; apply(o, m)
    bpy.ops.object.shade_smooth()
    def rk(co, n, tint=tint, seed=seed):
        up = max(0, n.z)
        speck = noise.noise(co * 22 + Vector((seed, 0, 0)))
        c = Vector(tint) * (0.93 + 0.07 * speck + 0.05 * noise.noise(co * 4))
        c = c.lerp(Vector(tint) * 1.15, up * 0.6)
        if co.z < 0.08: c *= 0.78                                   # 贴地一圈湿痕
        if up > 0.4 and noise.noise(co * 2.5 + Vector((0, seed, 0))) > 0.5: c = c.lerp(Vector((0.55, 0.68, 0.42)), 0.45)
        return (min(1, c.x), min(1, c.y), min(1, c.z))
    paint(o, rk); bake_ao([o], 0.5)
    export(name, [o])
    import subprocess; subprocess.run([sys.executable, __file__.rsplit("/", 1)[0] + "/quantize.py", f"{OUT}/{name}.glb"])
