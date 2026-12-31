#!/usr/bin/env python3
"""生成 site/detail.webp：主岛材质的四张可平铺细节图（v70）。

2×2 拼在一张 1024 图里，每格 512：左上 石头、右上 木头、左下 树叶、右下 泥土 / 灰泥。
通道：R = 明暗倍率（128 = 不变），G / B = 切线空间法线 xy（128 = 平）。
site/look3d.js 读进来拆成一张数组贴图，按世界坐标三向投影贴到模型上，所以模型不用展 UV。

用法：python3 tools/textures/detail.py [输出文件]      依赖 numpy scipy pillow
"""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, median_filter
from scipy.spatial import cKDTree

N = 512
rng = np.random.default_rng(66)
yy, xx = np.mgrid[0:N, 0:N]


def blur(a, s):
    return gaussian_filter(a, s, mode="wrap")


def norm(a):
    return (a - a.min()) / (np.ptp(a) + 1e-9)


def noise(sx, sy=None):
    """可平铺的柔和噪声，约 0..1（按标准差归一，均值 0.5）"""
    a = blur(rng.standard_normal((N, N)), (sy or sx, sx))
    return np.clip(0.5 + a / (a.std() * 5), 0, 1)


def fbm(s, octaves=4):
    out, amp, tot = 0, 1.0, 0
    for i in range(octaves):
        out = out + noise(s / 2 ** i) * amp
        tot += amp
        amp *= 0.55
    return out / tot


def worley(n, jitter=(0, 0), stretch=1.0):
    """可平铺的细胞图：最近距离、次近距离、细胞编号"""
    p = rng.random((n, 2)) * N
    tiled = np.concatenate([p + [i * N, j * N] for i in (-1, 0, 1) for j in (-1, 0, 1)])
    ids = np.tile(np.arange(n), 9)
    q = np.stack([(xx + jitter[0]).ravel(), (yy + jitter[1]).ravel()], 1) * [1, stretch]
    d, k = cKDTree(tiled * [1, stretch]).query(q, k=2)
    return d[:, 0].reshape(N, N), d[:, 1].reshape(N, N), ids[k[:, 0]].reshape(N, N)


def pack(albedo, height, bump):
    """albedo：1 = 不变；height：越大越凸；返回 uint8 RGB"""
    gx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) * bump
    gy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) * bump
    albedo = albedo / albedo.mean()
    rgb = np.stack([albedo * 128, 128 - gx * 127, 128 - gy * 127], -1)
    return np.clip(rgb, 0, 255).astype(np.uint8)


def stone():
    wob = ((noise(22) - 0.5) * 90, (noise(22) - 0.5) * 90)
    d1, d2, cid = worley(13, wob)
    crack = np.clip((d2 - d1) / 9, 0, 1)            # 大块之间的缝
    e1, e2, _ = worley(70, wob)
    chip = np.clip((e2 - e1) / 7, 0, 1)             # 小碎面
    facet = rng.random(13)[cid]
    grain = fbm(26)
    pits = np.clip((noise(2.2) - 0.66) * 6, 0, 1)
    h = blur(crack, 1.5) * 0.55 + blur(chip, 2) * 0.12 + grain * 0.8 - pits * 0.12
    a = 0.80 + 0.20 * blur(crack, 1.2) + (facet - 0.5) * 0.16 + (grain - 0.5) * 0.75 - pits * 0.12
    a += np.clip(h - blur(h, 5), 0, 1) * 0.9        # 棱边提亮，像干刷
    return pack(median_filter(a, 3, mode="wrap"), blur(h, 0.8), 5.5)


def wood():                                          # 木纹竖着走（v 方向）
    warp = (noise(26, 90) - 0.5) * 150
    x = (xx + warp)
    rings = 0.5 + 0.5 * np.sin(x / N * 2 * np.pi * 11)
    fib = noise(1.6, 60) * 0.6 + noise(4, 110) * 0.4
    lines = np.clip((noise(1.3, 46) - 0.63) * 8, 0, 1)
    h = rings ** 2 * 0.25 + fib * 0.5 - lines * 0.3
    a = 0.90 + rings * 0.10 + (fib - 0.5) * 0.42 - lines * 0.16 + (fbm(50, 2) - 0.5) * 0.35
    return pack(blur(a, 0.8), blur(h, 1.0), 3.2)


def leaf():                                          # 一片片叠着的叶子笔触
    a = np.full((N, N), 0.72)
    h = np.zeros((N, N))
    for layer, (count, size) in enumerate([(420, 25), (420, 22), (340, 19)]):
        for _ in range(count):
            cx, cy, t = rng.random() * N, rng.random() * N, rng.random() * np.pi * 2
            s = size * (0.75 + rng.random() * 0.5)
            r = int(s) + 2
            ix, iy = np.arange(int(cx) - r, int(cx) + r + 1), np.arange(int(cy) - r, int(cy) + r + 1)
            X, Y = np.meshgrid(ix - cx, iy - cy)
            u, v = (X * np.cos(t) + Y * np.sin(t)) / s, (-X * np.sin(t) + Y * np.cos(t)) / s
            w = 0.42 * np.clip(1 - u * u, 0, 1) ** 0.8  # 两头尖的叶形
            m = np.clip((w - np.abs(v)) * s / 1.6, 0, 1) * (np.abs(u) < 1)
            sel = np.ix_(iy % N, ix % N)
            tone = 0.74 + layer * 0.12 + rng.random() * 0.2 + u * 0.1 - (np.abs(v) < 0.035) * 0.09
            a[sel] = a[sel] * (1 - m) + tone * m
            h[sel] = h[sel] * (1 - m) + (layer * 0.25 + 0.35 * (1 - np.abs(v) / 0.42) + 0.1 * u) * m
    return pack(blur(a, 0.7), blur(h, 1.4), 3.2)


def grit():                                          # 泥土、灰泥、瓦面：斑驳 + 小颗粒
    big, mid = fbm(48), fbm(12, 3)
    g1, g2, gid = worley(900)
    keep = rng.random(900)[gid] > 0.72
    peb = np.clip(1 - g1 / 6.5, 0, 1) * keep
    h = mid * 0.9 + np.sqrt(peb) * 0.28
    a = 0.9 + (big - 0.5) * 0.7 + (mid - 0.5) * 0.6 + peb * 0.12 - np.clip((noise(1.7) - 0.68) * 5, 0, 1) * 0.12
    return pack(a, blur(h, 0.9), 4.5)


out = np.zeros((N * 2, N * 2, 3), np.uint8)
for i, f in enumerate([stone, wood, leaf, grit]):
    out[(i // 2) * N:(i // 2 + 1) * N, (i % 2) * N:(i % 2 + 1) * N] = f()
path = sys.argv[1] if len(sys.argv) > 1 else "site/detail.webp"
Image.fromarray(out).save(path, quality=82, method=6)
print(path, "R 均值", [round(float(out[(i // 2) * N:(i // 2 + 1) * N, (i % 2) * N:(i % 2 + 1) * N, 0].mean()), 1) for i in range(4)])
