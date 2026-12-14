Generated: 2026-12-14T08:05:58.435352+00:00

# FineMax Noah

- Slug: `finemax-noah`; brand: **FineMax**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=finemax-noah); original file `finemax-noah.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `dd9e699d66c1b724a61686278071e9d77e2b4d27a4f415127154038643d2523c`. 437,160 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (122.402,66.188,37.782) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.001167,-0.300000,5.231486)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 183,442 triangles and the lower shell has 55,924. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-finemax-noah.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 34 geometric islands | (-33.09,-61.20,0.00) | (33.09,61.20,37.78) | (1.76,-7.38,13.71) | 437160 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-33.09,-61.20,0.00) | (33.09,61.20,37.78) | (1.76,-7.38,13.71) | 437160 | not closed/oriented |

### Geometric bodies and role candidates

34 geometric bodies after reviewed contact separation. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](finemax-noah/parts-1.md). Machine-readable: [parts-1.json](finemax-noah/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c32 Top shell | top shell candidate | (-33.09,-61.04,1.80) | (33.09,61.20,37.78) | (0.18,0.37,18.79) | 183442 | not closed/oriented |
| n0:m0:p0:i0:c33 Bottom shell | bottom shell candidate | (-32.88,-56.30,0.30) | (32.88,61.03,21.84) | (0.06,0.04,2.42) | 55924 | not closed/oriented |
| n0:m0:p0:i0:c18 shell 4 | shell | (0.41,-61.20,10.19) | (28.48,15.38,36.98) | (14.85,-25.02,24.94) | 48307 | not closed/oriented |
| n0:m0:p0:i0:c2 shell 27 | shell | (-28.48,-61.20,10.19) | (-0.41,15.38,36.98) | (-14.69,-25.87,24.94) | 48117 | not closed/oriented |
| n0:m0:p0:i0:c30 pcb_assembly 8 | pcb_assembly | (-23.65,-53.09,4.00) | (23.55,9.64,7.10) | (-1.50,-20.07,6.71) | 1996 | 1210.513 |
| n0:m0:p0:i0:c15 pcb_assembly 2 | pcb_assembly | (-2.50,-24.43,13.15) | (30.13,27.55,21.90) | (16.36,0.99,16.77) | 4378 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | skate candidate | (-16.78,15.72,1.60) | (16.83,42.52,1.70) | (0.02,28.84,1.65) | 180 | 66.673 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (15.41,-47.52,0.00) | (24.00,-38.93,0.60) | (19.71,-43.23,0.30) | 618 | 34.051 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-24.01,-47.52,0.00) | (-15.42,-38.93,0.60) | (-19.71,-43.23,0.30) | 618 | 34.050 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | skate candidate | (-4.30,47.17,0.00) | (4.28,55.76,0.60) | (0.00,51.47,0.30) | 618 | 34.042 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | skate candidate | (-29.72,25.58,0.00) | (-21.13,34.17,0.60) | (-25.42,29.87,0.30) | 618 | 34.039 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | skate candidate | (21.12,25.58,0.00) | (29.70,34.17,0.60) | (25.42,29.87,0.30) | 618 | 34.039 |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (22.10,-28.75,4.47) | (31.14,15.59,25.42) | (26.58,-5.92,15.46) | 11171 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-10.00,13.74,3.30) | (10.00,45.74,9.30) | (0.00,29.74,6.30) | 12 | 3839.745 |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (-11.50,-46.73,7.35) | (11.00,-25.24,28.85) | (-0.34,-35.99,18.10) | 2912 | 710.549 |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-9.43,-13.53,1.56) | (9.43,7.81,10.76) | (-0.00,-2.67,4.36) | 19173 | not closed/oriented |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-2.95,-47.19,6.90) | (2.95,-24.78,29.31) | (0.00,-35.99,18.10) | 27023 | not closed/oriented |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | unknown | (6.75,-41.97,3.48) | (13.55,-30.00,22.19) | (10.43,-35.99,14.22) | 2344 | not closed/oriented |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-5.45,-11.21,4.70) | (5.46,3.88,9.21) | (0.04,-3.81,8.60) | 4128 | not closed/oriented |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (12.50,-19.06,13.05) | (22.15,-6.26,21.80) | (17.85,-12.89,18.64) | 3247 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-22.73,26.37,6.05) | (22.74,31.86,10.00) | (0.00,29.12,8.74) | 3520 | not closed/oriented |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | unknown | (14.00,-45.44,4.10) | (19.80,-32.64,14.45) | (16.90,-39.05,10.58) | 708 | 426.939 |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (-13.00,-40.44,4.10) | (-7.20,-27.63,14.45) | (-10.10,-34.05,10.58) | 708 | 426.767 |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-19.80,-45.44,4.10) | (-14.00,-32.64,14.45) | (-16.90,-39.05,10.58) | 708 | 426.636 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (-4.48,-51.20,3.24) | (4.48,-43.56,7.50) | (-0.00,-47.51,4.94) | 1559 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-4.48,-54.00,3.24) | (4.48,-46.36,7.50) | (-0.00,-50.31,4.94) | 1558 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (11.43,-7.81,0.30) | (23.57,-1.81,6.50) | (17.50,-4.81,3.10) | 3174 | not closed/oriented |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (12.17,-7.81,0.30) | (24.32,-1.81,6.50) | (18.25,-4.81,3.10) | 3175 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (10.67,-7.81,0.30) | (22.81,-1.81,6.50) | (16.75,-4.81,3.10) | 3174 | not closed/oriented |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-24.59,-11.80,0.30) | (-10.40,-3.26,4.00) | (-17.50,-5.68,1.98) | 1548 | 70.534 |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-2.50,-22.16,16.10) | (2.50,-18.16,21.90) | (-0.00,-20.13,19.00) | 32 | 92.675 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (13.57,-10.86,5.00) | (21.42,-6.61,7.00) | (17.49,-9.14,5.76) | 300 | 33.530 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-1.61,-21.07,21.90) | (1.61,-19.24,30.59) | (0.00,-20.15,25.29) | 1220 | 36.563 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-1.25,-18.35,0.30) | (1.25,-15.86,4.90) | (0.00,-17.11,2.81) | 332 | 16.238 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c30`, source role `pcb_assembly`. Outline bounding size (x × y) **(47.204,62.729) mm**; bbox `((-23.650,-53.087,3.997),(23.553,9.642,7.098))` mm.
- Substrate thickness: **0.600 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source meshes on each face: top 0, bottom 0. Geometric nearby-body candidates: top 7, bottom 9. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (16.902,-44.085,6.800) | 1.001 | 1.001 | round candidate |
| (12.000,0.746,6.800) | 1.203 | 1.203 | round candidate |
| (17.000,0.745,6.800) | 3.392 | 3.392 | round candidate |
| (-0.000,-3.422,6.800) | 8.599 | 18.223 | opening/slot |
| (-10.100,-39.085,6.800) | 1.001 | 1.001 | round candidate |
| (-16.899,-44.085,6.800) | 1.001 | 1.001 | round candidate |
| (-16.899,-39.034,6.800) | 1.001 | 1.001 | round candidate |
| (-10.100,-34.035,6.800) | 1.001 | 1.001 | round candidate |
| (-16.899,-33.985,6.800) | 1.001 | 1.001 | round candidate |
| (-10.100,-28.985,6.800) | 1.001 | 1.001 | round candidate |
| (-11.999,0.746,6.800) | 1.203 | 1.203 | round candidate |
| (-16.998,0.745,6.800) | 3.385 | 3.392 | round candidate |
| (0.136,-35.014,6.800) | 14.300 | 15.002 | round candidate |
| (11.001,-23.285,6.800) | 3.482 | 3.497 | round candidate |
| (16.902,-33.985,6.800) | 1.001 | 1.001 | round candidate |
| (16.902,-39.034,6.800) | 1.001 | 1.001 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c24 unknown | top | (-11.502,-46.729) | (11.002,-25.242) | 21.495 |
| n0:m0:p0:i0:c26 unknown | bottom | (-9.425,-13.534) | (9.425,7.811) | 9.197 |
| n0:m0:p0:i0:c25 unknown | top | (-5.450,-11.211) | (5.458,3.881) | 4.513 |
| n0:m0:p0:i0:c23 unknown | top | (-2.947,-47.193) | (2.947,-24.779) | 22.414 |
| n0:m0:p0:i0:c19 unknown | bottom | (-24.592,-11.801) | (-10.404,-3.261) | 3.698 |
| n0:m0:p0:i0:c28 unknown | top | (6.750,-41.970) | (13.549,-30.001) | 18.708 |
| n0:m0:p0:i0:c29 unknown | top | (13.998,-45.437) | (19.803,-32.638) | 10.348 |
| n0:m0:p0:i0:c21 unknown | top | (-12.996,-40.438) | (-7.199,-27.633) | 10.348 |
| n0:m0:p0:i0:c22 unknown | top | (-19.795,-45.437) | (-13.998,-32.638) | 10.348 |
| n0:m0:p0:i0:c1 unknown | bottom | (10.673,-7.811) | (22.814,-1.812) | 6.201 |
| n0:m0:p0:i0:c0 unknown | bottom | (12.175,-7.811) | (24.315,-1.812) | 6.201 |
| n0:m0:p0:i0:c13 unknown | bottom | (11.427,-7.811) | (23.568,-1.812) | 6.201 |
| n0:m0:p0:i0:c20 unknown | bottom | (-4.479,-53.999) | (4.479,-46.363) | 4.259 |
| n0:m0:p0:i0:c27 unknown | bottom | (-4.479,-51.197) | (4.479,-43.561) | 4.259 |
| n0:m0:p0:i0:c9 unknown | bottom | (13.572,-10.860) | (21.424,-6.608) | 2.002 |
| n0:m0:p0:i0:c12 unknown | bottom | (-1.251,-18.353) | (1.251,-15.858) | 4.602 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](finemax-noah/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](finemax-noah/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](finemax-noah/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](finemax-noah/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
