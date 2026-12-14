Generated: 2026-11-13T07:48:11.240427+00:00

# Flick Fire

- Slug: `flick-fire`; brand: **Flick**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=flick-fire); original file `flick-edge.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `7bcad1fc5b56cd18418adda972948c48bf03f1da5981576beb98c21661ba6568`. 254,848 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (122.900,62.331,37.996) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.832319,-14.062412,8.334064)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 62,985 triangles and the lower shell has 31,570. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-flick-edge.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 42 geometric islands | (-31.17,-61.45,0.00) | (31.17,61.45,38.00) | (1.00,-8.49,13.48) | 254848 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.17,-61.45,0.00) | (31.17,61.45,38.00) | (1.00,-8.49,13.48) | 254848 | not closed/oriented |

### Geometric bodies and role candidates

42 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](flick-fire/parts-1.md). Machine-readable: [parts-1.json](flick-fire/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c1 shell 1 | bottom shell candidate | (-31.17,-58.63,0.30) | (30.58,61.45,38.00) | (0.08,0.96,12.77) | 94567 | not closed/oriented |
| n0:m0:p0:i0:c3 shell 30 | shell | (-29.25,-61.45,11.08) | (-0.59,20.06,37.62) | (-14.47,-24.56,25.86) | 12491 | not closed/oriented |
| n0:m0:p0:i0:c2 shell 2 | shell | (0.01,-61.45,11.08) | (28.68,20.06,37.62) | (13.89,-24.56,25.86) | 12491 | not closed/oriented |
| n0:m0:p0:i0:c41 pcb_assembly 6 | pcb_assembly | (-24.29,-54.17,5.40) | (23.72,17.06,7.40) | (-0.80,-15.16,6.90) | 2180 | 2159.603 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | skate candidate | (-24.74,28.56,0.00) | (24.15,53.13,0.60) | (-0.29,39.05,0.30) | 336 | 565.890 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | skate candidate | (-20.20,-54.14,0.00) | (19.61,-40.12,0.60) | (-0.29,-46.33,0.30) | 256 | 291.249 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | skate candidate | (-7.09,-16.74,0.00) | (6.51,2.85,0.60) | (-0.29,-6.13,0.30) | 328 | 68.945 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (20.27,-30.84,4.00) | (31.17,13.32,25.85) | (25.35,-9.17,16.47) | 5570 | 1121.121 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-27.02,-60.14,2.07) | (26.43,-43.46,10.40) | (-0.29,-52.55,6.71) | 10936 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-11.39,-46.75,6.60) | (10.11,-23.17,30.21) | (-0.45,-34.96,18.40) | 5614 | 974.573 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-3.59,-47.81,5.56) | (3.01,-22.10,31.25) | (-0.29,-34.96,18.40) | 68422 | not closed/oriented |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-5.74,-17.41,4.80) | (5.16,-1.20,9.81) | (-0.29,-9.12,8.39) | 8944 | not closed/oriented |
| n0:m0:p0:i0:c40 source mesh 0 / island 40 | unknown | (6.71,-40.72,3.90) | (12.81,-29.20,22.50) | (10.10,-34.96,16.42) | 2876 | 332.878 |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | unknown | (15.71,-24.95,11.40) | (16.71,7.05,22.41) | (16.21,-8.95,17.07) | 460 | 288.554 |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-13.19,-39.21,5.90) | (-7.39,-26.41,16.75) | (-10.29,-32.81,12.89) | 520 | 429.563 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (-19.70,-43.21,3.90) | (-13.90,-30.41,14.76) | (-16.80,-36.81,10.89) | 520 | 429.063 |
| n0:m0:p0:i0:c38 source mesh 0 / island 38 | unknown | (13.31,-43.21,3.90) | (19.11,-30.41,14.76) | (16.21,-36.81,10.89) | 520 | 429.063 |
| n0:m0:p0:i0:c32 source mesh 0 / island 32 | unknown | (-23.93,-17.54,0.50) | (-13.90,3.93,4.90) | (-18.31,-6.80,2.37) | 1982 | 181.504 |
| n0:m0:p0:i0:c36 source mesh 0 / island 36 | unknown | (-4.77,-54.96,3.14) | (4.19,-47.38,7.40) | (-0.29,-51.29,4.84) | 1657 | not closed/oriented |
| n0:m0:p0:i0:c34 source mesh 0 / island 34 | unknown | (13.11,-13.06,0.50) | (20.12,0.95,6.40) | (16.61,-6.05,3.08) | 648 | 186.842 |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (8.36,-19.96,7.40) | (13.06,-13.96,13.41) | (10.94,-16.96,9.51) | 108 | 90.576 |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (7.36,5.05,7.40) | (12.06,11.05,13.41) | (9.94,8.05,9.51) | 108 | 90.424 |
| n0:m0:p0:i0:c37 source mesh 0 / island 37 | unknown | (-2.82,4.49,4.37) | (2.58,15.88,13.13) | (-0.29,10.57,9.88) | 2608 | not closed/oriented |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (18.96,-42.21,1.60) | (27.83,-37.21,6.50) | (21.93,-39.71,4.04) | 446 | 71.920 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-28.41,-42.21,1.60) | (-19.55,-37.21,6.50) | (-22.51,-39.71,4.04) | 446 | 71.850 |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | unknown | (15.51,-7.25,17.01) | (20.21,4.35,21.81) | (18.18,-1.45,19.40) | 424 | 137.643 |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | unknown | (15.51,-22.25,17.01) | (20.21,-10.66,21.81) | (18.18,-16.46,19.41) | 424 | 137.636 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-21.74,35.31,1.60) | (-18.25,38.80,10.40) | (-20.00,37.06,4.65) | 1322 | not closed/oriented |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (17.66,35.31,1.60) | (21.17,38.80,10.40) | (19.41,37.06,4.65) | 1325 | not closed/oriented |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-18.55,-49.21,1.60) | (-15.04,-45.72,10.40) | (-16.80,-47.46,4.65) | 1325 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (14.46,-49.21,1.60) | (17.96,-45.72,10.40) | (16.21,-47.46,4.65) | 1325 | not closed/oriented |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-12.79,11.56,2.40) | (-7.79,16.54,8.63) | (-10.29,14.05,6.64) | 1553 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (13.71,6.41,11.50) | (18.71,11.39,17.73) | (16.21,8.90,15.74) | 1552 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (13.71,-29.30,11.50) | (18.71,-24.32,17.73) | (16.21,-26.81,15.74) | 1552 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (7.71,-26.45,2.40) | (12.71,-21.47,8.63) | (10.21,-23.96,6.64) | 1552 | not closed/oriented |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (10.71,6.82,26.35) | (15.71,11.79,32.57) | (13.21,9.30,28.33) | 1554 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-16.30,6.82,26.35) | (-11.29,11.79,32.57) | (-13.79,9.30,28.33) | 1554 | not closed/oriented |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-19.79,-29.45,2.40) | (-14.80,-24.47,8.63) | (-17.30,-26.96,6.64) | 1552 | not closed/oriented |
| n0:m0:p0:i0:c35 source mesh 0 / island 35 | unknown | (12.86,-10.66,5.00) | (17.57,-2.95,6.90) | (15.56,-6.75,5.72) | 916 | 27.783 |
| n0:m0:p0:i0:c39 source mesh 0 / island 39 | unknown | (8.01,-36.26,17.10) | (12.76,-33.66,19.71) | (10.39,-34.96,18.40) | 120 | 12.203 |
| n0:m0:p0:i0:c33 source mesh 0 / island 33 | unknown | (-19.75,-15.01,4.90) | (-14.65,-8.60,6.40) | (-17.20,-11.84,5.89) | 882 | 24.408 |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-19.75,-5.00,4.90) | (-14.65,1.40,6.40) | (-17.20,-1.84,5.89) | 882 | 24.406 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c41`, source role `pcb_assembly`. Outline bounding size (x × y) **(48.011,71.221) mm**; bbox `((-24.294,-54.166,5.401),(23.716,17.055,7.404))` mm.
- Substrate thickness: **1.000 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 10, bottom 11. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (16.212,-31.709,6.900) | 1.200 | 1.200 | round candidate |
| (16.212,-36.810,6.900) | 1.200 | 1.200 | round candidate |
| (15.712,-25.907,6.900) | 5.596 | 6.286 | round candidate |
| (15.712,8.001,6.900) | 5.596 | 6.286 | round candidate |
| (10.211,-23.957,6.900) | 3.203 | 3.196 | round candidate |
| (10.214,-29.853,6.900) | 2.401 | 1.500 | round candidate |
| (8.211,-32.459,6.900) | 1.200 | 1.200 | round candidate |
| (8.211,-34.959,6.900) | 1.200 | 1.200 | round candidate |
| (-10.293,-27.707,6.900) | 1.200 | 1.200 | round candidate |
| (-10.293,-32.808,6.900) | 1.200 | 1.200 | round candidate |
| (-10.293,-37.910,6.900) | 1.200 | 1.200 | round candidate |
| (-0.293,-34.958,6.900) | 13.000 | 19.002 | round candidate |
| (8.211,-37.460,6.900) | 1.200 | 1.200 | round candidate |
| (10.214,-40.063,6.900) | 2.401 | 1.500 | round candidate |
| (11.710,14.051,6.900) | 2.003 | 2.003 | round candidate |
| (-10.294,14.052,6.900) | 3.203 | 3.203 | round candidate |
| (-0.293,-7.228,6.900) | 8.604 | 25.986 | opening/slot |
| (-17.295,-26.957,6.900) | 3.196 | 3.196 | round candidate |
| (-16.795,-31.709,6.900) | 1.200 | 1.200 | round candidate |
| (-16.795,-36.810,6.900) | 1.200 | 1.200 | round candidate |
| (-16.795,-41.911,6.900) | 1.200 | 1.200 | round candidate |
| (16.212,-41.911,6.900) | 1.200 | 1.200 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c4 unknown | top | (-11.391,-46.747) | (10.108,-23.169) | 23.608 |
| n0:m0:p0:i0:c32 unknown | bottom | (-23.934,-17.535) | (-13.904,3.927) | 4.396 |
| n0:m0:p0:i0:c0 unknown | top | (-5.743,-17.408) | (5.165,-1.204) | 5.011 |
| n0:m0:p0:i0:c5 unknown | top | (-3.590,-47.812) | (3.012,-22.104) | 25.693 |
| n0:m0:p0:i0:c34 unknown | bottom | (13.109,-13.057) | (20.116,0.949) | 5.896 |
| n0:m0:p0:i0:c27 unknown | top | (-19.696,-43.213) | (-13.897,-30.408) | 10.855 |
| n0:m0:p0:i0:c38 unknown | top | (13.312,-43.213) | (19.110,-30.408) | 10.855 |
| n0:m0:p0:i0:c26 unknown | top | (-13.192,-39.207) | (-7.393,-26.410) | 10.847 |
| n0:m0:p0:i0:c40 unknown | top | (6.710,-40.715) | (12.809,-29.200) | 18.604 |
| n0:m0:p0:i0:c36 unknown | bottom | (-4.767,-54.961) | (4.190,-47.384) | 4.261 |
| n0:m0:p0:i0:c37 unknown | top | (-2.817,4.490) | (2.577,15.885) | 8.762 |
| n0:m0:p0:i0:c35 unknown | bottom | (12.862,-10.656) | (17.565,-2.952) | 1.898 |
| n0:m0:p0:i0:c33 unknown | bottom | (-19.748,-15.007) | (-14.647,-8.601) | 1.500 |
| n0:m0:p0:i0:c25 unknown | bottom | (-19.748,-5.000) | (-14.647,1.399) | 1.500 |
| n0:m0:p0:i0:c24 unknown | top | (8.361,-19.958) | (13.064,-13.957) | 6.001 |
| n0:m0:p0:i0:c31 unknown | top | (7.363,5.052) | (12.059,11.054) | 6.001 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](flick-fire/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](flick-fire/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](flick-fire/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](flick-fire/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
