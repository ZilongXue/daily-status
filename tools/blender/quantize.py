# glb 瘦身：位置 int16、法线 int8、顶点色 uint16（KHR_mesh_quantization，three.js 原生支持），文件约小一半
import json, struct, sys, numpy as np
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
def run(path):
    b = open(path, "rb").read()
    jl = struct.unpack_from("<I", b, 12)[0]; js = json.loads(b[20:20 + jl]); bl = struct.unpack_from("<I", b, 20 + jl)[0]; bin_ = b[28 + jl:28 + jl + bl]
    def read(i):
        a = js["accessors"][i]; v = js["bufferViews"][a["bufferView"]]; n = NC[a["type"]]
        off = v.get("byteOffset", 0) + a.get("byteOffset", 0); dt = CT[a["componentType"]]
        stride = v.get("byteStride", 0) or np.dtype(dt).itemsize * n
        raw = np.frombuffer(bin_, dtype=np.uint8, count=stride * (a["count"] - 1) + np.dtype(dt).itemsize * n, offset=off)
        return np.lib.stride_tricks.as_strided(raw.view(dt), shape=(a["count"], n), strides=(stride, np.dtype(dt).itemsize)).copy()
    out = bytearray(); views = []; accs = []
    def add(arr, ctype, typ, normalized=False, target=None, minmax=False):
        while len(out) % 4: out.append(0)
        data = arr.tobytes(); v = {"buffer": 0, "byteOffset": len(out), "byteLength": len(data)}
        if target: v["target"] = target
        if arr.ndim == 2 and arr.shape[1] * arr.itemsize % 4: pass
        out.extend(data); views.append(v)
        a = {"bufferView": len(views) - 1, "componentType": ctype, "count": arr.shape[0], "type": typ}
        if normalized: a["normalized"] = True
        if minmax: a["min"] = arr.min(0).tolist(); a["max"] = arr.max(0).tolist()
        accs.append(a); return len(accs) - 1
    assert len(js["meshes"]) == 1 and len(js["meshes"][0]["primitives"]) == 1
    pr = js["meshes"][0]["primitives"][0]; at = pr["attributes"]
    pos = read(at["POSITION"]).astype(np.float64); nor = read(at["NORMAL"]).astype(np.float64); col = read(at["COLOR_0"]).astype(np.float64)
    if js["accessors"][at["COLOR_0"]]["componentType"] != 5126: col = col / np.iinfo(CT[js["accessors"][at["COLOR_0"]]["componentType"]]).max
    lo, hi = pos.min(0), pos.max(0); c = (lo + hi) / 2; s = (hi - lo).max() / 2 * 1.0001
    q = np.round((pos - c) / s * 32767).astype(np.int16); q = np.concatenate([q, np.zeros((len(q), 1), np.int16)], 1)
    qn = np.round(nor / np.linalg.norm(nor, axis=1, keepdims=True) * 127).astype(np.int8); qn = np.concatenate([qn, np.zeros((len(qn), 1), np.int8)], 1)
    qc = np.round(np.clip(col[:, :3], 0, 1) * 65535).astype(np.uint16); qc = np.concatenate([qc, np.full((len(qc), 1), 65535, np.uint16)], 1)
    idx = read(pr["indices"]).ravel(); idx = idx.astype(np.uint16 if idx.max() < 65535 else np.uint32)
    ip = add(idx, 5123 if idx.dtype == np.uint16 else 5125, "SCALAR", target=34963)
    pp = add(q, 5122, "VEC4", True, 34962); accs[pp]["type"] = "VEC3"
    # VEC4 存但声明 VEC3：给每个元素 8 字节步长
    views[accs[pp]["bufferView"]]["byteStride"] = 8; qq = q[:, :3].astype(np.float64)
    accs[pp]["min"] = (q[:, :3].min(0) / 32767).tolist(); accs[pp]["max"] = (q[:, :3].max(0) / 32767).tolist()
    np_ = add(qn, 5120, "VEC4", True, 34962); accs[np_]["type"] = "VEC3"; views[accs[np_]["bufferView"]]["byteStride"] = 4
    cp = add(qc, 5123, "VEC4", True, 34962)
    pr["attributes"] = {"POSITION": pp, "NORMAL": np_, "COLOR_0": cp}; pr["indices"] = ip
    js["accessors"] = accs; js["bufferViews"] = views; js["buffers"] = [{"byteLength": len(out)}]
    node = next(n for n in js["nodes"] if "mesh" in n)
    assert not any(k in node for k in ("rotation", "scale", "matrix"))
    t0 = np.array(node.get("translation", [0, 0, 0]))
    node["translation"] = (t0 + c).tolist(); node["scale"] = [s, s, s]
    js.setdefault("extensionsUsed", []).append("KHR_mesh_quantization"); js.setdefault("extensionsRequired", []).append("KHR_mesh_quantization")
    while len(out) % 4: out.append(0)
    jb = json.dumps(js, separators=(",", ":")).encode(); jb += b" " * (-len(jb) % 4)
    glb = struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(jb) + 8 + len(out)) + struct.pack("<II", len(jb), 0x4E4F534A) + jb + struct.pack("<II", len(out), 0x004E4942) + bytes(out)
    open(path, "wb").write(glb); print("quantized", path, len(b), "->", len(glb))
for p in sys.argv[1:]: run(p)
