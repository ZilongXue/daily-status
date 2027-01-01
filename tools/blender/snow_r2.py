"""Build with /opt/bl/bin/python tools/blender/snow_r2.py site/models
Requires bpy, numpy and ImageMagick with WebP support. Coordinates here are glTF Y-up.
"""

import json, struct, sys, subprocess
from pathlib import Path
from math import sin, cos, pi, ceil
import bpy
import numpy as np

red = "d63b21"
scarlet = "f55328"
wine = "88221c"
dark = "502932"
wood = "86402b"
gold = "ffbd42"
cream = "ffeabc"
light = "ffcc75"
signs = (-1, 1)
charts = []


# Parameterized UV islands. Keep shared normals across each continuous sweep.
def patch(col, n, m, fn):
    p = np.array([[fn(i / n, j / m) for i in range(n + 1)] for j in range(m + 1)], float)
    h, w = [np.linalg.norm(np.diff(p, axis=k), axis=2).sum(axis=k).max() for k in (0, 1)]
    charts.append((col, p, w, h))


def box(x, y, z, w, h, d, c):
    for s in signs:
        patch(c, 1, 1, lambda u, v: (x + s * (u - 0.5) * w, y + (v - 0.5) * h, z + s * d / 2))
        patch(c, 1, 1, lambda u, v: (x + s * w / 2, y + (v - 0.5) * h, z - s * (u - 0.5) * d))
        patch(c, 1, 1, lambda u, v: (x + (u - 0.5) * w, y + s * h / 2, z - s * (v - 0.5) * d))


def lathe(x, y, z, profile, c, n=10):
    def point(u, v):
        dy, r = profile[round(v * (len(profile) - 1))]
        return x + r * cos(2 * pi * u), y + dy, z - r * sin(2 * pi * u)

    patch(c, n, len(profile) - 1, point)


def rod(a, b, r, c, n=7):
    a, b = np.array(a), np.array(b)
    d = b - a
    axis = np.cross(d, [0, 1, 0] if abs(d[0]) + abs(d[2]) > 0.001 else [1, 0, 0])
    axis = axis / np.linalg.norm(axis)
    perp = np.cross(d, axis) / np.linalg.norm(d)
    patch(c, n, 1, lambda u, v: a + d * v + r * (axis * cos(2 * pi * u) + perp * sin(2 * pi * u)))


def disc(x, y, z, r, c, n=10):
    def point(u, v):
        a = 2 * pi * u
        dx, dy = (r * v * cos(a), -r * v * sin(a))
        return (x + dx, y + dy, z) if z >= -0.09 else (x - dx, y + dy, z)

    patch(c, n, 1, point)


# Log chalet, front to +Z. Rounded log faces with exposed end grain.
snow = "dae5ff"
pine = "16535a"
box(0, 0.015, 0, 2.63, 0.33, 1.95, "75687a")
box(0, 0.1, 1.075, 1, 0.18, 0.3, wood)
box(0, 0.04, 1.285, 1.12, 0.09, 0.18, wood)
for i in range(17):
    y = 0.25 + 0.158 * i
    w = min(1.27, 3.02 - y)
    c = ["b25b30", "a24724", "bf6636"][i % 3]
    for s in signs:
        patch(
            c, 1, 5, lambda u, v: (s * (2 * u - 1) * w, y + 0.09 * (2 * v - 1), s * (0.926 + 0.057 * sin(pi * v)))
        )
        if i >= 10:
            continue
        patch(
            c,
            5,
            1,
            lambda u, v: (s * (1.195 + 0.07 * sin(pi * u)), y + 0.09 * (2 * v - 1), -s * 1.085 * (2 * u - 1)),
        )
        disc(s * 1.212, y, 1.085, 0.083, "efb568")
        disc(s * 1.212, y, 1.088, 0.048, "cf8542")
for s in signs:
    for z in [0.996, -0.996]:
        x = 0.803 * s
        box(x, 0.91, z, 0.68, 0.86, 0.07, dark)
        box(x, 0.91, z * 1.05, 0.56, 0.69, 0.05, light)
        for dx in [-0.3, 0, 0.3]:
            box(x + dx, 0.91, z * 1.09, 0.044, 0.8, 0.054, cream)
        for dy in [-0.37, 0.05, 0.37]:
            box(x, 0.91 + dy, z * 1.09, 0.65, 0.043, 0.06, cream)
        box(x, 0.48, z * 1.09, 0.76, 0.085, 0.24, pine)
    for z in [-0.43, 0.43]:
        box(s * 1.27, 0.96, z, 0.088, 0.875, 0.69, dark)
        box(s * 1.32, 0.96, z, 0.045, 0.73, 0.56, light)
        for dz in [-0.3, 0, 0.3]:
            box(s * 1.36, 0.96, z + dz, 0.04, 0.8, 0.041, cream)
        for dy in [-0.38, 0.04, 0.38]:
            box(s * 1.36, 0.96 + dy, z, 0.04, 0.04, 0.66, cream)
    box(s * 0.36, 0.84, 1.05, 0.096, 1.37, 0.13, pine)
box(0, 0.84, 1, 0.64, 1.34, 0.08, wine)
for i in range(7):
    box((i - 3) * 0.086, 0.84, 1.05, 0.081, 1.3, 0.055, red)
for dy in [0.32, 1.38]:
    box(0, dy, 1.09, 0.59, 0.071, 0.034, scarlet)
disc(0.21, 0.76, 1.113, 0.049, gold)
disc(0, 1.09, 1.105, 0.204, cream, 20)
disc(0, 1.09, 1.112, 0.153, light, 20)
for i in range(8):
    a = i * pi / 4
    rod((0, 1.09, 1.12), (0.164 * cos(a), 1.09 + 0.164 * sin(a), 1.12), 0.013, cream)
# Balcony and crown
box(0, 1.576, 1.13, 2.68, 0.133, 0.6, dark)
box(0, 1.61, 1.443, 2.75, 0.061, 0.05, gold)
box(0, 1.69, 1.41, 2.48, 0.123, 0.1, pine)
for i in range(-7, 8):
    x = i * 0.167
    lathe(x, 1.85, 1.41, [(-0.15, 0.053), (-0.04, 0.03), (0.028, 0.065), (0.1, 0.032), (0.172, 0.046)], red, 6)
box(0, 2.023, 1.41, 2.54, 0.078, 0.11, dark)
box(0, 2.084, 1.41, 2.55, 0.056, 0.125, snow)
for x in [-0.316, 0, 0.316]:
    box(x, 2.063, 1, 0.313, 0.72, 0.076, pine)
    box(x, 2.063, 1.05, 0.25, 0.604, 0.04, light)
    box(x, 2.2, 1.086, 0.27, 0.038, 0.04, cream)
for s in signs:
    rod((s * 1.154, 1.15, 1.05), (s * 1.154, 1.53, 1.39), 0.065, wood)
    for z in [-1.19, 1.46]:
        rod((0, 3.11, z), (s * 1.58, 1.55, z), 0.129, dark, 8)
        rod((0, 3.12, z + np.sign(z) * 0.105), (s * 1.58, 1.56, z + np.sign(z) * 0.105), 0.048, red)
        for i in range(1, 10):
            x = i * 0.155
            disc(s * x, 3.11 - x, z + np.sign(z) * 0.156, 0.03, cream, 7)
    # Snow cornice with a rounded overhang and fluted lower edge.
    patch(wood, 1, 1, lambda u, v: (1.63 * s * (1 - u), 3.12 - 1.62 * (1 - u), 0.16 + s * (v - 0.5) * 2.72))

    def roof(u, v):
        # Roll the outer rows under the eaves. Uneven wind-packed snow
        # thickens along the ridge and hangs in lobes between the rafters.
        a, b = 3.55 * (u - 0.5), 3.54 * (0.5 - v)
        x, z = 1.79 * sin(a), 0.15 + 1.565 * sin(b)
        side, end = abs(2 * u - 1) ** 6, abs(2 * v - 1) ** 6
        x *= 1 - 0.046 * end + 0.017 * sin(8 * z) * side
        z += 0.038 * cos(7 * x + 0.7) * end
        y = 3.665 - 0.976 * (x * x + 0.072) ** 0.5
        y += 0.047 * cos(4 * z + 2 * x) + 0.026 * cos(8 * x - 5 * z)
        y -= side * (0.34 + 0.065 * cos(11 * z)) + end * (0.275 + 0.046 * sin(12 * x)) - 0.19 * side * end
        return x, y, z

    if s == 1:
        patch(snow, 44, 28, roof)
        for end in signs:

            def underlip(u, v):
                x, y, z = roof(u if end > 0 else 1 - u, 0 if end > 0 else 1)
                return x * (0.9 + 0.1 * v), y * v + (1 - v) * (3.135 - 0.88 * abs(x)), z - end * 0.29 * (1 - v)

            patch("bed4fa", 44, 1, underlip)

    def eave(u, v):
        x, y, z = roof(1 if s > 0 else 0, u if s > 0 else 1 - u)
        return x - s * 0.26 * (1 - v), y * v + 1.62 * (1 - v), z

    patch("adc7ed", 28, 1, eave)
    for i in range(14):
        z = -1.21 + i * 0.212
        lathe(
            1.712 * s,
            1.59,
            z,
            [(-0.183 - 0.425 * sin(i * 7.4) ** 4, 0.003), (-0.05, 0.045), (0.15, 0.071)],
            "93d6ff",
            7,
        )
    for i in range(4):
        x = 1.34 + i * 0.103
        lathe(
            x * s,
            3.15 - x,
            1.564,
            [(-0.18 - 0.21 * sin(i * 5 + s) ** 2, 0.003), (0, 0.047), (0.12, 0.06)],
            "aadaff",
            7,
        )
    for i in range(6):
        x = s * (0.24 + i * 0.25)
        rod((x, 3.047 - abs(x), 1.03), (x, 3.047 - abs(x), 1.467), 0.076, wood, 8)
        disc(x, 3.047 - abs(x), 1.47, 0.076, "efb568")
        disc(x, 3.047 - abs(x), 1.472, 0.045, "b96132")
disc(0, 2.703, 1.51, 0.191, pine, 18)
for i in range(8):
    a = i * pi / 4
    rod((0, 2.703, 1.536), (0.16 * cos(a), 2.703 + 0.16 * sin(a), 1.536), 0.021, gold)
for i in range(9):
    for j in signs:
        box(
            -0.92 + j * 0.109,
            2.31 + i * 0.148,
            -0.56,
            0.216,
            0.144,
            0.437,
            ["775e63", "947575", "64505a"][(i + j) % 3],
        )
box(-0.92, 3.585, -0.56, 0.556, 0.132, 0.57, dark)
box(-0.92, 3.678, -0.56, 0.57, 0.081, 0.59, snow)
box(-0.92, 3.724, -0.56, 0.34, 0.03, 0.34, "392930")

# UV packing, Cycles albedo bake and quantized exporter adapted from sakura_shrine_r2.
# Shelf-pack with gutters. Each chart is padded independently after baking.
N = 1024


def pack(scale):
    layout = []
    x = y = row = 0
    for col, p, w, h in sorted(charts, key=lambda c: -c[3]):
        factor = 0.33 if p[:, :, 1].mean() < 0.24 or col == wine else 0.92
        a, b = [max(3, ceil(t * scale * factor)) + 6 for t in (w, h)]
        if x + a > N:
            x = 0
            y += row
            row = 0
        if y + b > N:
            return None
        layout.append((col, p, x, y, a, b))
        x += a
        row = max(row, b)
    return layout


for scale in range(100, 10, -1):
    layout = pack(scale)
    if layout:
        break
verts = []
uv = []
norm = []
indices = [[], []]
for col, p, x, y, a, b in layout:
    h, w = p.shape[:2]
    start = len(verts)
    # Collapse each disk's UV pole to a fan center, preserving its radial paint.
    fan = np.allclose(p[0], p[0, 0])
    verts.extend(p[1 if fan else 0 :].reshape(-1, 3))
    if fan:
        verts.append(p[0, 0])
    du, dv = np.gradient(p, axis=(1, 0))
    normals = np.cross(du, dv)
    if np.allclose(p[:, 0], p[:, -1]):
        normals[:, 0] = normals[:, -1] = (normals[:, 0] + normals[:, -1]) * 0.5
    normals /= np.maximum(np.linalg.norm(normals, axis=2, keepdims=True), 1e-12)
    if fan:
        assert h == 2
        norm.extend(normals[1])
        norm.append(normals[1, 0])
        for i in range(w):
            uv.append(((x + 3 + i * (a - 6) / (w - 1)) / N, (y + b - 3) / N))
            if i:
                indices[col == light].append((start + w, start + i, start + i - 1))
        uv.append(((x + a / 2) / N, (y + 3) / N))
        continue
    norm.extend(normals.reshape(-1, 3))
    for j in range(h):
        for i in range(w):
            uv.append(((x + 3 + i * (a - 6) / (w - 1)) / N, (y + 3 + j * (b - 6) / (h - 1)) / N))
            k = start + j * w + i
            if i and j:
                indices[col == light].append((k - w - 1, k - w, k))
                indices[col == light].append((k - w - 1, k, k - 1))
faces = indices[0] + indices[1]
print("scale, charts, vertices, triangles", scale, len(layout), len(verts), len(faces), flush=True)
assert len(faces) <= 30000


def bake(paint):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.render.threads_mode = "FIXED"
    sc.render.threads = 1
    sc.cycles.device = "CPU"
    sc.cycles.samples = 4
    me = bpy.data.meshes.new("lodge")
    me.from_pydata(verts, [], faces)
    obj = bpy.data.objects.new("lodge", me)
    sc.collection.objects.link(obj)
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    me.uv_layers.new().data.foreach_set("uv", np.array(uv, np.float32)[faces].ravel())
    mat = bpy.data.materials.new("Diffuse occlusion")
    if not mat.use_nodes:
        mat.use_nodes = True
    me.materials.append(mat)
    nodes = mat.node_tree.nodes
    occ = nodes.new("ShaderNodeAmbientOcclusion")
    occ.inputs["Distance"].default_value = 0.36
    occ.samples = 5
    # Bake albedo via emission so the runtime sun remains the only key light.
    # AO blends the brushwork with a warm fill at 60% ambient visibility.
    src = nodes.new("ShaderNodeTexImage")
    src.image = bpy.data.images.new("brushwork", N, N, float_buffer=True)
    src.image.pixels.foreach_set(np.pad(paint.astype("f"), ((0, 0), (0, 0), (0, 1)), constant_values=1).ravel())
    src.interpolation = "Closest"
    link = mat.node_tree.links.new
    shade = nodes.new("ShaderNodeVectorMath")
    shade.operation = "MULTIPLY_ADD"
    link(src.outputs[0], shade.inputs[0])
    shade.inputs[1].default_value = (0.60, 0.60, 0.60)
    shade.inputs[2].default_value = (0.043, 0.013, 0.005)
    mix = nodes.new("ShaderNodeMixRGB")
    link(occ.outputs["AO"], mix.inputs[0])
    link(shade.outputs[0], mix.inputs[1])
    link(src.outputs[0], mix.inputs[2])
    emit = nodes.new("ShaderNodeEmission")
    link(mix.outputs[0], emit.inputs[0])
    mat.node_tree.links.new(emit.outputs[0], nodes.get("Material Output").inputs[0])
    img = bpy.data.images.new("sn3_lodge_albedo", N, N, float_buffer=True)
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = img
    nodes.active = tex
    bpy.ops.object.bake(type="EMIT", margin=3, margin_type="EXTEND")
    return np.array(img.pixels[:]).reshape(N, N, 4)[:, :, :3]


# Composite diffuse paint in linear space. Broken brush streaks and edge scuffs,
# peach reflected fill in sheltered corners, sunlit wood grain.
canvas = np.zeros((N, N, 3))
rng = np.random.default_rng(54)
for col, p, x, y, a, b in layout:
    rgb = (np.array(list(bytes.fromhex(col))) / 255) ** 2.2
    v, u = np.mgrid[: b - 6, : a - 6] + 0.5
    u /= a - 6
    v /= b - 6
    grain = np.sin(21 * u + np.sin(v * 13)) * np.cos(9 * v + 2 * u)
    stroke = np.sin(39 * v + 2 * grain + u * 5)
    wash = 1 + 0.046 * grain + 0.029 * stroke + 0.047 * np.cos(8 * u + 7 * v) + rng.uniform(-0.045, 0.045)
    edge = np.exp(-np.minimum(np.minimum(u, 1 - u) * (a - 6), np.minimum(v, 1 - v) * (b - 6)) * 0.86)
    paint = rgb * wash[:, :, None] + edge[:, :, None] * (0.06 + 0.022 * grain[:, :, None]) * [1, 0.79, 0.52]
    canvas[y : y + b, x : x + a] = np.pad(paint, ((3, 3), (3, 3), (0, 0)), mode="edge")
result = bake(canvas)
# Extend rectangular gutters into diagonal corners too, to keep black out of mipmaps.
for _, _, x, y, a, b in layout:
    interior = result[y + 3 : y + b - 3, x + 3 : x + a - 3]
    result[y : y + b, x : x + a] = np.pad(interior, ((3, 3), (3, 3), (0, 0)), mode="edge")
pixels = np.round(np.clip(result, 0, 1) ** (1 / 2.2) * 255).astype("u1").tobytes()

# Compact glTF with shared quantized vertex buffers and two index ranges.
data = bytearray()
views = []
accessors = []


def blob(raw):
    data.extend(bytes(-len(data) % 4))
    views.append(dict(buffer=0, byteOffset=len(data), byteLength=len(raw)))
    data.extend(raw)
    return len(views) - 1


def attribute(arr, typ, ct, **extra):
    view = blob(arr.tobytes())
    if typ == "VEC3":
        views[view]["byteStride"] = arr.strides[0]
    accessors.append(dict(bufferView=view, componentType=ct, count=len(arr), type=typ, **extra))
    return len(accessors) - 1


q = np.round(np.array(verts) * 8191).astype("<i2")
attributes = dict(
    POSITION=attribute(np.pad(q, ((0, 0), (0, 1))), "VEC3", 5122, min=q.min(0).tolist(), max=q.max(0).tolist()),
    NORMAL=attribute(
        np.pad(np.round(np.array(norm) * 127).astype("i1"), ((0, 0), (0, 1))), "VEC3", 5120, normalized=True
    ),
    TEXCOORD_0=attribute(np.round(np.array(uv) * 65535).astype("<u2"), "VEC2", 5123, normalized=True),
)
prims = [
    dict(attributes=attributes, indices=attribute(np.array(idx, "<u2").ravel(), "SCALAR", 5123), material=i)
    for i, idx in enumerate(indices)
]
print("geometry bytes", len(data), flush=True)
for quality in (91, 85, 78, 72, 65, 55, 45, 35):
    image = subprocess.check_output(
        ["convert", "-size", "1024x1024", "-depth", "8", "rgb:-", "-quality", str(quality), "webp:-"], input=pixels
    )
    if len(data) + len(image) < 565000:
        break
view = blob(image)
data.extend(bytes(-len(data) % 4))
ext = ["KHR_mesh_quantization", "EXT_texture_webp"]
doc = dict(
    asset=dict(version="2.0"),
    scene=0,
    scenes=[dict(nodes=[0])],
    nodes=[dict(mesh=0, scale=[1 / 8191] * 3)],
    meshes=[dict(name="sn3_lodge", primitives=prims)],
    extensionsRequired=ext,
    extensionsUsed=ext,
    buffers=[dict(byteLength=len(data))],
    accessors=accessors,
    bufferViews=views,
    materials=[
        dict(name=name, pbrMetallicRoughness=dict(baseColorTexture=dict(index=0), metallicFactor=0))
        for name in ["lacquer", "paper"]
    ],
    textures=[dict(extensions=dict(EXT_texture_webp=dict(source=0)))],
    images=[dict(bufferView=view, mimeType="image/webp")],
)
j = json.dumps(doc, separators=(",", ":")).encode()
j += b" " * (-len(j) % 4)
glb = (
    struct.pack("<4sIII4s", b"glTF", 2, 28 + len(j) + len(data), len(j), b"JSON")
    + j
    + struct.pack("<I4s", len(data), b"BIN\0")
    + data
)
print("bytes, quality", len(glb), quality)
assert len(glb) <= 570000
(Path(sys.argv[1]) / "sn3_lodge.glb").write_bytes(glb)

# Four independent spruce sprays. Draw in layers of needles,
# cool shadow and snow so each silhouette can bend with the branch cards.
rng = np.random.default_rng(254)
atlas = np.zeros((512, 512, 4), "u1")


def dab(x, y, w, h, color, angle=0):
    r = int(max(w, h)) + 2
    x0, y0 = max(0, int(x) - r), max(0, int(y) - r)
    x1, y1 = min(256, int(x) + r), min(256, int(y) + r)
    if x1 <= x0 or y1 <= y0:
        return
    v, u = np.mgrid[y0:y1, x0:x1]
    u, v = u - x, v - y
    a = (cos(angle) * u + sin(angle) * v) / w
    b = (cos(angle) * v - sin(angle) * u) / h
    tile[y0:y1, x0:x1][a * a + b * b < 1] = [*color, 255]


for k in range(4):
    tile = atlas[k // 2 * 256 : k // 2 * 256 + 256, k % 2 * 256 : k % 2 * 256 + 256]
    for j in [3, -3, 2, -2, 1, -1, 0]:
        a = j * 0.25
        dx = sin(a) * 128
        dy = 177 - abs(j) * 14 + rng.uniform(-14, 14)
        for i in range(28):
            t = i / 27
            x, y = 128 + dx * t, 24 + dy * t
            dab(x, y, 13, 18, (18, 63, 71))
            for side in signs:
                spread = side * (1 - 0.75 * t) * rng.uniform(22, 35)
                shade = rng.uniform(0.7, 1.16)
                dab(
                    x + spread * 0.6,
                    y + 12,
                    4,
                    21 - t * 6,
                    (int(35 * shade), int(118 * shade), int(98 * shade)),
                    -a - spread * 0.023,
                )
        for i in range(10):
            t = i / 12
            x, y = 128 + dx * t, 26 + dy * t
            w = (25 - 10 * t) * rng.uniform(0.85, 1.15)
            dab(x, y + 10, w + 3, 22, (130, 166, 215), -a)
            dab(x, y + 4, w + 2, 20, (189, 212, 244), -a)
            dab(x, y - 2, w, 19, (225, 238, 255), -a)
            dab(x - 4, y - 6, w * 0.65, 13, (240, 245, 255), -a)
subprocess.run(
    [
        "convert",
        "-size",
        "512x512",
        "-depth",
        "8",
        "rgba:-",
        "-quality",
        "91",
        str(Path(sys.argv[1]) / "sn3_fir.webp"),
    ],
    input=atlas.tobytes(),
    check=True,
)
