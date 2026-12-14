Generated: 2026-11-13T07:48:11.240427+00:00

# Keychron G2 · official STEP assembly

- Slug: `official-keychron-g2-step-assembly`; brand: **Keychron**; category: **almost complete**.
- Source / credit: [Keychron official hardware design](https://github.com/Keychron/Keychron-Keyboards-Hardware-Design/tree/main/Mice/G2); original file `G2-20240604.stp`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `ef65cca9b06a3cbb278e5fc22fba4251566996138517c1a2f28424d13033e65a`. 2,300,080 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (141.126,62.615,38.209) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.000002,-19.104517,0.000008)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 263,006 triangles and the lower shell has 392,872. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/official-keychron-g2-step-assembly.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 official-keychron-g2-step-assembly primitive0 | source mesh; contains 33 geometric islands | (-31.31,-70.56,0.00) | (31.31,70.56,38.21) | (-1.28,-7.34,12.97) | 2300080 | not closed/oriented |

### Geometric bodies and role candidates

33 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](official-keychron-g2-step-assembly/parts-1.md). Machine-readable: [parts-1.json](official-keychron-g2-step-assembly/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c1 shell 0 | bottom shell candidate | (-31.31,-70.56,0.30) | (31.31,46.87,38.21) | (-0.41,-12.52,13.49) | 673688 | not closed/oriented |
| n0:m0:p0:i0:c27 main PCB body (FR4 assumed) | pcb | (-25.59,-35.24,5.60) | (23.20,39.76,7.40) | (1.37,-1.14,7.00) | 3432 | 2115.414 |
| n0:m0:p0:i0:c15 battery placeholder (600 mAh capacity; exact cell unknown) | battery | (-16.00,-55.04,8.30) | (16.00,-35.04,18.30) | (0.00,-45.04,13.30) | 12 | 6399.996 |
| n0:m0:p0:i0:c9 official-keychron-g2-step-assembly / island 9 | wheel candidate | (-10.08,12.36,5.40) | (12.10,34.36,27.40) | (0.19,23.36,16.40) | 48534 | 1359.079 |
| n0:m0:p0:i0:c10 official-keychron-g2-step-assembly / island 10 | wheel candidate | (-3.05,11.61,4.65) | (3.05,35.11,28.15) | (0.00,23.36,16.40) | 781436 | 1078.633 |
| n0:m0:p0:i0:c25 official-keychron-g2-step-assembly / island 25 | skate candidate | (-23.39,28.76,0.00) | (23.39,41.15,0.60) | (-0.00,34.34,0.30) | 1396 | 293.126 |
| n0:m0:p0:i0:c31 official-keychron-g2-step-assembly / island 31 | wheel candidate | (6.80,14.81,3.90) | (12.60,27.61,14.75) | (9.70,21.21,10.89) | 1428 | 429.036 |
| n0:m0:p0:i0:c11 official-keychron-g2-step-assembly / island 11 | skate candidate | (-27.35,-60.44,0.00) | (-10.70,-36.58,0.60) | (-17.83,-46.65,0.30) | 1232 | 180.837 |
| n0:m0:p0:i0:c12 official-keychron-g2-step-assembly / island 12 | skate candidate | (10.70,-60.44,0.00) | (27.35,-36.58,0.60) | (17.83,-46.65,0.30) | 1230 | 180.833 |
| n0:m0:p0:i0:c18 official-keychron-g2-step-assembly / island 18 | skate candidate | (-6.80,-20.63,0.10) | (6.80,-1.14,0.70) | (0.00,-10.89,0.42) | 10620 | 66.133 |
| n0:m0:p0:i0:c4 official-keychron-g2-step-assembly / island 4 | unknown | (-26.97,-27.74,10.46) | (-0.40,47.41,35.47) | (-13.42,13.43,24.12) | 65216 | not closed/oriented |
| n0:m0:p0:i0:c2 official-keychron-g2-step-assembly / island 2 | unknown | (0.40,-27.74,10.46) | (26.98,47.41,35.47) | (13.42,13.43,24.11) | 63466 | not closed/oriented |
| n0:m0:p0:i0:c17 official-keychron-g2-step-assembly / island 17 | unknown | (-7.25,-59.18,1.60) | (7.25,-40.68,7.60) | (0.00,-50.46,4.70) | 23764 | not closed/oriented |
| n0:m0:p0:i0:c6 official-keychron-g2-step-assembly / island 6 | unknown | (-25.80,-34.55,16.98) | (25.85,16.65,17.78) | (-9.37,-5.80,17.38) | 2234 | 682.427 |
| n0:m0:p0:i0:c3 official-keychron-g2-step-assembly / island 3 | unknown | (-29.99,-26.09,7.90) | (-22.31,15.65,26.12) | (-25.72,-5.40,17.84) | 29332 | 793.093 |
| n0:m0:p0:i0:c23 official-keychron-g2-step-assembly / island 23 | unknown | (-8.00,-25.02,1.43) | (8.00,4.98,12.45) | (-0.00,-11.64,4.80) | 12088 | 1168.266 |
| n0:m0:p0:i0:c21 official-keychron-g2-step-assembly / island 21 | unknown | (-9.43,-19.28,1.66) | (9.43,2.07,10.86) | (0.00,-8.70,4.47) | 171508 | not closed/oriented |
| n0:m0:p0:i0:c28 official-keychron-g2-step-assembly / island 28 | unknown | (-6.00,35.80,1.92) | (6.00,70.56,8.13) | (0.00,48.58,5.02) | 115428 | not closed/oriented |
| n0:m0:p0:i0:c22 official-keychron-g2-step-assembly / island 22 | unknown | (-8.00,-25.01,2.10) | (8.00,-2.25,12.45) | (-0.00,-14.07,4.97) | 29098 | 962.660 |
| n0:m0:p0:i0:c20 official-keychron-g2-step-assembly / island 20 | unknown | (-5.45,-15.59,4.80) | (5.45,0.62,9.81) | (-0.01,-7.60,8.49) | 78160 | 298.763 |
| n0:m0:p0:i0:c16 official-keychron-g2-step-assembly / island 16 | unknown | (-8.70,-63.37,0.60) | (8.70,-38.63,3.70) | (0.00,-51.02,1.18) | 12374 | 389.595 |
| n0:m0:p0:i0:c7 official-keychron-g2-step-assembly / island 7 | unknown | (-22.31,-21.48,14.98) | (-12.66,-8.68,23.58) | (-18.31,-15.06,20.54) | 3366 | 453.151 |
| n0:m0:p0:i0:c8 official-keychron-g2-step-assembly / island 8 | unknown | (-22.31,-4.08,14.98) | (-12.66,8.72,23.58) | (-18.31,2.34,20.54) | 3370 | 453.150 |
| n0:m0:p0:i0:c32 official-keychron-g2-step-assembly / island 32 | unknown | (12.90,18.81,3.90) | (18.70,31.61,14.75) | (15.80,25.21,10.89) | 1428 | 429.037 |
| n0:m0:p0:i0:c30 official-keychron-g2-step-assembly / island 30 | unknown | (-18.70,18.81,3.90) | (-12.90,31.61,14.75) | (-15.80,25.21,10.89) | 1428 | 429.037 |
| n0:m0:p0:i0:c19 official-keychron-g2-step-assembly / island 19 | unknown | (-6.43,-12.20,4.45) | (6.42,-2.30,10.60) | (-0.00,-7.26,8.91) | 27268 | 241.737 |
| n0:m0:p0:i0:c29 official-keychron-g2-step-assembly / island 29 | unknown | (-12.87,17.62,4.04) | (-7.72,29.11,20.25) | (-9.65,23.36,14.86) | 70906 | 260.669 |
| n0:m0:p0:i0:c26 official-keychron-g2-step-assembly / island 26 | unknown | (-4.48,32.50,3.43) | (4.48,40.70,7.70) | (0.00,36.39,5.08) | 7000 | 113.920 |
| n0:m0:p0:i0:c14 official-keychron-g2-step-assembly / island 14 | unknown | (-18.95,-17.84,0.70) | (-11.95,-3.94,4.95) | (-15.48,-10.89,2.93) | 15976 | 139.310 |
| n0:m0:p0:i0:c0 official-keychron-g2-step-assembly / island 0 | unknown | (-26.97,16.11,1.80) | (-19.29,22.11,6.60) | (-22.24,19.12,4.06) | 3342 | not closed/oriented |
| n0:m0:p0:i0:c24 official-keychron-g2-step-assembly / island 24 | unknown | (-2.88,-34.12,4.27) | (2.52,-22.72,13.04) | (0.00,-27.77,10.09) | 20448 | 161.538 |
| n0:m0:p0:i0:c5 official-keychron-g2-step-assembly / island 5 | unknown | (-3.00,2.86,17.78) | (3.00,8.86,21.28) | (0.00,5.86,19.21) | 2532 | 101.728 |
| n0:m0:p0:i0:c13 official-keychron-g2-step-assembly / island 13 | unknown | (-18.70,-15.89,4.00) | (-12.20,-5.89,7.60) | (-15.46,-10.90,5.82) | 17340 | 58.793 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c27`, source role `pcb`. Outline bounding size (x × y) **(48.793,75.000) mm**; bbox `((-25.593,-35.236,5.600),(23.200,39.764,7.400))` mm.
- Substrate thickness: **1.800 mm**; method: bare substrate vertical extent. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 9, bottom 7. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| unresolved | — | — | No closed opening loop resolved; not proof of no holes. |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c9 wheel candidate | top | (-10.084,12.364) | (12.100,34.364) | 22.000 |
| n0:m0:p0:i0:c23 unknown | bottom | (-8.002,-25.017) | (7.998,4.983) | 11.016 |
| n0:m0:p0:i0:c21 unknown | bottom | (-9.426,-19.277) | (9.426,2.075) | 9.200 |
| n0:m0:p0:i0:c22 unknown | bottom | (-8.002,-25.012) | (7.998,-2.252) | 10.346 |
| n0:m0:p0:i0:c20 unknown | top | (-5.452,-15.586) | (5.450,0.616) | 5.009 |
| n0:m0:p0:i0:c10 wheel candidate | top | (-3.050,11.614) | (3.050,35.114) | 23.500 |
| n0:m0:p0:i0:c19 unknown | top | (-6.427,-12.202) | (6.423,-2.302) | 6.150 |
| n0:m0:p0:i0:c14 unknown | bottom | (-18.950,-17.836) | (-11.950,-3.936) | 4.250 |
| n0:m0:p0:i0:c32 unknown | top | (12.900,18.814) | (18.700,31.614) | 10.850 |
| n0:m0:p0:i0:c30 unknown | top | (-18.700,18.814) | (-12.900,31.614) | 10.850 |
| n0:m0:p0:i0:c31 wheel candidate | top | (6.800,14.814) | (12.600,27.614) | 10.850 |
| n0:m0:p0:i0:c26 unknown | bottom | (-4.478,32.497) | (4.479,40.697) | 4.265 |
| n0:m0:p0:i0:c13 unknown | bottom | (-18.700,-15.886) | (-12.200,-5.886) | 3.600 |
| n0:m0:p0:i0:c24 unknown | top | (-2.881,-34.118) | (2.523,-22.720) | 8.770 |
| n0:m0:p0:i0:c29 unknown | top | (-12.866,17.616) | (-7.720,29.112) | 16.207 |
| n0:m0:p0:i0:c0 unknown | bottom | (-26.975,16.114) | (-19.293,22.114) | 4.800 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](official-keychron-g2-step-assembly/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](official-keychron-g2-step-assembly/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](official-keychron-g2-step-assembly/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](official-keychron-g2-step-assembly/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
