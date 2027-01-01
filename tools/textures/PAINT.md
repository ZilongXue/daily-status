# Main island material library

Run both commands from the repository root with NumPy and Pillow installed.

```sh
python3 tools/textures/paint.py
python3 tools/textures/paint_parts.py
```

The first builds `site/paint.webp`. Each of its five grayscale planes holds a 4 by 4 grid of 256 px tiles. The loader packs value, two signed slopes and roughness into RGBA8 and height into R8. Midgray corresponds to the original linear albedo. The two arrays occupy 6.67 MiB with mipmaps. No displacement is applied.

The second reads the existing cottage and shipping chest GLBs and builds `site/paint.bin`. Each mesh has a little-endian uint32 vertex count followed by six int16 values per vertex. These encode local UV, signed face coordinates, surface ID and stain. All but the ID use 12 fractional bits. Recheck part order and shingle triangle ranges when changing the models. A count mismatch at runtime leaves that model on its previous material.

## Applying the library

* On by default; `?mat=plain` (or the 🎨 button) switches it off per device. The live `paint` binding from `look3d.js` remains null until both assets decode. Use optional calls so the original path still works.
* For untextured solids, use the existing vertex-color toon material. Call `paint?.board(geometry, seed)` before transforming a box. For soil or wet stones call `paint?.assign("soil", geometry)` or `paint?.assign("wet", geometry)`. Triplanar projections use world coordinates and suit stationary objects.
* A textured mesh can use an authored `paintUV` attribute and a flat `surf` ID with `surfMaterial`. The ID is 10 plus the tile index listed in `paint3d.js`. IDs 26 through 36 select the variants below. UVs stay attached to moving objects. Use the same ID on all three corners of a triangle.
* Preserve the attributes when merging geometry. The static and rigid batchers already do this. For manual merges, each input must have the same attributes. All paint variants share textures, lights and the existing tone mapping.


## Shared layer variants

| Surface ID | Layer | Use |
| --- | --- | --- |
| 26 | River stone | Wet edges of the stream and pool |
| 27 | Oak | Stair tread with nail heads and a rounded polished nose |
| 28, 29 | Clay tile | Barrel caps and staggered dormer courses |
| 30 | Oak | Swept bargeboard grain |
| 31, 32 | Oak | White trim and teal shutters |
| 33, 34 | Brass | Convex seal and darker lantern fittings |
| 35 | Oak | Door with deeper grain in raking light |
| 36 | Brick | Soot-black flue interior |

The main shingles use the clay layer directly. Their face coordinates span the width from −1 to 1 and the head, lip and underside from 0 through 1 to 1.3. The last packed component selects one tint per shingle. The slope, cap and dormer profiles alter lighting only. Surface 3 selects the leaf tile on existing trees and bushes.

The sky reflection is analytic. The direct highlight shares the current light loop and shadow samples. The cottage slope frame, porch light bounce, window glow and waterfall wetness use the current main island placement. Update those anchors in `paint3d.js` if relocating the buildings or waterfall.

The cottage interior and the three outer isles share this library. Each adds its own module in `site/`: `interior_paint3d.js`, `sakura_paint3d.js`, `snow_paint3d.js` and `volcano_paint3d.js`, with `sea_paint3d.js` for the water around every outer isle. They load only on a visit, and a failed download leaves that scene on its previous materials.
