Generated: 2026-12-14T07:54:07.079556+00:00

# G-Wolves HT-S2 8K

- Slug: `g-wolves-ht-s2-8k`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=g-wolves-ht-s2-8k); original file `g-wolves-ht-s2-8k.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `c395f94daabff57b79f895b298413efb0390c86b8e5525242a73587a61109038`. 133,187 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (110.584,60.972,37.314) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(1.000601,-0.003242,2.279355)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 29,362 triangles and the lower shell has 12,349. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-g-wolves-ht-s2-8k.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 48 geometric islands | (-30.49,-55.29,0.00) | (30.49,55.29,37.31) | (0.88,-4.35,13.03) | 133187 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-30.49,-55.29,0.00) | (30.49,55.29,37.31) | (0.88,-4.35,13.03) | 133187 | not closed/oriented |

### Geometric bodies and role candidates

48 geometric bodies after reviewed contact separation. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](g-wolves-ht-s2-8k/parts-1.md). Machine-readable: [parts-1.json](g-wolves-ht-s2-8k/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c47 Top shell | top shell candidate | (-30.49,-49.47,1.40) | (30.31,55.29,37.31) | (0.05,4.22,18.06) | 29362 | not closed/oriented |
| n0:m0:p0:i0:c46 Bottom shell | bottom shell candidate | (-29.92,-49.47,0.60) | (30.16,54.81,8.30) | (0.32,-1.31,1.95) | 12349 | not closed/oriented |
| n0:m0:p0:i0:c37 source mesh 0 / island 37 | bottom shell candidate | (-28.50,-42.85,0.40) | (30.16,51.30,35.48) | (-1.24,-2.49,0.50) | 1001 | not closed/oriented |
| n0:m0:p0:i0:c43 shell 32 | shell | (-28.69,-55.29,7.82) | (-0.38,24.71,37.31) | (-13.86,-18.21,24.35) | 11129 | not closed/oriented |
| n0:m0:p0:i0:c36 pcb_assembly 3 | pcb_assembly | (-27.08,-48.76,6.65) | (26.86,18.84,7.45) | (-0.98,-11.83,7.05) | 1104 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-24.08,35.23,0.00) | (23.92,41.23,0.60) | (-0.08,38.23,0.30) | 132 | 168.284 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | skate candidate | (-22.08,-49.31,0.00) | (21.92,-38.73,0.60) | (-0.08,-44.35,0.30) | 304 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | skate candidate | (-6.13,-16.30,0.20) | (5.97,-1.62,0.60) | (-0.08,-8.97,0.40) | 352 | 40.305 |
| n0:m0:p0:i0:c0 Screw 1 | screw | (-2.33,49.48,1.60) | (2.17,53.98,6.60) | (-0.08,51.73,2.93) | 2343 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (2.42,46.24,0.00) | (7.42,51.23,0.60) | (4.92,48.73,0.30) | 180 | 11.759 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-7.58,46.24,0.00) | (-2.58,51.23,0.60) | (-5.08,48.73,0.30) | 180 | 11.757 |
| n0:m0:p0:i0:c44 source mesh 0 / island 44 | unknown | (0.22,-55.29,7.82) | (28.53,24.71,37.31) | (13.70,-18.21,24.35) | 11099 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-12.11,-42.15,4.07) | (10.84,-17.38,28.83) | (-0.18,-29.77,16.45) | 29541 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-15.08,27.23,1.90) | (14.92,47.23,6.90) | (-0.08,37.23,4.40) | 12 | 3001.356 |
| n0:m0:p0:i0:c42 source mesh 0 / island 42 | unknown | (21.92,-22.76,4.60) | (30.49,14.23,25.60) | (26.12,-4.99,15.12) | 2385 | not closed/oriented |
| n0:m0:p0:i0:c41 source mesh 0 / island 41 | unknown | (13.11,-21.66,14.75) | (23.92,23.03,22.65) | (19.76,-3.33,19.31) | 732 | 494.401 |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (-4.20,-18.10,1.71) | (4.04,-1.79,10.91) | (-0.08,-9.64,5.24) | 6835 | not closed/oriented |
| n0:m0:p0:i0:c35 source mesh 0 / island 35 | unknown | (-19.23,-41.16,4.27) | (-13.33,-28.37,14.65) | (-16.27,-34.82,10.25) | 5227 | not closed/oriented |
| n0:m0:p0:i0:c33 source mesh 0 / island 33 | unknown | (13.17,-41.16,4.27) | (19.07,-28.37,14.65) | (16.13,-34.82,10.25) | 5227 | not closed/oriented |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | unknown | (-13.03,-38.11,4.27) | (-7.13,-25.32,14.65) | (-10.09,-31.67,10.24) | 5235 | not closed/oriented |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | unknown | (-4.55,-48.76,3.40) | (4.39,-41.18,7.76) | (-0.08,-44.80,5.09) | 5885 | not closed/oriented |
| n0:m0:p0:i0:c40 source mesh 0 / island 40 | unknown | (18.82,-2.12,14.75) | (23.92,6.58,22.65) | (21.78,2.24,17.30) | 432 | 138.995 |
| n0:m0:p0:i0:c39 source mesh 0 / island 39 | unknown | (18.82,-16.12,17.55) | (23.92,-7.41,25.45) | (21.78,-11.77,22.90) | 432 | 138.792 |
| n0:m0:p0:i0:c38 source mesh 0 / island 38 | unknown | (18.82,0.38,17.55) | (23.92,9.08,25.45) | (21.78,4.72,22.90) | 432 | 138.773 |
| n0:m0:p0:i0:c45 source mesh 0 / island 45 | unknown | (9.54,2.31,3.05) | (13.29,10.16,6.95) | (10.93,6.23,5.64) | 444 | 28.807 |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-2.28,-43.24,4.25) | (-1.46,-42.43,4.62) | (-1.87,-42.84,4.44) | 298 | not closed/oriented |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (1.30,-43.24,4.25) | (2.12,-42.43,4.62) | (1.71,-42.84,4.41) | 204 | 0.108 |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-0.92,-46.16,4.77) | (-0.74,-45.66,5.18) | (-0.83,-45.91,4.97) | 12 | 0.037 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-0.42,-46.16,4.77) | (-0.24,-45.66,5.18) | (-0.33,-45.91,4.97) | 12 | 0.037 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-1.42,-46.16,4.77) | (-1.24,-45.66,5.18) | (-1.33,-45.91,4.97) | 12 | 0.037 |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (0.08,-46.16,4.77) | (0.26,-45.66,5.18) | (0.17,-45.91,4.97) | 12 | 0.037 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (0.58,-46.16,4.77) | (0.76,-45.66,5.18) | (0.67,-45.91,4.97) | 12 | 0.037 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (1.08,-46.56,4.77) | (1.26,-46.06,5.18) | (1.17,-46.31,4.97) | 28 | 0.036 |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (2.58,-46.16,4.77) | (2.76,-45.66,5.18) | (2.67,-45.91,4.98) | 41 | not closed/oriented |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-2.92,-46.16,4.77) | (-2.74,-45.66,5.18) | (-2.83,-45.91,4.98) | 41 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-0.92,-47.29,4.77) | (-0.74,-46.79,5.15) | (-0.83,-47.03,4.95) | 12 | 0.033 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-0.42,-47.29,4.77) | (-0.24,-46.79,5.15) | (-0.33,-47.03,4.95) | 12 | 0.033 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (0.08,-47.29,4.77) | (0.26,-46.79,5.15) | (0.17,-47.03,4.95) | 12 | 0.033 |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (0.58,-47.29,4.77) | (0.76,-46.79,5.15) | (0.67,-47.03,4.95) | 12 | 0.033 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (1.08,-47.68,4.77) | (1.26,-47.19,5.13) | (1.17,-47.43,4.94) | 12 | 0.031 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-1.42,-47.68,4.77) | (-1.24,-47.19,5.13) | (-1.33,-47.43,4.94) | 12 | 0.031 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (2.58,-47.68,4.77) | (2.76,-47.19,5.13) | (2.67,-47.43,4.94) | 12 | 0.030 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-2.92,-47.68,4.77) | (-2.74,-47.19,5.13) | (-2.83,-47.43,4.94) | 12 | 0.030 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (1.45,-45.66,5.06) | (2.39,-45.61,5.18) | (1.92,-45.63,5.11) | 12 | 0.005 |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-2.55,-45.66,5.06) | (-1.61,-45.61,5.18) | (-2.08,-45.63,5.11) | 12 | 0.005 |
| n0:m0:p0:i0:c32 source mesh 0 / island 32 | unknown | (14.91,-32.21,9.93) | (14.95,-32.21,9.95) | (14.93,-32.21,9.94) | 14 | not closed/oriented |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | unknown | (-8.91,-34.27,9.93) | (-8.87,-34.27,9.95) | (-8.89,-34.27,9.94) | 14 | not closed/oriented |
| n0:m0:p0:i0:c34 source mesh 0 / island 34 | unknown | (-17.49,-32.21,9.93) | (-17.45,-32.21,9.95) | (-17.47,-32.21,9.94) | 13 | not closed/oriented |

## SCREWS

Position is the recorded source origin. Verified review axes point into the receiving feature; name-only legacy candidates have unverified function and direction. Length is the recorded source screw length; engagement/thread/preload are unverified.

| Source screw / status | Position mm | Axis (unit vector) | Head Ø mm | Length mm | Joined parts from source review |
|---|---|---|---:|---:|---|
| review:screw-0; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c36`, source role `pcb_assembly`. Outline bounding size (x × y) **(53.939,67.600) mm**; bbox `((-27.077,-48.765,6.649),(26.861,18.836,7.452))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source meshes on each face: top 0, bottom 0. Geometric nearby-body candidates: top 8, bottom 23. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (-0.081,-29.767,7.050) | 9.997 | 19.501 | round candidate |
| (-16.081,13.233,7.050) | 3.199 | 3.172 | round candidate |
| (15.919,13.233,7.050) | 3.199 | 3.172 | round candidate |
| (-18.081,-4.767,7.050) | 1.296 | 1.282 | round candidate |
| (-0.078,-9.966,7.050) | 8.599 | 17.995 | opening/slot |
| (16.919,-4.767,7.050) | 1.296 | 1.282 | round candidate |
| (20.918,-39.767,7.050) | 1.303 | 1.282 | round candidate |
| (10.919,-42.767,7.050) | 3.199 | 3.179 | round candidate |
| (-11.081,-42.766,7.050) | 3.199 | 3.179 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c44 unknown | top | (0.219,-55.292) | (28.529,24.715) | 29.497 |
| n0:m0:p0:i0:c7 unknown | top | (-12.106,-42.150) | (10.844,-17.384) | 24.759 |
| n0:m0:p0:i0:c31 unknown | bottom | (-4.202,-18.100) | (4.040,-1.785) | 9.200 |
| n0:m0:p0:i0:c35 unknown | top | (-19.234,-41.164) | (-13.328,-28.367) | 10.381 |
| n0:m0:p0:i0:c30 unknown | top | (-13.031,-38.113) | (-7.131,-25.316) | 10.381 |
| n0:m0:p0:i0:c33 unknown | top | (13.172,-41.164) | (19.072,-28.367) | 10.381 |
| n0:m0:p0:i0:c28 unknown | bottom | (-4.553,-48.765) | (4.391,-41.185) | 4.360 |
| n0:m0:p0:i0:c45 unknown | bottom | (9.541,2.305) | (13.294,10.155) | 3.901 |
| n0:m0:p0:i0:c25 unknown | bottom | (-2.278,-43.243) | (-1.461,-42.427) | 0.364 |
| n0:m0:p0:i0:c24 unknown | bottom | (1.299,-43.243) | (2.116,-42.427) | 0.364 |
| n0:m0:p0:i0:c10 unknown | bottom | (-0.921,-47.287) | (-0.739,-46.787) | 0.378 |
| n0:m0:p0:i0:c16 unknown | bottom | (-0.921,-46.159) | (-0.739,-45.660) | 0.405 |
| n0:m0:p0:i0:c9 unknown | bottom | (-1.421,-47.685) | (-1.239,-47.185) | 0.358 |
| n0:m0:p0:i0:c14 unknown | bottom | (1.077,-47.685) | (1.259,-47.185) | 0.358 |
| n0:m0:p0:i0:c11 unknown | bottom | (-0.422,-47.287) | (-0.240,-46.787) | 0.378 |
| n0:m0:p0:i0:c12 unknown | bottom | (0.078,-47.287) | (0.260,-46.787) | 0.378 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](g-wolves-ht-s2-8k/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](g-wolves-ht-s2-8k/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](g-wolves-ht-s2-8k/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](g-wolves-ht-s2-8k/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
