Generated: 2026-11-13T08:06:52.675990+00:00

# Keychron G9 HE · official STEP assembly

- Slug: `official-keychron-g9-he-step-assembly`; brand: **Keychron**; category: **partial**.
- Source / credit: [Keychron official hardware design](https://raw.githubusercontent.com/Keychron/Keychron-Keyboards-Hardware-Design/2136ddd4153dd35a431f10e7bbd8c6170627cedb/Mice/G9%20HE/README.md); original file `Keychron_G9_HE_Mouse-20260918.stp`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `a29b26d4caee72f91f6ca370a6316784655ab55741c7f05408c2a3f5717ea270`. 2,246,223 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (117.917,61.561,39.036) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.000006,-19.517860,0.000004)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 315,084 triangles and the lower shell has 331,068. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/official-keychron-g9-he-step-assembly.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 official-keychron-g9-he-step-assembly primitive0 | source mesh; contains 13 geometric islands | (-30.78,-58.96,0.00) | (30.78,58.96,39.04) | (1.42,-5.25,14.82) | 2246217 | not closed/oriented |
| node0:  / mesh0 official-keychron-g9-he-step-assembly primitive1 | source mesh; contains 2 geometric islands | (-24.56,-43.70,3.59) | (25.22,-43.02,3.60) | (0.00,0.00,0.00) | 6 | not closed/oriented |

### Geometric bodies and role candidates

15 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](official-keychron-g9-he-step-assembly/parts-1.md). Machine-readable: [parts-1.json](official-keychron-g9-he-step-assembly/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 shell 0 | bottom shell candidate | (-30.78,-57.74,0.30) | (30.78,58.96,39.04) | (0.21,0.20,13.04) | 648944 | not closed/oriented |
| n0:m0:p0:i0:c9 shell 11 | shell | (-28.18,-58.96,11.98) | (-0.30,14.83,38.45) | (-14.01,-26.54,26.62) | 109312 | not closed/oriented |
| n0:m0:p0:i0:c8 shell 4 | shell | (0.30,-58.96,11.98) | (28.19,14.83,38.45) | (14.01,-26.54,26.62) | 108413 | not closed/oriented |
| n0:m0:p0:i0:c3 official-keychron-g9-he-step-assembly / island 3 | skate candidate | (-24.79,35.74,0.00) | (24.79,54.69,0.60) | (0.00,43.78,0.30) | 1270 | 433.734 |
| n0:m0:p0:i0:c5 official-keychron-g9-he-step-assembly / island 5 | skate candidate | (-24.70,-47.43,0.00) | (24.70,-33.43,0.60) | (0.00,-39.27,0.30) | 1236 | 321.856 |
| n0:m0:p0:i0:c12 official-keychron-g9-he-step-assembly / island 12 | skate candidate | (-6.80,-12.94,0.10) | (6.80,6.56,0.70) | (0.00,-3.19,0.42) | 1784 | 66.251 |
| n0:m0:p0:i0:c4 official-keychron-g9-he-step-assembly / island 4 | unknown | (21.90,-25.14,6.40) | (30.55,14.61,26.50) | (25.26,-5.66,17.48) | 24552 | 695.074 |
| n0:m0:p0:i0:c2 official-keychron-g9-he-step-assembly / island 2 | unknown | (-12.10,-45.27,9.32) | (10.28,-23.11,31.48) | (-0.39,-34.19,20.40) | 86958 | 656.837 |
| n0:m0:p0:i0:c7 official-keychron-g9-he-step-assembly / island 7 | unknown | (-3.00,-45.94,8.65) | (3.00,-22.44,32.15) | (0.00,-34.19,20.40) | 1218300 | 485.784 |
| n0:m0:p0:i0:c6 official-keychron-g9-he-step-assembly / island 6 | unknown | (19.20,-30.04,16.20) | (28.60,14.41,24.40) | (22.32,-12.60,18.51) | 4570 | 340.433 |
| n0:m0:p0:i0:c1 official-keychron-g9-he-step-assembly / island 1 | unknown | (7.35,-11.40,0.80) | (17.30,5.03,6.65) | (12.24,-3.19,2.84) | 13028 | not closed/oriented |
| n0:m0:p0:i0:c10 official-keychron-g9-he-step-assembly / island 10 | unknown | (-17.50,-9.69,0.80) | (-11.50,3.31,5.00) | (-14.45,-3.19,2.96) | 17034 | 111.841 |
| n0:m0:p0:i0:c11 official-keychron-g9-he-step-assembly / island 11 | unknown | (21.55,-29.14,17.10) | (29.95,-24.64,19.90) | (25.41,-26.89,18.50) | 10816 | 39.992 |
| n0:m0:p1:i1:c0 official-keychron-g9-he-step-assembly / island 0 | unknown | (25.21,-43.03,3.60) | (25.22,-43.02,3.60) | (0.00,0.00,0.00) | 2 | not closed/oriented |
| n0:m0:p1:i1:c1 official-keychron-g9-he-step-assembly / island 1 | unknown | (-24.56,-43.70,3.59) | (-24.56,-43.69,3.59) | (0.00,0.00,0.00) | 4 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](official-keychron-g9-he-step-assembly/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](official-keychron-g9-he-step-assembly/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](official-keychron-g9-he-step-assembly/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
