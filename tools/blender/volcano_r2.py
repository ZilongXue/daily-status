"""Bake UV textures for the parametric meshes in volcano3d.js.
Run python3 tools/blender/volcano_r2.py [site/models] with Pillow.
"""
import math
from pathlib import Path
import random
import sys
from PIL import Image, ImageDraw

out = Path(sys.argv[1] if len(sys.argv) > 1 else 'site/models')
rng = random.Random(792)
rand = rng.uniform


def tint(c, k):
    return tuple(min(255, int(v*k)) for v in c)


def fronds():
    # Midrib runs top to bottom. Each pinna is folded along its own vein.
    atlas = Image.new('RGBA', (1024, 1024))
    d = ImageDraw.Draw(atlas)
    for i, (count, base) in enumerate([(31, (129, 193, 52)), (22, (72, 174, 70)),
                                       (16, (67, 161, 69)), (12, (154, 204, 57))]):
        x, y = 256+512*(i % 2), 512*(i//2)
        for side in [-1, 1]:
            for j in reversed(range(count)):
                t = .055 + .855*j/count
                f = math.sin(t*math.pi)**.69
                length = (32+199*f)*rand(.85, 1.03)
                sweep = 110-45*t+rand(-12, 13)
                w = (345/count)*(1.3-.5*t)
                c = tint(base, (.74+.39*t)*rand(.88, 1.1))
                for s in [-1, 1]:
                    def xy(u, v):
                        return (x+side*u*length, y+510*t+sweep*u-35*u*(1-u)+v*w)
                    d.polygon([xy(0, 0), xy(.3, -.08), xy(1, 0), xy(.72, .68*s),
                               xy(.28, s), xy(0, .55*s)], tint(c, 1 if s < 0 else .81))
                d.line([xy(0, 0), xy(.34, -.06), xy(.95, 0)], tint(c, 1.16), 2)
        d.polygon([(x-6, y+2), (x+6, y+2), (x, y+506)], (206, 221, 86))
    atlas.save(out/'vo3_fronds.webp', quality=91)


def thatch():
    # Bake combed straw with small grouped bundles, dark roots and sunlit tips.
    tile = Image.new('RGB', (1024, 256), (158, 79, 28))
    d = ImageDraw.Draw(tile)
    for i in range(-4, 264):
        x = i*4
        k = rand(.81, 1.07)*(.96+.08*math.sin(i*.63))
        bend = rand(-7, 7)
        for j in range(32):
            t = j/32
            c = tint((255, 176, 65), k*(.59+.44*math.sin(t*2.6)+.04*t))
            x0 = x+bend*math.sin(t*3)
            d.line((x0, j*8, x+bend*math.sin((t+1/32)*3), j*8+9), c, 6)
            d.line((x0-1, j*8, x0-1, j*8+8), tint(c, 1.17), 1)
    tile.save(out/'vo3_bar.webp', quality=91)


if __name__ == '__main__':
    fronds()
    thatch()
