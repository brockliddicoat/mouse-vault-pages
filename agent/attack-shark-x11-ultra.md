Generated: 2026-11-13T07:48:11.240427+00:00

# Attack Shark X11 Ultra

- Slug: `attack-shark-x11-ultra`; brand: **Attack Shark**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=attack-shark-x11-ultra); original file `attack-shark-x11.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `0329a2f411166328bf085a03def7151a897512a627585343d54f71ba4b37ed3b`. 598,940 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (128.360,64.051,40.280) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.633369,-14.628677,3.533413)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 180,440 triangles and the lower shell has 102,611. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-attack-shark-x11-ultra.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 16 geometric islands | (-32.03,-64.18,0.00) | (32.03,64.18,40.28) | (-0.70,3.97,14.18) | 598940 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.03,-64.18,0.00) | (32.03,64.18,40.28) | (-0.70,3.97,14.18) | 598940 | not closed/oriented |

### Geometric bodies and role candidates

16 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](attack-shark-x11-ultra/parts-1.md). Machine-readable: [parts-1.json](attack-shark-x11-ultra/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c13 shell 0 | bottom shell candidate | (-32.03,-64.18,0.20) | (32.03,61.71,40.28) | (-1.06,-2.02,13.71) | 289932 | not closed/oriented |
| n0:m0:p0:i0:c0 pcb_assembly 4 | pcb_assembly | (-22.70,-31.95,4.80) | (22.70,47.35,7.30) | (0.35,7.49,6.78) | 2012 | 3182.145 |
| n0:m0:p0:i0:c4 shell 14 | right button candidate | (0.25,-17.25,10.92) | (28.98,64.18,39.61) | (15.15,24.08,26.96) | 20508 | 2551.924 |
| n0:m0:p0:i0:c3 shell 1 | left button candidate | (-28.98,-17.25,10.92) | (-0.25,64.18,39.61) | (-15.13,24.09,26.96) | 20430 | 2546.856 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | wheel candidate | (-11.55,21.65,7.80) | (12.50,46.65,32.80) | (0.30,34.15,20.30) | 11114 | 906.276 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | skate candidate | (-27.15,-59.60,0.00) | (27.15,-29.30,0.50) | (-0.00,-46.39,0.25) | 1356 | 327.891 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | wheel candidate | (-3.07,21.26,7.44) | (3.36,47.26,33.44) | (0.15,34.26,20.44) | 205477 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | skate candidate | (-25.11,35.55,0.00) | (25.11,50.08,0.50) | (-0.00,41.53,0.25) | 604 | 294.048 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-6.70,-7.50,0.20) | (6.69,13.20,0.70) | (-0.01,3.19,0.45) | 680 | 76.222 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-8.00,-11.35,1.20) | (8.00,19.15,12.70) | (-0.00,2.68,4.69) | 6458 | 1105.945 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-9.43,-6.30,1.56) | (9.42,15.06,10.76) | (0.01,4.29,4.37) | 26461 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-10.00,-44.65,1.55) | (10.00,-32.60,4.60) | (-0.00,-38.54,2.23) | 720 | 246.171 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-4.47,40.07,3.14) | (4.47,48.55,7.20) | (-0.00,43.80,4.74) | 3866 | 99.789 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-22.30,3.00,0.26) | (-15.30,17.50,6.20) | (-18.79,10.25,3.52) | 3594 | not closed/oriented |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-4.50,-6.05,19.80) | (4.50,0.95,40.06) | (-0.00,-1.60,32.15) | 1960 | 226.736 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (10.68,2.53,0.30) | (21.20,17.93,4.70) | (16.95,10.23,2.46) | 3768 | 134.904 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c3` / shell 1. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-22.005,-17.249,27.501),(-7.001,2.746,29.499))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c13`; bbox ((-28.946,-15.697,26.106),(-9.555,-10.840,27.501)) mm; projected patch area 9.167 mm²; height spread 1.395 mm; rear-reference separation 0.999 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.998 | 12.000 |
| 1 | 1.998 | 14.823 |
| 2 | 1.998 | 15.004 |
| 3 | 1.998 | 15.004 |
| 4 | 1.998 | 15.004 |
| 5 | 1.998 | 15.004 |
| 6 | 1.998 | 15.004 |
| 7 | 1.575 | 15.004 |
| 8 | 1.496 | 15.004 |
| 9 | 1.575 | 15.004 |
| 10 | 1.496 | 15.004 |
| 11 | 1.998 | 15.004 |
| 12 | 1.626 | 15.004 |
| 13 | 1.403 | 15.004 |
| 14 | 1.355 | 15.004 |
| 15 | 1.716 | 15.004 |
| 16 | 1.998 | 15.004 |
| 17 | unresolved | 15.004 |
| 18 | unresolved | 15.004 |
| 19 | 0.995 | 15.004 |
| 20 | unresolved | 23.193 |
| 21 | 1.052 | 25.800 |
| 22 | 1.046 | 26.679 |
| 23 | 1.043 | 27.174 |
| 24 | 1.045 | 27.427 |
| 25 | 1.050 | 27.510 |
| 26 | 1.048 | 27.578 |
| 27 | 1.059 | 27.646 |
| 28 | 1.062 | 27.710 |
| 29 | 1.063 | 27.768 |
| 30 | 1.063 | 27.827 |
| 31 | 1.069 | 27.877 |
| 32 | 1.072 | 27.934 |
| 33 | 1.080 | 27.983 |
| 34 | 2.167 | 28.035 |
| 35 | 1.089 | 28.079 |
| 36 | 1.093 | 28.124 |
| 37 | 1.102 | 28.169 |
| 38 | 1.102 | 28.213 |
| 39 | 1.112 | 28.250 |
| 40 | 1.118 | 28.288 |
| 41 | 1.122 | 28.329 |
| 42 | 1.127 | 28.363 |
| 43 | 1.134 | 28.397 |
| 44 | 1.142 | 28.430 |
| 45 | 1.151 | 25.099 |
| 46 | 1.159 | 24.223 |
| 47 | 1.153 | 24.027 |
| 48 | 1.148 | 24.053 |
| 49 | 1.154 | 24.081 |
| 50 | 1.157 | 24.104 |
| 51 | 1.156 | 24.126 |
| 52 | 1.159 | 24.148 |
| 53 | 1.159 | 24.164 |
| 54 | 1.164 | 24.179 |
| 55 | 1.158 | 24.198 |
| 56 | 1.168 | 24.210 |
| 57 | 1.172 | 24.214 |
| 58 | 1.181 | 24.225 |
| 59 | 1.184 | 24.226 |
| 60 | 1.178 | 24.226 |
| 61 | 1.186 | 24.226 |
| 62 | 1.185 | 24.219 |
| 63 | 1.187 | 24.215 |
| 64 | 1.193 | 24.203 |
| 65 | 1.190 | 24.188 |
| 66 | 2.365 | 24.172 |
| 67 | 1.192 | 24.149 |
| 68 | 1.189 | 24.125 |
| 69 | 1.193 | 24.093 |
| 70 | 1.194 | 24.061 |
| 71 | 1.190 | 24.021 |
| 72 | 1.187 | 23.973 |
| 73 | 1.206 | 22.056 |
| 74 | 1.212 | 19.810 |
| 75 | 1.245 | 17.323 |
| 76 | 1.253 | 14.655 |
| 77 | 1.254 | 12.038 |
| 78 | 1.267 | 9.567 |
| 79 | 1.264 | 7.189 |
| 80 | 1.843 | 4.815 |
| 81 | 0.835 | 2.199 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 4.657 mm. Polyline in [button-details.json](attack-shark-x11-ultra/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c4` / shell 14. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((7.001,-17.249,27.501),(21.997,2.746,29.499))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c13`; bbox ((9.547,-15.697,27.501),(19.450,-12.900,27.501)) mm; projected patch area 8.761 mm²; height spread 0.000 mm; rear-reference separation 0.999 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.998 | 12.008 |
| 1 | 1.998 | 14.831 |
| 2 | 1.998 | 14.996 |
| 3 | 1.998 | 14.996 |
| 4 | 1.998 | 14.996 |
| 5 | 1.998 | 14.996 |
| 6 | 1.998 | 14.996 |
| 7 | 1.573 | 14.996 |
| 8 | 1.496 | 14.996 |
| 9 | 1.574 | 14.996 |
| 10 | 1.496 | 14.996 |
| 11 | 1.998 | 14.996 |
| 12 | 1.626 | 14.996 |
| 13 | 1.403 | 14.996 |
| 14 | 1.355 | 14.996 |
| 15 | 1.717 | 14.996 |
| 16 | 1.998 | 14.996 |
| 17 | unresolved | 14.996 |
| 18 | unresolved | 14.996 |
| 19 | 0.995 | 14.996 |
| 20 | unresolved | 23.193 |
| 21 | 1.052 | 25.800 |
| 22 | 1.046 | 26.680 |
| 23 | 1.042 | 27.181 |
| 24 | 1.045 | 27.431 |
| 25 | 1.052 | 27.518 |
| 26 | 1.050 | 27.586 |
| 27 | 1.056 | 27.652 |
| 28 | 1.060 | 27.710 |
| 29 | 1.064 | 27.774 |
| 30 | 1.065 | 27.827 |
| 31 | 1.072 | 27.885 |
| 32 | 1.075 | 27.939 |
| 33 | 1.077 | 27.990 |
| 34 | 2.167 | 28.037 |
| 35 | 1.089 | 28.087 |
| 36 | 1.094 | 28.132 |
| 37 | 1.104 | 28.176 |
| 38 | 1.108 | 28.213 |
| 39 | 1.114 | 28.255 |
| 40 | 1.118 | 28.295 |
| 41 | 1.121 | 28.331 |
| 42 | 1.126 | 28.371 |
| 43 | 1.134 | 28.404 |
| 44 | 1.142 | 28.438 |
| 45 | 1.150 | 25.101 |
| 46 | 1.160 | 24.221 |
| 47 | 1.153 | 24.028 |
| 48 | 1.148 | 24.050 |
| 49 | 1.156 | 24.079 |
| 50 | 1.154 | 24.104 |
| 51 | 1.155 | 24.126 |
| 52 | 1.159 | 24.141 |
| 53 | 1.159 | 24.164 |
| 54 | 1.164 | 24.179 |
| 55 | 1.156 | 24.190 |
| 56 | 1.169 | 24.202 |
| 57 | 1.171 | 24.214 |
| 58 | 1.180 | 24.218 |
| 59 | 1.184 | 24.226 |
| 60 | 1.176 | 24.226 |
| 61 | 1.187 | 24.223 |
| 62 | 1.185 | 24.218 |
| 63 | 1.187 | 24.207 |
| 64 | 1.194 | 24.202 |
| 65 | 1.192 | 24.184 |
| 66 | 2.362 | 24.165 |
| 67 | 1.191 | 24.149 |
| 68 | 1.190 | 24.118 |
| 69 | 1.191 | 24.090 |
| 70 | 1.193 | 24.054 |
| 71 | 1.192 | 24.018 |
| 72 | 1.186 | 23.971 |
| 73 | 1.206 | 22.056 |
| 74 | 1.214 | 19.810 |
| 75 | 1.242 | 17.323 |
| 76 | 1.256 | 14.649 |
| 77 | 1.256 | 12.034 |
| 78 | 1.266 | 9.565 |
| 79 | 1.264 | 7.188 |
| 80 | 1.841 | 4.815 |
| 81 | 0.834 | 2.199 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 4.640 mm. Polyline in [button-details.json](attack-shark-x11-ultra/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c0`, source role `pcb_assembly`. Outline bounding size (x × y) **(45.404,79.306) mm**; bbox `((-22.702,-31.955,4.803),(22.702,47.351,7.302))` mm.
- Substrate thickness: **1.000 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 2, bottom 5. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (-17.002,24.149,6.800) | 1.606 | 1.590 | round candidate |
| (-10.001,43.449,6.800) | 1.207 | 1.191 | round candidate |
| (16.999,24.149,6.800) | 1.598 | 1.590 | round candidate |
| (17.499,-15.851,6.800) | 1.199 | 1.199 | round candidate |
| (13.499,-15.851,6.800) | 1.598 | 1.591 | round candidate |
| (9.999,43.449,6.800) | 1.199 | 1.191 | round candidate |
| (-0.000,34.149,6.800) | 16.195 | 10.405 | round candidate |
| (-17.502,-15.851,6.800) | 1.199 | 1.199 | round candidate |
| (-13.501,-15.851,6.800) | 1.598 | 1.591 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c7 wheel candidate | top | (-11.553,21.652) | (12.501,46.645) | 24.994 |
| n0:m0:p0:i0:c15 unknown | bottom | (-8.003,-11.349) | (7.996,19.153) | 11.502 |
| n0:m0:p0:i0:c5 unknown | bottom | (-9.429,-6.295) | (9.422,15.063) | 9.198 |
| n0:m0:p0:i0:c14 wheel candidate | top | (-3.067,21.260) | (3.357,47.257) | 26.004 |
| n0:m0:p0:i0:c8 unknown | bottom | (10.675,2.535) | (21.198,17.930) | 4.403 |
| n0:m0:p0:i0:c9 unknown | bottom | (-22.302,3.005) | (-15.298,17.499) | 5.939 |
| n0:m0:p0:i0:c6 unknown | bottom | (-4.470,40.072) | (4.470,48.549) | 4.059 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](attack-shark-x11-ultra/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](attack-shark-x11-ultra/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](attack-shark-x11-ultra/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](attack-shark-x11-ultra/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
