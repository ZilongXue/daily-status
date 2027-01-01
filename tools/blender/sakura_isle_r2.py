"""Run /opt/bl/bin/python tools/blender/sakura_isle_r2.py site/models."""
from math import cos, sin
from pathlib import Path
import random
import subprocess
import sys

from sakura_v75 import (start, sculpt, puff, azalea_flowers, join, paint,
                        export, OUT, bmesh, noise, Vector, hexc)


def cushion():
    """A flattened spray of blossom. Tint and layer on boughs in game."""
    start(382)
    bm = bmesh.new()
    puff(bm, (0, 0, 0), 0.78, 0.43)
    u = random.uniform
    for j in range(15):
        a = j * 2.4
        x, y, z = 0.68*cos(a), 0.57*sin(a), u(-0.08, 0.09)
        puff(bm, (x, y, z), u(0.26, 0.42), 0.63)
        for k in range(5):
            puff(bm, (x + 0.29*cos(k*2.4), y + 0.26*sin(k*2.4),
                      z + u(-0.12, 0.16)), u(0.1, 0.18), 0.8)
    pad = sculpt(bm, 0.04, 840, lambda p: 0.036*noise.noise(p*8) + 0.022*noise.noise(p*19))

    def color(p, n):
        k = 0.52 + p.z*0.86 + n.z*0.28 + noise.noise(p*6)*0.19
        return Vector(hexc(0xCA537C)).lerp(Vector(hexc(0xFFE1E5)), min(1, max(0, k)))

    paint(pad, color)
    flowers = azalea_flowers(pad, 11, 0.092)
    export("sk3_spray", [join([pad, flowers], "spray")])
    subprocess.run([sys.executable, Path(__file__).with_name("quantize.py"),
                    f"{OUT}/sk3_spray.glb"], check=True)


if __name__ == "__main__":
    cushion()
