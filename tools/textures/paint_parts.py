"""Bake local grain, edge coordinates, layer and per-piece stain alongside the
shipped quantized GLBs. No changes to vertex order, atlas UVs or draw ranges.
Part numbers follow tools/blender/{house,mn_cabin,props}.py in creation order.
"""

from pathlib import Path
import struct, json
import numpy as np

SITE = Path(__file__).resolve().parents[2] / "site"


def model(name):
    d = (SITE / "models" / (name + ".glb")).read_bytes()
    sz = struct.unpack_from("<I", d, 12)[0]
    j = json.loads(d[20 : 20 + sz])
    nd = j["nodes"][0]
    pr = j["meshes"][0]["primitives"]

    def read(i):
        a = j["accessors"][i]
        b = j["bufferViews"][a["bufferView"]]
        t = {5123: "<u2", 5122: "<i2", 5120: "i1"}[a["componentType"]]
        v = np.frombuffer(
            d[28 + sz + b.get("byteOffset", 0) :][: b["byteLength"]], t
        ).reshape(a["count"], -1)
        return v / np.iinfo(t).max if a.get("normalized") else v

    a = pr[0]["attributes"]
    p = read(a["POSITION"])[:, :3] * nd["scale"] + nd.get("translation", 0)
    n = read(a["NORMAL"])[:, :3]
    groups = np.arange(len(p))

    def root(i):
        while groups[i] != i:
            i = groups[i]
        return i

    def link(i, j):
        x, y = root(i), root(j)
        groups[max(x, y)] = min(x, y)

    lookup = {}
    for i, pt in enumerate(p):
        link(i, lookup.setdefault(tuple(pt), i))
    for i, l, k in read(pr[0]["indices"]).reshape(-1, 3):
        link(i, l)
        link(i, k)
    result = {}
    for i in range(len(p)):
        result.setdefault(root(i), []).append(i)
    return p, n, result, read(pr[0]["indices"]).reshape(-1, 3)


(
    OAK,
    TILE,
    BRICK,
    LIME,
    BRASS,
    IRON,
    CLOTH,
    END,
    ROCK,
    MOSS,
    SOIL,
    TURF,
    LEAF,
    STONE,
    LACQUER,
    COPPER,
) = range(16)


# Part-specific evaluations of the shared ceramic, oak and metal layers.
RIDGE, DORMER, RAKE, WHITE, TEAL, PLATE, LAMP, DOOR, FLUE = range(18, 27)


def cabin(k):
    if k < 20 or 430 <= k <= 434 or k >= 437:
        return STONE
    if k in (20, 64, 228):
        return LIME
    if 43 <= k <= 63 or 229 <= k <= 232 or 235 <= k <= 238:
        return TILE
    if 65 <= k <= 75:
        return BRICK
    if k == 76:
        return FLUE
    if k in (85, 200, 202):
        return IRON
    if k in (84, 201, 243):
        return LACQUER
    if (
        k in (86, 211, 213, 215, 249, 252, 253)
        or 225 <= k <= 227
        or 411 <= k <= 414
        or 419 <= k <= 422
    ):
        return BRASS
    if 87 <= k <= 194:
        w = (k - 87) % 36
        if w >= 15:
            return LEAF
        if w == 0:
            return LACQUER
    if 197 <= k <= 199:
        return CLOTH
    if 285 <= k <= 302 and (k - 285) % 3:
        return END
    if 260 <= k <= 283 or 303 <= k <= 327 or 426 <= k <= 429 or k == 435:
        return COPPER
    if 334 <= k <= 406:
        return LEAF
    return OAK


def body(k):
    if k < 16 or k == 44:
        return OAK
    if k >= 45:
        return BRASS
    return (OAK, IRON, BRASS, BRASS, IRON, BRASS, BRASS)[(k - 16) % 7]


def lid(k):
    if k <= 5 or k == 10:
        return OAK
    return BRASS if k in (7, 9, 12, 14) else IRON


def bake(name, rule, expected):
    p, n, parts, faces = model(name)
    assert len(parts) == expected, "GLB changed, check part assignments"
    rng = np.random.default_rng(901)
    out = np.zeros((len(p), 6), "<i2")

    def put(g, layer, uv, edge, stain=1):
        assert np.abs(uv).max() < 7.99
        out[g, :2] = np.round(uv * 4096)
        out[g, 2:4] = np.round(edge * 4096)
        out[g, 4] = layer + 10
        out[g, 5] = np.round(np.asarray(stain) * 4096)

    for k, g in enumerate(parts.values()):
        kind = rule(k)
        a = p[g]
        size = np.ptp(a, 0)
        center = (a.min(0) + a.max(0)) / 2
        local = a - center
        # Longest principal axis follows braces, sloping rails and corner posts.
        scale = 2.05 if rule == cabin else 1.35
        _, _, basis = np.linalg.svd(local, full_matrices=False)
        if rule == cabin and k in (40, 77, 83, 241, 242):
            basis = np.eye(3)[[0, 1, 2] if k == 40 else [1, 0, 2]]
        if rule == cabin and 56 <= k <= 63:
            # Wrap the ridge in one continuous barrel coordinate per cap.
            x = local[:, 0] / size[0]
            z = a[:, 2] / (0.067 - 0.008 * x)
            put(
                g,
                RIDGE,
                np.stack([x * 0.53, z * 0.21], 1),
                np.stack([x * 2, z], 1),
                rng.uniform(0.87, 1.12),
            )
            continue
        if rule == cabin and (229 <= k <= 232 or 235 <= k <= 238):
            # Dormer courses run front to back. Stagger every other row.
            # Use one distance field across the overlapping course faces.
            # The row is selected per fragment to avoid a seam where they cross.
            d = (a[:, 0] + 0.207) / 1.15
            uv = np.stack((a[:, 2] * 1.8, d * 2.7), 1)
            edge = np.stack([4 * (a[:, 2] - 0.11) / 0.58, d / 0.058 - 0.44], 1)
            put(g, DORMER, uv, edge)
            continue
        if rule == cabin and k in (41, 42):
            # Follow the three stations of the swept profile on each slope.
            z = abs(a[:, 2])
            centerline = np.interp(z, [0, 0.3433, 0.6529], [1.49, 1.1526, 0.928])
            across = a[:, 1] - centerline + 0.64 * (abs(a[:, 0]) - 0.802)
            arc = np.interp(z, [0, 0.3433, 0.6529], [0, 0.481, 0.864])
            put(g, RAKE, np.stack([arc * 1.31, across * 1.49 + 0.52], 1), 0)
            continue
        if rule == body and k >= 45:
            put(g, PLATE, local[:, [0, 1]] * 4 + 0.5, local[:, [0, 1]] / 0.06)
            continue
        if kind == END:
            put(g, kind, 0.5 + local[:, [0, 1]] / [0.085, 0.074], 0)
            continue
        if kind == OAK:
            # Follow the grain along both faces. The two transverse coordinates
            # form a continuous wrap around the chamfer.
            x, y, z = (local @ basis.T).T
            uv = np.stack((x * 1.19, (y + z) * 1.31), 1) * scale + rng.random(2)
            edge = np.zeros_like(uv)
            if rule != cabin or k not in (40, 41, 42, 77, 83, 241, 242):
                edge[:, 0] = x / max(abs(x))
                edge[:, 1] = y / max(abs(y))
            stain = rng.uniform(0.88, 1.17)
            if rule == cabin and 78 <= k <= 82:
                uv = np.stack((a[:, 1] * 1.32, a[:, 0] * 1.77), 1) + [0.1, 0.65]
                edge[:, 0] = 0
                edge[:, 1] = local[:, 0] * 2 / size[0]
                stain = [1.05, 1.43, 1.24, 1.47, 1.13][k - 78]
            if rule == cabin:
                if 78 <= k <= 82:
                    kind = DOOR
                if k == 242:
                    kind = WHITE
                if 87 <= k <= 194:
                    w = (k - 87) % 36
                    if w in (1, 5, 9, 10, 11, 12):
                        kind = WHITE
                    if w in (2, 3, 4, 6, 7, 8):
                        kind = TEAL
            put(g, kind, uv, edge, stain)
        else:
            # Choose a face plane per hard normal, with a stable projection for
            # round objects. World triplanar is used separately on the landscape.
            uv = np.empty((len(g), 2))
            edge = np.zeros_like(uv)
            plane = np.argmax(abs(n[g]), 1)
            for axis, ij in enumerate([[2, 1], [0, 2], [0, 1]]):
                sel = plane == axis
                uv[sel] = local[sel][:, ij]
                if kind == BRICK and k < 75:
                    edge[sel] = 2 * local[sel][:, ij] / size[ij]
            if rule == cabin and k in (200, 202):
                kind = LAMP
            put(
                g,
                kind,
                uv * scale * (2.7 if kind in (BRICK, BRASS, IRON, CLOTH) else 1.25)
                + rng.random(2),
                edge,
                0.68 if rule == cabin and k == 64 else 1,
            )
    if rule == cabin:
        # Adjacent tiles share head positions but not vertices. Recover each
        # shingle's UV island from the original fan and underside triangles.
        for start in (1360, 2950):
            offset = start
            for row in range(7):
                count = 18 if row < 6 else 20
                for _ in range(10 + row % 2):
                    top = np.unique(faces[offset : offset + 7])
                    g = np.unique(faces[offset : offset + count])
                    offset += count
                    a = p[g]
                    assert np.ptp(a[:, 0]) < 0.2 and np.ptp(a[:, 2]) < 0.16
                    x = (a[:, 0] - a[:, 0].min()) / np.ptp(a[:, 0])
                    v = abs(a[:, 2])
                    t = (v - v.min()) / np.ptp(v)
                    # Rejoin the normal/UV splits of the fan at its curved lip.
                    # 0 is the head, 1 the top of the roll, 1.30 its lower edge.
                    on_top = (a[:, None] == p[top]).all(2).any(1)
                    toe = np.where(on_top, np.where(t < 0.01, 0.0, 1.0), 1.30)
                    uv = np.stack([x, t], 1) * 0.48 + rng.random(2)
                    edge = np.stack([2 * x - 1, toe], 1)
                    put(g, TILE, uv, edge, rng.random())
    assert np.all((out[:, 4] >= 10) & (out[:, 4] < 37))
    assert np.all(
        np.ptp(out[faces, 4], axis=1) == 0
    ), "mixed material IDs on a triangle"
    return struct.pack("<I", len(p)) + out.tobytes()


data = (
    bake("mn_cabin_painted", cabin, 439)
    + bake("bin_body", body, 48)
    + bake("bin_lid", lid, 18)
)
(SITE / "paint.bin").write_bytes(data)
