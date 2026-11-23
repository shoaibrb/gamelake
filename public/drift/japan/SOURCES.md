# Drift Racing: Sakura City's Japanese streets (playtest `?playtest=env`)

Surface scans for src/games/drift/japan.ts, all Poly Haven (polyhaven.com), CC0. Downloaded at 1k on Shoaib's PC
(Documents\GameLake\drift\japan\tex), cut to 512 px webp here; the roof recoloured to charcoal kawara, the walls,
shutter and tin made neutral so each building tints them. `<name>_c.webp` = colour, `<name>_n.webp` = normal (OpenGL).

| File     | Poly Haven asset           | Covers (m) |
|----------|----------------------------|------------|
| roof     | roof_tiles_14              | 1.5        |
| wood     | dark_wooden_planks         | 2          |
| plaster  | white_plaster_02           | 1          |
| tile     | rectangular_facade_tiles   | 2          |
| wtile    | long_white_tiles           | 1.27       |
| shutter  | painted_metal_shutter      | 2          |
| tin      | corrugated_iron_02         | 2.7        |
| concrete | plaster_grey_04            | 1.5        |

The lattice fronts, slatted windows, noren, AC units, vending machine, shop windows and signs are drawn at run time
(canvas textures in japan.ts); the sign words are ordinary Japanese shop words, no brands.
