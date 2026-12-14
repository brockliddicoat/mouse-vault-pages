Generated: 2026-12-14T07:54:07.079556+00:00

# G-Wolves HSK Plus

- Slug: `fmm-scan-hsk-plus`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/g-wolves-hsk-plus); original file `hsk-plus.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `75aeb7423bb1da342b1fd92a6a3f4b8a0e895fd11a015fdd59e320357e485b20`. 79,604 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (89.013,59.227,36.002) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000004,0.000000,0.000000)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 20,106 triangles and the lower shell has 9,408. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/fmm-scan-hsk-plus.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 G-Wolves HSK Plus primitive0 | source mesh; contains 29 geometric islands | (-29.61,-44.51,0.00) | (29.61,44.51,36.00) | (-0.88,0.56,12.02) | 79604 | not closed/oriented |

### Geometric bodies and role candidates

29 geometric bodies after reviewed contact separation. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-hsk-plus/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-hsk-plus/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c28 Top shell | top shell candidate | (-29.23,-44.51,3.54) | (29.61,44.23,36.00) | (-0.25,-6.74,19.14) | 20106 | not closed/oriented |
| n0:m0:p0:i0:c27 Bottom shell | bottom shell candidate | (-27.79,-44.51,0.30) | (28.19,41.47,18.74) | (-1.21,-0.43,2.65) | 9408 | not closed/oriented |
| n0:m0:p0:i0:c1 G-Wolves HSK Plus / island 1 | top shell candidate | (-27.20,-26.65,8.74) | (27.58,44.51,35.13) | (0.20,9.16,23.33) | 10377 | not closed/oriented |
| n0:m0:p0:i0:c0 G-Wolves HSK Plus / island 0 | bottom shell candidate | (-24.30,-39.50,0.07) | (28.08,42.97,35.01) | (0.21,7.22,1.29) | 2305 | not closed/oriented |
| n0:m0:p0:i0:c5 Circuit board | pcb | (-26.22,-26.12,6.66) | (26.21,35.69,7.54) | (2.40,4.21,7.10) | 832 | 1546.724 |
| n0:m0:p0:i0:c7 G-Wolves HSK Plus / island 7 | wheel candidate | (-7.81,8.93,4.55) | (9.49,30.82,26.49) | (0.25,19.88,15.52) | 6550 | not closed/oriented |
| n0:m0:p0:i0:c21 G-Wolves HSK Plus / island 21 | skate candidate | (-7.95,-10.97,0.03) | (8.36,7.85,0.75) | (0.21,-1.56,0.44) | 752 | not closed/oriented |
| n0:m0:p0:i0:c26 G-Wolves HSK Plus / island 26 | skate candidate | (-20.01,-39.48,0.10) | (20.46,-28.52,0.71) | (0.23,-34.54,0.42) | 630 | not closed/oriented |
| n0:m0:p0:i0:c18 G-Wolves HSK Plus / island 18 | wheel candidate | (-10.41,14.77,7.51) | (-5.90,24.97,19.61) | (-8.06,19.87,13.56) | 1608 | not closed/oriented |
| n0:m0:p0:i0:c20 G-Wolves HSK Plus / island 20 | skate candidate | (7.47,-38.37,0.00) | (22.22,-22.69,0.72) | (14.58,-30.82,0.36) | 200 | 91.852 |
| n0:m0:p0:i0:c19 G-Wolves HSK Plus / island 19 | skate candidate | (-21.78,-38.38,0.00) | (-7.02,-22.72,0.72) | (-14.13,-30.84,0.36) | 200 | 91.852 |
| n0:m0:p0:i0:c12 G-Wolves HSK Plus / island 12 | unknown | (-9.22,-11.50,1.75) | (9.63,9.85,10.96) | (0.21,-0.93,4.56) | 9046 | not closed/oriented |
| n0:m0:p0:i0:c25 G-Wolves HSK Plus / island 25 | unknown | (-17.29,-27.63,7.46) | (17.72,-13.61,11.98) | (0.22,-20.62,9.72) | 124 | 2135.329 |
| n0:m0:p0:i0:c4 G-Wolves HSK Plus / island 4 | unknown | (-29.61,-8.63,4.33) | (-23.54,19.87,24.35) | (-26.09,4.72,13.69) | 1947 | not closed/oriented |
| n0:m0:p0:i0:c14 G-Wolves HSK Plus / island 14 | unknown | (-5.25,-7.82,4.89) | (5.66,8.39,9.91) | (0.20,0.10,8.49) | 7344 | not closed/oriented |
| n0:m0:p0:i0:c22 G-Wolves HSK Plus / island 22 | unknown | (-20.30,-4.40,7.72) | (-19.29,14.12,22.73) | (-19.80,4.15,14.36) | 28 | 239.250 |
| n0:m0:p0:i0:c10 G-Wolves HSK Plus / island 10 | unknown | (11.79,14.33,8.43) | (17.60,27.14,14.97) | (14.69,20.72,11.82) | 200 | 316.967 |
| n0:m0:p0:i0:c8 G-Wolves HSK Plus / island 8 | unknown | (-17.21,14.32,8.43) | (-11.40,27.12,14.97) | (-14.31,20.70,11.82) | 200 | 316.967 |
| n0:m0:p0:i0:c11 G-Wolves HSK Plus / island 11 | unknown | (11.79,14.34,4.01) | (17.60,27.15,10.23) | (14.69,20.67,8.81) | 404 | 111.353 |
| n0:m0:p0:i0:c9 G-Wolves HSK Plus / island 9 | unknown | (-17.21,14.32,4.01) | (-11.40,27.13,10.23) | (-14.31,20.65,8.81) | 404 | 111.353 |
| n0:m0:p0:i0:c17 G-Wolves HSK Plus / island 17 | unknown | (5.59,16.78,5.22) | (11.79,22.99,14.22) | (8.69,19.89,9.98) | 376 | not closed/oriented |
| n0:m0:p0:i0:c6 G-Wolves HSK Plus / island 6 | unknown | (-4.79,29.83,4.09) | (5.16,35.69,6.74) | (0.19,32.86,5.32) | 5006 | 24.507 |
| n0:m0:p0:i0:c23 G-Wolves HSK Plus / island 23 | unknown | (-23.80,7.51,9.70) | (-17.10,12.22,19.01) | (-21.77,9.86,14.37) | 128 | 134.044 |
| n0:m0:p0:i0:c24 G-Wolves HSK Plus / island 24 | unknown | (-23.80,-2.50,13.69) | (-17.10,2.22,23.00) | (-21.76,-0.14,18.35) | 128 | 134.044 |
| n0:m0:p0:i0:c16 G-Wolves HSK Plus / island 16 | unknown | (-3.38,-25.44,3.02) | (3.82,-19.24,7.17) | (0.22,-22.43,5.80) | 532 | 42.722 |
| n0:m0:p0:i0:c15 G-Wolves HSK Plus / island 15 | unknown | (-2.03,-25.22,4.17) | (2.47,-22.01,6.67) | (0.22,-23.61,5.58) | 188 | 30.116 |
| n0:m0:p0:i0:c2 G-Wolves HSK Plus / island 2 | unknown | (12.69,21.38,14.97) | (16.69,24.39,15.47) | (14.69,22.89,15.22) | 12 | 6.000 |
| n0:m0:p0:i0:c3 G-Wolves HSK Plus / island 3 | unknown | (-16.31,21.37,14.97) | (-12.31,24.37,15.47) | (-14.31,22.87,15.22) | 12 | 6.000 |
| n0:m0:p0:i0:c13 G-Wolves HSK Plus / island 13 | unknown | (-3.75,6.28,10.83) | (-2.76,7.04,11.00) | (-3.16,6.54,10.91) | 557 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c5`, source role `pcb`. Outline bounding size (x × y) **(52.437,61.818) mm**; bbox `((-26.225,-26.124,6.664),(26.212,35.694,7.537))` mm.
- Substrate thickness: **0.873 mm**; method: bare substrate vertical extent. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source meshes on each face: top 0, bottom 0. Geometric nearby-body candidates: top 11, bottom 4. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (-9.290,-7.620,7.101) | 1.100 | 1.084 | round candidate |
| (-8.313,28.380,7.101) | 3.000 | 2.971 | round candidate |
| (-8.315,31.880,7.101) | 1.100 | 1.084 | round candidate |
| (9.711,-10.608,7.101) | 3.000 | 2.971 | round candidate |
| (0.205,-0.714,7.101) | 8.311 | 17.805 | opening/slot |
| (0.193,19.886,7.101) | 11.011 | 18.007 | round candidate |
| (8.687,28.391,7.101) | 3.000 | 2.971 | round candidate |
| (8.685,31.891,7.101) | 1.100 | 1.084 | round candidate |
| (-9.289,-10.620,7.101) | 3.000 | 2.971 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c25 unknown | top | (-17.287,-27.629) | (17.722,-13.606) | 4.513 |
| n0:m0:p0:i0:c12 unknown | bottom | (-9.222,-11.501) | (9.633,9.853) | 9.213 |
| n0:m0:p0:i0:c7 wheel candidate | top | (-7.808,8.933) | (9.493,30.818) | 21.944 |
| n0:m0:p0:i0:c14 unknown | top | (-5.252,-7.820) | (5.659,8.391) | 5.026 |
| n0:m0:p0:i0:c10 unknown | top | (11.788,14.335) | (17.596,27.143) | 6.544 |
| n0:m0:p0:i0:c8 unknown | top | (-17.212,14.317) | (-11.404,27.125) | 6.544 |
| n0:m0:p0:i0:c11 unknown | top | (11.788,14.339) | (17.596,27.145) | 6.214 |
| n0:m0:p0:i0:c9 unknown | top | (-17.212,14.321) | (-11.404,27.127) | 6.214 |
| n0:m0:p0:i0:c6 unknown | bottom | (-4.791,29.833) | (5.161,35.691) | 2.651 |
| n0:m0:p0:i0:c18 wheel candidate | top | (-10.409,14.770) | (-5.904,24.971) | 12.097 |
| n0:m0:p0:i0:c16 unknown | bottom | (-3.382,-25.441) | (3.820,-19.237) | 4.152 |
| n0:m0:p0:i0:c17 unknown | top | (5.591,16.782) | (11.794,22.992) | 9.005 |
| n0:m0:p0:i0:c23 unknown | top | (-23.802,7.507) | (-17.104,12.220) | 9.306 |
| n0:m0:p0:i0:c22 unknown | top | (-20.304,-4.395) | (-19.292,14.122) | 15.010 |
| n0:m0:p0:i0:c15 unknown | bottom | (-2.032,-25.215) | (2.470,-22.010) | 2.504 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](fmm-scan-hsk-plus/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-hsk-plus/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-hsk-plus/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-hsk-plus/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
