Generated: 2026-11-13T07:48:11.240427+00:00

# G-Wolves VUK

- Slug: `g-wolves-vuk`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=g-wolves-vuk); original file `g-wolves-vuk.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `83a326cd61f49290ba698b5f75a2c41d84d7037b18d983140af51505ac88f491`. 307,202 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (124.844,64.620,38.201) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.002928,-0.600018,-0.710323)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 139,274 triangles and the lower shell has 15,882. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-g-wolves-vuk.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 69 geometric islands | (-32.31,-62.42,0.00) | (32.31,62.42,38.20) | (0.87,-4.30,14.91) | 307202 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.31,-62.42,0.00) | (32.31,62.42,38.20) | (0.87,-4.30,14.91) | 307202 | not closed/oriented |

### Geometric bodies and role candidates

69 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](g-wolves-vuk/parts-1.md). Machine-readable: [parts-1.json](g-wolves-vuk/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c60 shell 0 | top shell candidate | (-32.17,-55.39,0.60) | (32.31,62.42,38.20) | (2.21,6.68,16.10) | 156221 | not closed/oriented |
| n0:m0:p0:i0:c59 pcb_assembly 2 | pcb_assembly | (-27.58,-53.09,6.65) | (29.25,36.59,7.45) | (-0.50,-4.17,7.05) | 3420 | not closed/oriented |
| n0:m0:p0:i0:c61 shell 34 | shell | (-28.74,-62.42,3.15) | (-0.30,19.40,37.27) | (-13.35,-27.78,22.04) | 23429 | not closed/oriented |
| n0:m0:p0:i0:c62 source mesh 0 / island 62 | left button candidate | (-31.60,-20.81,3.67) | (0.01,62.02,37.77) | (-24.81,16.75,18.62) | 1232 | not closed/oriented |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | skate candidate | (-25.68,36.48,0.00) | (25.59,57.83,0.60) | (-0.02,45.64,0.31) | 348 | not closed/oriented |
| n0:m0:p0:i0:c26 pcb_assembly 4 | pcb_assembly | (12.92,-23.51,16.10) | (28.28,20.07,16.90) | (20.05,-3.02,16.50) | 1080 | 303.540 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-24.92,-53.27,0.00) | (24.93,-37.06,0.60) | (0.00,-46.10,0.33) | 980 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | left main switch candidate | (-32.31,23.96,1.57) | (-25.92,36.96,9.27) | (-28.57,30.20,5.54) | 2216 | not closed/oriented |
| n0:m0:p0:i0:c63 source mesh 0 / island 63 | unknown | (0.30,-62.42,3.15) | (28.75,19.40,37.27) | (13.38,-27.74,22.06) | 23373 | not closed/oriented |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | unknown | (-12.02,-43.06,6.02) | (10.93,-18.20,30.88) | (-0.22,-30.63,18.45) | 25320 | not closed/oriented |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | unknown | (-9.30,-41.62,7.51) | (8.00,-19.65,29.38) | (-0.12,-30.63,18.45) | 6632 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (-9.67,-16.78,4.85) | (6.53,-5.88,9.86) | (-1.38,-11.33,8.44) | 14479 | not closed/oriented |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | unknown | (-10.50,-51.19,4.85) | (5.70,-40.29,9.86) | (-2.21,-45.74,8.44) | 14479 | not closed/oriented |
| n0:m0:p0:i0:c66 source mesh 0 / island 66 | unknown | (24.58,-21.82,7.25) | (31.40,15.97,26.21) | (27.68,-2.81,17.80) | 2439 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-9.00,-15.45,1.71) | (7.32,-7.21,10.91) | (-0.54,-11.33,5.24) | 6797 | not closed/oriented |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (-9.83,-49.86,1.71) | (6.48,-41.62,10.91) | (-1.37,-45.74,5.24) | 6809 | not closed/oriented |
| n0:m0:p0:i0:c52 source mesh 0 / island 52 | unknown | (7.51,-36.40,7.53) | (13.60,-24.87,22.55) | (10.63,-30.63,17.11) | 2566 | 340.324 |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-25.03,25.99,3.53) | (-17.45,34.93,7.89) | (-21.06,30.46,5.21) | 5873 | not closed/oriented |
| n0:m0:p0:i0:c51 source mesh 0 / island 51 | unknown | (-4.47,-49.79,3.29) | (4.47,-42.21,7.65) | (0.00,-45.83,4.97) | 5885 | not closed/oriented |
| n0:m0:p0:i0:c57 source mesh 0 / island 57 | unknown | (13.90,-42.39,4.45) | (19.71,-29.59,14.80) | (16.80,-36.00,10.78) | 440 | 464.777 |
| n0:m0:p0:i0:c55 source mesh 0 / island 55 | unknown | (-19.70,-42.39,4.45) | (-13.90,-29.59,14.80) | (-16.80,-36.00,10.78) | 440 | 464.405 |
| n0:m0:p0:i0:c53 source mesh 0 / island 53 | unknown | (-13.10,-33.39,7.45) | (-6.90,-27.19,12.95) | (-10.00,-30.29,9.78) | 620 | 177.626 |
| n0:m0:p0:i0:c68 source mesh 0 / island 68 | unknown | (8.01,-7.08,3.25) | (15.86,-3.33,7.15) | (11.93,-4.72,5.84) | 444 | 28.718 |
| n0:m0:p0:i0:c58 source mesh 0 / island 58 | unknown | (11.80,-49.79,8.15) | (15.66,-46.29,8.15) | (13.73,-48.04,8.15) | 2 | not closed/oriented |
| n0:m0:p0:i0:c67 source mesh 0 / island 67 | unknown | (-26.02,25.99,3.53) | (-26.02,34.93,6.69) | (-26.02,30.45,5.09) | 80 | not closed/oriented |
| n0:m0:p0:i0:c54 source mesh 0 / island 54 | unknown | (-18.25,-38.54,14.80) | (-15.35,-37.34,14.80) | (-16.80,-37.94,14.80) | 2 | not closed/oriented |
| n0:m0:p0:i0:c56 source mesh 0 / island 56 | unknown | (15.35,-38.54,14.80) | (18.25,-37.34,14.80) | (16.80,-37.94,14.80) | 2 | not closed/oriented |
| n0:m0:p0:i0:c65 source mesh 0 / island 65 | unknown | (24.99,4.64,18.62) | (24.99,5.64,20.73) | (24.99,5.14,19.68) | 2 | not closed/oriented |
| n0:m0:p0:i0:c64 source mesh 0 / island 64 | unknown | (25.07,-11.30,18.62) | (25.07,-10.31,20.73) | (25.07,-10.81,19.68) | 2 | not closed/oriented |
| n0:m0:p0:i0:c48 source mesh 0 / island 48 | unknown | (-2.19,-44.27,4.14) | (-1.38,-43.45,4.50) | (-1.79,-43.86,4.33) | 300 | not closed/oriented |
| n0:m0:p0:i0:c47 source mesh 0 / island 47 | unknown | (1.38,-44.27,4.14) | (2.20,-43.45,4.50) | (1.79,-43.86,4.29) | 204 | 0.111 |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (-19.51,28.26,4.38) | (-18.69,29.08,4.74) | (-19.10,28.67,4.53) | 204 | 0.108 |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-19.51,31.84,4.38) | (-18.69,32.66,4.74) | (-19.10,32.25,4.57) | 294 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-22.42,31.12,4.90) | (-21.92,31.30,5.30) | (-22.17,31.21,5.10) | 12 | 0.037 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-22.42,31.62,4.90) | (-21.92,31.80,5.30) | (-22.17,31.71,5.10) | 12 | 0.037 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-22.42,30.12,4.90) | (-21.92,30.30,5.30) | (-22.17,30.21,5.10) | 12 | 0.037 |
| n0:m0:p0:i0:c39 source mesh 0 / island 39 | unknown | (-0.84,-47.18,4.66) | (-0.66,-46.68,5.06) | (-0.75,-46.93,4.86) | 12 | 0.036 |
| n0:m0:p0:i0:c50 source mesh 0 / island 50 | unknown | (0.66,-47.18,4.66) | (0.85,-46.68,5.06) | (0.75,-46.93,4.86) | 12 | 0.036 |
| n0:m0:p0:i0:c43 source mesh 0 / island 43 | unknown | (0.16,-47.18,4.66) | (0.34,-46.68,5.06) | (0.25,-46.93,4.86) | 12 | 0.036 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-22.42,30.62,4.90) | (-21.92,30.80,5.30) | (-22.17,30.71,5.10) | 12 | 0.036 |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (-22.42,29.62,4.90) | (-21.92,29.80,5.30) | (-22.17,29.71,5.10) | 12 | 0.036 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-22.42,27.62,4.90) | (-21.92,27.80,5.30) | (-22.17,27.71,5.11) | 43 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-22.82,29.12,4.90) | (-22.32,29.30,5.30) | (-22.57,29.21,5.10) | 28 | 0.036 |
| n0:m0:p0:i0:c44 source mesh 0 / island 44 | unknown | (2.66,-47.18,4.66) | (2.84,-46.68,5.06) | (2.75,-46.93,4.87) | 43 | not closed/oriented |
| n0:m0:p0:i0:c40 source mesh 0 / island 40 | unknown | (-0.34,-47.18,4.66) | (-0.16,-46.68,5.06) | (-0.25,-46.93,4.86) | 12 | 0.035 |
| n0:m0:p0:i0:c41 source mesh 0 / island 41 | unknown | (-1.33,-47.18,4.66) | (-1.16,-46.68,5.06) | (-1.25,-46.93,4.86) | 12 | 0.035 |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-22.42,33.12,4.90) | (-21.92,33.30,5.30) | (-22.17,33.21,5.11) | 43 | not closed/oriented |
| n0:m0:p0:i0:c42 source mesh 0 / island 42 | unknown | (-2.83,-47.18,4.66) | (-2.66,-46.68,5.06) | (-2.75,-46.93,4.87) | 43 | not closed/oriented |
| n0:m0:p0:i0:c36 source mesh 0 / island 36 | unknown | (1.17,-47.58,4.66) | (1.34,-47.08,5.06) | (1.25,-47.33,4.86) | 28 | 0.034 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-23.55,31.12,4.90) | (-23.04,31.30,5.27) | (-23.29,31.21,5.08) | 12 | 0.033 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-23.55,30.12,4.90) | (-23.04,30.30,5.27) | (-23.29,30.21,5.08) | 12 | 0.033 |
| n0:m0:p0:i0:c33 source mesh 0 / island 33 | unknown | (-0.84,-48.31,4.66) | (-0.66,-47.81,5.04) | (-0.75,-48.05,4.84) | 12 | 0.033 |
| n0:m0:p0:i0:c35 source mesh 0 / island 35 | unknown | (0.16,-48.31,4.66) | (0.34,-47.81,5.04) | (0.25,-48.05,4.84) | 12 | 0.033 |
| n0:m0:p0:i0:c49 source mesh 0 / island 49 | unknown | (0.66,-48.31,4.66) | (0.85,-47.81,5.04) | (0.75,-48.05,4.84) | 12 | 0.033 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-23.55,30.62,4.90) | (-23.04,30.80,5.27) | (-23.29,30.71,5.08) | 12 | 0.032 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-23.55,29.62,4.90) | (-23.04,29.80,5.27) | (-23.29,29.71,5.08) | 12 | 0.032 |
| n0:m0:p0:i0:c34 source mesh 0 / island 34 | unknown | (-0.34,-48.31,4.66) | (-0.16,-47.81,5.04) | (-0.25,-48.05,4.84) | 12 | 0.032 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-23.95,31.62,4.90) | (-23.45,31.80,5.25) | (-23.70,31.71,5.07) | 12 | 0.031 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-23.95,27.62,4.90) | (-23.45,27.80,5.25) | (-23.70,27.71,5.07) | 12 | 0.031 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-23.95,29.12,4.90) | (-23.45,29.30,5.25) | (-23.70,29.21,5.07) | 12 | 0.031 |
| n0:m0:p0:i0:c38 source mesh 0 / island 38 | unknown | (2.66,-48.71,4.66) | (2.84,-48.21,5.01) | (2.75,-48.46,4.83) | 12 | 0.031 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-23.95,33.12,4.90) | (-23.45,33.30,5.25) | (-23.70,33.21,5.07) | 12 | 0.030 |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (-2.83,-48.71,4.66) | (-2.66,-48.21,5.01) | (-2.75,-48.46,4.83) | 12 | 0.030 |
| n0:m0:p0:i0:c32 source mesh 0 / island 32 | unknown | (-1.33,-48.71,4.66) | (-1.16,-48.21,5.01) | (-1.25,-48.46,4.83) | 12 | 0.030 |
| n0:m0:p0:i0:c37 source mesh 0 / island 37 | unknown | (1.17,-48.71,4.66) | (1.34,-48.21,5.01) | (1.25,-48.46,4.83) | 12 | 0.030 |
| n0:m0:p0:i0:c45 source mesh 0 / island 45 | unknown | (-2.47,-46.68,4.94) | (-1.52,-46.63,5.06) | (-2.00,-46.66,5.00) | 12 | 0.005 |
| n0:m0:p0:i0:c46 source mesh 0 / island 46 | unknown | (1.53,-46.68,4.94) | (2.48,-46.63,5.06) | (2.00,-46.66,5.00) | 12 | 0.005 |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-21.92,27.99,5.18) | (-21.87,28.93,5.30) | (-21.89,28.46,5.24) | 12 | 0.005 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-21.92,31.99,5.18) | (-21.87,32.93,5.30) | (-21.89,32.46,5.24) | 12 | 0.005 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c62` / source mesh 0 / island 62. This body has a different source mesh/node instance from the other identified main button, or the other button is unresolved. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-30.443,-20.815,11.461),(-25.947,-13.126,28.241))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c60`; bbox ((-30.611,-21.569,17.001),(-27.906,-14.368,19.790)) mm; projected patch area 13.483 mm²; height spread 2.789 mm; rear-reference separation 0.861 mm.
  - `n0:m0:p0:i0:c29`; bbox ((-2.995,-21.889,17.748),(3.002,-20.906,19.150)) mm; projected patch area 3.673 mm²; height spread 1.402 mm; rear-reference separation 1.398 mm.
  - `n0:m0:p0:i0:c30`; bbox ((-2.919,-20.640,17.298),(2.926,-19.695,19.600)) mm; projected patch area 3.794 mm²; height spread 2.301 mm; rear-reference separation 1.398 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | unresolved | 1.410 |
| 1 | unresolved | 2.016 |
| 2 | unresolved | 2.382 |
| 3 | unresolved | 2.943 |
| 4 | unresolved | 3.742 |
| 5 | unresolved | 4.097 |
| 6 | unresolved | 1.625 |
| 7 | unresolved | 1.629 |
| 8 | unresolved | 1.643 |
| 9 | unresolved | 1.669 |
| 10 | unresolved | 1.708 |
| 11 | unresolved | 1.747 |
| 12 | unresolved | 1.804 |
| 13 | unresolved | 1.863 |
| 14 | unresolved | 1.929 |
| 15 | unresolved | 1.998 |
| 16 | unresolved | 29.626 |
| 17 | unresolved | 27.399 |
| 18 | unresolved | 26.821 |
| 19 | unresolved | 26.241 |
| 20 | unresolved | 25.667 |
| 21 | unresolved | 26.242 |
| 22 | unresolved | 26.809 |
| 23 | unresolved | 27.377 |
| 24 | unresolved | 29.593 |
| 25 | unresolved | 27.113 |
| 26 | unresolved | 26.528 |
| 27 | unresolved | 25.961 |
| 28 | unresolved | 25.912 |
| 29 | unresolved | 26.529 |
| 30 | unresolved | 27.142 |
| 31 | unresolved | 27.759 |
| 32 | unresolved | 27.740 |
| 33 | unresolved | 27.299 |
| 34 | unresolved | 26.891 |
| 35 | unresolved | 26.480 |
| 36 | unresolved | 27.022 |
| 37 | unresolved | 27.764 |
| 38 | unresolved | 28.506 |
| 39 | unresolved | 31.034 |
| 40 | unresolved | 28.843 |
| 41 | unresolved | 28.436 |
| 42 | unresolved | 27.634 |
| 43 | unresolved | 27.383 |
| 44 | unresolved | 28.007 |
| 45 | unresolved | 28.631 |
| 46 | unresolved | 29.234 |
| 47 | unresolved | 29.279 |
| 48 | unresolved | 28.680 |
| 49 | unresolved | 28.081 |
| 50 | unresolved | 27.422 |
| 51 | unresolved | 27.496 |
| 52 | unresolved | 27.978 |
| 53 | unresolved | 28.485 |
| 54 | unresolved | 31.492 |
| 55 | unresolved | 29.073 |
| 56 | unresolved | 28.310 |
| 57 | unresolved | 27.526 |
| 58 | unresolved | 26.792 |
| 59 | unresolved | 27.108 |
| 60 | unresolved | 27.399 |
| 61 | unresolved | 27.662 |
| 62 | unresolved | 29.519 |
| 63 | unresolved | 26.633 |
| 64 | unresolved | 25.650 |
| 65 | unresolved | 24.643 |
| 66 | unresolved | 24.132 |
| 67 | unresolved | 24.195 |
| 68 | unresolved | 24.225 |
| 69 | unresolved | 26.177 |
| 70 | unresolved | 23.366 |
| 71 | unresolved | 22.094 |
| 72 | unresolved | 20.770 |
| 73 | unresolved | 19.375 |
| 74 | unresolved | 18.944 |
| 75 | unresolved | 18.542 |
| 76 | unresolved | 18.040 |
| 77 | unresolved | 19.111 |
| 78 | unresolved | 15.310 |
| 79 | unresolved | 13.120 |
| 80 | unresolved | 10.620 |
| 81 | unresolved | 7.980 |
| 82 | unresolved | 5.048 |

Rear cutout / gap seen from above: candidate gap centreline. approximately straight at sampling resolution; maximum deviation from endpoint chord 0.086 mm. Polyline in [button-details.json](g-wolves-vuk/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c59`, source role `pcb_assembly`. Outline bounding size (x × y) **(56.825,89.676) mm**; bbox `((-27.578,-53.087,6.653),(29.247,36.589,7.453))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 10, bottom 46. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (-14.288,26.031,7.050) | 2.195 | 2.202 | round candidate |
| (-11.067,26.029,7.050) | 1.303 | 1.280 | round candidate |
| (15.504,26.029,7.050) | 1.303 | 1.280 | round candidate |
| (17.982,26.031,7.050) | 2.202 | 2.202 | round candidate |
| (-19.098,28.669,7.050) | 0.701 | 0.701 | round candidate |
| (-19.098,32.250,7.050) | 0.701 | 0.701 | round candidate |
| (-18.277,26.142,7.050) | 1.303 | 0.503 | opening/slot |
| (-17.971,-12.010,7.050) | 2.202 | 2.202 | round candidate |
| (-16.799,-35.991,7.050) | 0.998 | 0.998 | round candidate |
| (-16.799,-41.070,7.050) | 0.998 | 1.006 | round candidate |
| (-8.280,-40.389,7.050) | 0.800 | 0.800 | round candidate |
| (-6.498,-40.389,7.050) | 0.800 | 0.800 | round candidate |
| (0.620,-40.389,7.050) | 0.800 | 0.800 | round candidate |
| (-1.161,-40.389,7.050) | 0.800 | 0.800 | round candidate |
| (-2.939,-40.389,7.050) | 0.800 | 0.800 | round candidate |
| (-4.720,-40.389,7.050) | 0.800 | 0.800 | round candidate |
| (11.232,-39.742,7.050) | 1.295 | 1.280 | round candidate |
| (4.180,-40.389,7.050) | 0.800 | 0.800 | round candidate |
| (2.398,-40.389,7.050) | 0.800 | 0.800 | round candidate |
| (16.803,-41.070,7.050) | 1.006 | 1.006 | round candidate |
| (16.803,-35.990,7.050) | 1.006 | 0.998 | round candidate |
| (11.004,-34.833,7.050) | 2.195 | 1.806 | round candidate |
| (0.053,-28.764,7.050) | 13.899 | 19.142 | round candidate |
| (9.003,-28.134,7.050) | 0.998 | 0.998 | round candidate |
| (9.003,-33.133,7.050) | 0.998 | 0.998 | round candidate |
| (9.003,-30.634,7.050) | 0.998 | 0.998 | round candidate |
| (11.004,-26.431,7.050) | 2.195 | 1.798 | round candidate |
| (16.803,-30.908,7.050) | 1.006 | 0.998 | round candidate |
| (-9.170,-51.093,7.050) | 0.800 | 0.800 | round candidate |
| (-7.389,-51.093,7.050) | 0.800 | 0.800 | round candidate |
| (-5.611,-51.093,7.050) | 0.800 | 0.800 | round candidate |
| (-3.830,-51.093,7.050) | 0.800 | 0.800 | round candidate |
| (-2.052,-51.093,7.050) | 0.800 | 0.800 | round candidate |
| (-0.270,-51.093,7.050) | 0.800 | 0.800 | round candidate |
| (1.511,-51.093,7.050) | 0.800 | 0.800 | round candidate |
| (3.289,-51.093,7.050) | 0.800 | 0.800 | round candidate |
| (11.232,-42.741,7.050) | 2.195 | 2.202 | round candidate |
| (-1.673,-45.741,7.050) | 16.910 | 8.840 | round candidate |
| (-13.206,-44.388,7.050) | 2.195 | 2.202 | round candidate |
| (-9.998,-32.790,7.050) | 1.204 | 1.181 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c63 unknown | top | (0.305,-62.422) | (28.752,19.398) | 34.116 |
| n0:m0:p0:i0:c30 unknown | top | (-12.025,-43.059) | (10.928,-18.201) | 24.858 |
| n0:m0:p0:i0:c29 unknown | top | (-9.297,-41.618) | (8.001,-19.649) | 21.870 |
| n0:m0:p0:i0:c3 unknown | top | (-9.670,-16.784) | (6.531,-5.879) | 5.007 |
| n0:m0:p0:i0:c28 unknown | top | (-10.501,-51.190) | (5.700,-40.293) | 5.007 |
| n0:m0:p0:i0:c27 unknown | bottom | (-9.830,-49.856) | (6.485,-41.618) | 9.205 |
| n0:m0:p0:i0:c2 unknown | bottom | (-9.000,-15.450) | (7.316,-7.213) | 9.205 |
| n0:m0:p0:i0:c57 unknown | top | (13.899,-42.388) | (19.706,-29.586) | 10.348 |
| n0:m0:p0:i0:c55 unknown | top | (-19.699,-42.388) | (-13.899,-29.586) | 10.348 |
| n0:m0:p0:i0:c52 unknown | top | (7.506,-36.399) | (13.602,-24.869) | 15.020 |
| n0:m0:p0:i0:c51 unknown | bottom | (-4.466,-49.787) | (4.473,-42.213) | 4.359 |
| n0:m0:p0:i0:c25 unknown | bottom | (-25.025,25.989) | (-17.451,34.928) | 4.359 |
| n0:m0:p0:i0:c53 unknown | top | (-13.099,-33.388) | (-6.896,-27.193) | 5.494 |
| n0:m0:p0:i0:c68 unknown | bottom | (8.009,-7.075) | (15.858,-3.326) | 3.902 |
| n0:m0:p0:i0:c58 unknown | top | (11.804,-49.787) | (15.660,-46.290) | 0.000 |
| n0:m0:p0:i0:c21 unknown | bottom | (-19.508,28.260) | (-18.685,29.083) | 0.358 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](g-wolves-vuk/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](g-wolves-vuk/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](g-wolves-vuk/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](g-wolves-vuk/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
