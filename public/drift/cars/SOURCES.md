# Drift Racing playtest car (`?playtest=cars`)

car.glb = "FREE Concept Car 025 - public domain (CC0)" by Unity Fan youtube channel
(https://sketchfab.com/unityfan777), https://sketchfab.com/3d-models/free-concept-car-025-public-domain-cc0-e3a65443d3e44c33b594cec591c01c05
The title says CC0; the license.txt in the download says "SKETCHFAB Standard" (commercial use in any media and
derivative works allowed; the model may not be redistributed on its own). Original concept design, no brand.
Processed in Blender (build file Documents\GameLake\drift\cars\car4_build.blend): merged split vertices, custom normals cleared,
gentle collapse decimation per panel (symmetric) so no holes, smooth by angle; ~170k triangles with the four wheels (meshopt, 2.1 MB).
Split into wheel_fl/fr/rl/rr (tyre, sidewall, rim, chrome cap), scaled to 4.4 m, materials named by role (paint, glass, chrome, rim,
disc, tyre, tyre_wall, trim, blockers, head, lamp_cover, tail_cover, brake_lamp, caliper); the game gives each its own material
(modelCars.ts). One model for every car; paint set per car.
car_m.glb = the same car simplified for phones and the lighter quality levels (gltf-transform simplify --ratio 0.2 --error 0.0015,
then meshopt): ~54k triangles, 0.63 MB.
