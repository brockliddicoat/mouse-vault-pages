Generated: 2026-11-13T08:06:52.675990+00:00

# Fantech Tanto Pro

- Slug: `fantech-tanto-pro`; brand: **Fantech**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=fantech-tanto-pro); original file `fantech-tanto.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `f37ba05e92a0acc99cf03d7a55b8656623df755ad2c1e4d6ca11dacb3c34ec5b`. 71,390 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (123.233,64.133,37.151) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.707882,-0.400504,3.071247)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 12,694 triangles and the lower shell has 12,633. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-fantech-tanto-pro.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 20 geometric islands | (-32.07,-61.62,0.00) | (32.07,61.62,37.15) | (0.96,-5.93,13.80) | 71390 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.07,-61.62,0.00) | (32.07,61.62,37.15) | (0.96,-5.93,13.80) | 71390 | not closed/oriented |

### Geometric bodies and role candidates

20 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fantech-tanto-pro/parts-1.md). Machine-readable: [parts-1.json](fantech-tanto-pro/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c12 shell 0 | bottom shell candidate | (-32.07,-59.95,0.30) | (32.07,61.62,37.15) | (0.25,-0.61,12.47) | 25327 | not closed/oriented |
| n0:m0:p0:i0:c11 shell 2 | shell | (0.08,-61.62,10.68) | (28.99,22.20,36.10) | (14.74,-24.36,25.46) | 2044 | 2162.178 |
| n0:m0:p0:i0:c10 shell 16 | shell | (-29.22,-61.41,10.82) | (-0.31,22.40,36.23) | (-14.94,-24.16,25.60) | 2034 | 2163.603 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | skate candidate | (-12.79,-7.39,1.40) | (12.82,58.87,1.40) | (0.01,29.91,1.40) | 157 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-25.30,-49.48,0.00) | (25.29,-35.92,0.60) | (-0.01,-41.44,0.30) | 152 | 313.899 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (15.19,24.16,0.00) | (27.45,48.79,0.60) | (20.41,34.81,0.30) | 124 | 141.513 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-27.47,24.16,0.00) | (-15.20,48.79,0.60) | (-20.43,34.81,0.30) | 118 | 141.461 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (21.85,-27.93,5.35) | (31.52,16.07,25.14) | (26.16,-7.82,16.28) | 1654 | 963.746 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-12.01,-44.93,8.60) | (9.74,-21.34,32.20) | (-0.33,-33.13,20.40) | 2354 | 944.164 |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-9.43,-14.07,1.51) | (9.42,7.28,10.71) | (-0.02,-3.30,4.31) | 5135 | not closed/oriented |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-3.01,-45.53,8.00) | (2.99,-20.74,32.80) | (-0.01,-33.13,20.40) | 25963 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-6.51,-61.24,9.02) | (6.49,-46.20,22.53) | (-0.01,-53.10,15.79) | 681 | not closed/oriented |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-5.26,-9.14,16.95) | (5.24,-6.13,36.07) | (-0.01,-7.61,25.59) | 242 | 483.684 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-4.48,-49.78,3.14) | (4.46,-42.01,7.30) | (-0.01,-45.86,4.75) | 3980 | not closed/oriented |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-21.35,-2.44,0.40) | (-14.26,10.67,6.20) | (-17.63,4.26,3.05) | 478 | 201.863 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (13.84,-9.59,0.40) | (21.74,9.80,6.30) | (17.79,1.85,2.49) | 626 | 133.312 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-6.51,4.28,0.10) | (6.49,6.79,0.70) | (-0.01,5.54,0.40) | 64 | 18.996 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-4.20,-8.34,31.77) | (4.19,-6.83,32.16) | (-0.00,-7.61,31.97) | 17 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-2.21,-44.24,4.00) | (-1.39,-43.43,4.39) | (-1.80,-43.83,4.19) | 120 | 0.149 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (1.37,-44.24,4.00) | (2.19,-43.43,4.39) | (1.78,-43.83,4.19) | 120 | 0.149 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fantech-tanto-pro/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fantech-tanto-pro/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fantech-tanto-pro/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
