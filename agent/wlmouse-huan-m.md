Generated: 2026-11-13T08:06:52.675990+00:00

# WLMOUSE Huan M

- Slug: `wlmouse-huan-m`; brand: **WLMOUSE**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=wlmouse-huan-m); original file `wlmouse-huan-m.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `43e5844551bf830201adf6583afa0b28b8915922d2b60e2661f209def6cbb323`. 228,585 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (121.851,63.057,38.892) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(-0.225631,-0.326393,3.328755)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 45,859 triangles and the lower shell has 68,207. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-wlmouse-huan-m.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 11 geometric islands | (-31.53,-60.93,0.00) | (31.53,60.93,38.89) | (-1.06,4.42,15.00) | 228585 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.53,-60.93,0.00) | (31.53,60.93,38.89) | (-1.06,4.42,15.00) | 228585 | not closed/oriented |

### Geometric bodies and role candidates

11 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](wlmouse-huan-m/parts-1.md). Machine-readable: [parts-1.json](wlmouse-huan-m/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 shell 0 | bottom shell candidate | (-31.53,-60.93,0.00) | (31.53,60.81,38.89) | (0.00,-0.99,12.44) | 118504 | not closed/oriented |
| n0:m0:p0:i0:c10 shell 2 | top shell candidate | (-30.22,-25.24,12.09) | (30.22,60.93,38.84) | (0.00,21.76,27.83) | 28184 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | wheel candidate | (-11.15,22.58,7.21) | (13.00,47.09,31.72) | (0.23,34.83,19.46) | 10156 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | wheel candidate | (-2.58,22.47,7.10) | (2.59,47.20,31.83) | (0.00,34.84,19.44) | 34175 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (3.94,-56.55,0.01) | (28.13,-28.97,0.91) | (16.96,-43.89,0.48) | 4256 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | skate candidate | (-28.13,-56.55,0.00) | (-3.94,-28.97,0.91) | (-16.96,-43.92,0.46) | 4232 | 247.215 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | skate candidate | (-25.42,28.39,0.00) | (-2.82,51.02,0.93) | (-15.56,41.15,0.48) | 4020 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-30.92,-16.19,6.33) | (-23.04,26.36,26.17) | (-26.06,5.09,16.98) | 10342 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-4.50,42.53,3.46) | (4.50,50.33,7.71) | (0.00,46.60,5.10) | 14359 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (24.04,30.49,19.23) | (26.61,31.93,21.35) | (25.46,31.30,20.38) | 50 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (21.43,31.93,15.72) | (28.52,32.34,21.20) | (24.31,32.19,20.17) | 307 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](wlmouse-huan-m/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](wlmouse-huan-m/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](wlmouse-huan-m/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
