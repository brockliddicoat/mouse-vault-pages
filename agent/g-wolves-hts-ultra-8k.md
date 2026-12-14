Generated: 2026-11-13T07:48:11.240427+00:00

# G-Wolves HTS Ultra 8K

- Slug: `g-wolves-hts-ultra-8k`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=g-wolves-hts-ultra-8k); original file `g-wolves-hts-ultra-8k.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `ce1d7c8ffa3eaa3e020b0812f9ccc3f6da9ca110d7a777510f4aa30062778e94`. 181,256 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (112.257,61.593,40.406) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.759471,-0.003209,7.544506)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 75,353 triangles and the lower shell has 16,701. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-g-wolves-hts-ultra-8k.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 43 geometric islands | (-30.80,-56.13,0.00) | (30.80,56.13,40.41) | (-0.55,5.54,13.72) | 181256 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-30.80,-56.13,0.00) | (30.80,56.13,40.41) | (-0.55,5.54,13.72) | 181256 | not closed/oriented |

### Geometric bodies and role candidates

43 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](g-wolves-hts-ultra-8k/parts-1.md). Machine-readable: [parts-1.json](g-wolves-hts-ultra-8k/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c32 shell 1 | bottom shell candidate | (-30.34,-56.13,0.60) | (30.80,48.37,40.41) | (0.19,-1.25,14.67) | 92353 | not closed/oriented |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | bottom shell candidate | (-25.30,-50.77,0.50) | (25.75,46.47,0.60) | (-0.15,-2.19,0.55) | 584 | not closed/oriented |
| n0:m0:p0:i0:c30 pcb_assembly 3 | pcb_assembly | (-26.18,-15.93,6.65) | (26.62,44.17,7.45) | (0.11,12.80,7.05) | 1382 | not closed/oriented |
| n0:m0:p0:i0:c37 shell 28 | right button candidate | (0.52,-22.06,10.94) | (28.47,56.13,40.04) | (13.80,21.05,26.72) | 15052 | not closed/oriented |
| n0:m0:p0:i0:c38 source mesh 0 / island 38 | left button candidate | (-28.01,-22.06,10.94) | (-0.08,56.13,40.04) | (-13.30,21.45,26.61) | 14978 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | wheel candidate | (-10.70,16.64,7.02) | (12.25,41.50,31.88) | (0.43,29.07,19.45) | 28065 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-21.78,-51.12,0.00) | (22.22,-36.81,0.60) | (0.22,-44.85,0.30) | 396 | 172.224 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-21.78,36.94,0.00) | (22.22,47.87,0.60) | (0.22,42.84,0.30) | 216 | 160.455 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | left main switch candidate | (-18.83,27.67,4.26) | (-12.93,40.47,14.75) | (-15.88,34.13,10.25) | 5222 | not closed/oriented |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | right main switch candidate | (13.08,27.67,4.26) | (18.98,40.47,14.75) | (16.02,34.13,10.25) | 5240 | not closed/oriented |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (-30.80,-13.93,6.60) | (-21.78,22.07,26.76) | (-26.12,4.16,16.14) | 2719 | not closed/oriented |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-6.26,5.95,1.71) | (10.06,14.19,10.91) | (1.59,10.07,5.24) | 6838 | not closed/oriented |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (-4.24,37.59,3.49) | (4.70,45.17,7.85) | (0.22,41.21,5.17) | 5888 | not closed/oriented |
| n0:m0:p0:i0:c35 source mesh 0 / island 35 | unknown | (-24.42,-10.18,14.55) | (-19.33,-1.48,22.45) | (-22.28,-5.82,19.90) | 432 | 138.724 |
| n0:m0:p0:i0:c34 source mesh 0 / island 34 | unknown | (-24.42,7.72,14.55) | (-19.33,16.42,22.45) | (-22.28,12.08,19.90) | 432 | 138.722 |
| n0:m0:p0:i0:c42 source mesh 0 / island 42 | unknown | (12.30,12.20,3.25) | (20.15,15.95,7.15) | (16.22,13.59,5.84) | 444 | 28.730 |
| n0:m0:p0:i0:c36 source mesh 0 / island 36 | unknown | (3.72,-3.93,29.00) | (19.83,16.67,32.30) | (12.40,2.84,32.18) | 127 | not closed/oriented |
| n0:m0:p0:i0:c39 source mesh 0 / island 39 | unknown | (-23.63,-1.24,17.60) | (-23.63,7.47,22.45) | (-23.63,3.05,20.03) | 8 | not closed/oriented |
| n0:m0:p0:i0:c33 source mesh 0 / island 33 | unknown | (-1.22,-53.55,6.03) | (1.68,-53.33,6.39) | (0.23,-53.39,6.26) | 40 | 0.083 |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (1.61,38.83,4.34) | (2.42,39.65,4.70) | (2.01,39.24,4.53) | 300 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-1.98,38.83,4.34) | (-1.15,39.65,4.70) | (-1.57,39.24,4.49) | 204 | 0.110 |
| n0:m0:p0:i0:c40 source mesh 0 / island 40 | unknown | (25.25,3.16,4.60) | (26.30,4.46,4.65) | (25.77,3.81,4.62) | 6 | not closed/oriented |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (1.38,42.06,4.86) | (1.57,42.56,5.26) | (1.47,42.31,5.06) | 12 | 0.037 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (0.88,42.06,4.86) | (1.07,42.56,5.26) | (0.97,42.31,5.06) | 12 | 0.037 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-0.61,42.06,4.86) | (-0.44,42.56,5.26) | (-0.52,42.31,5.06) | 12 | 0.036 |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-0.11,42.06,4.86) | (0.07,42.56,5.26) | (-0.02,42.31,5.06) | 12 | 0.036 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (0.39,42.06,4.86) | (0.57,42.56,5.26) | (0.48,42.31,5.06) | 12 | 0.036 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (2.88,42.06,4.86) | (3.07,42.56,5.26) | (2.97,42.32,5.06) | 43 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-1.11,42.46,4.86) | (-0.94,42.96,5.26) | (-1.02,42.71,5.06) | 28 | 0.036 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-2.61,42.06,4.86) | (-2.44,42.56,5.26) | (-2.52,42.32,5.06) | 43 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (0.88,43.19,4.86) | (1.07,43.69,5.23) | (0.97,43.44,5.04) | 12 | 0.034 |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-0.61,43.19,4.86) | (-0.44,43.69,5.23) | (-0.52,43.44,5.04) | 12 | 0.032 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-0.11,43.19,4.86) | (0.07,43.69,5.23) | (-0.02,43.44,5.04) | 12 | 0.032 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (0.39,43.19,4.86) | (0.57,43.69,5.23) | (0.48,43.44,5.04) | 12 | 0.032 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (1.38,43.59,4.86) | (1.57,44.09,5.21) | (1.47,43.84,5.03) | 12 | 0.032 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (2.88,43.59,4.86) | (3.07,44.09,5.21) | (2.97,43.84,5.03) | 12 | 0.032 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-2.61,43.59,4.86) | (-2.44,44.09,5.21) | (-2.52,43.84,5.03) | 12 | 0.031 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-1.11,43.59,4.86) | (-0.94,44.09,5.21) | (-1.02,43.84,5.03) | 12 | 0.031 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (1.75,42.01,5.14) | (2.70,42.06,5.26) | (2.22,42.04,5.20) | 12 | 0.005 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-2.24,42.01,5.14) | (-1.31,42.06,5.26) | (-1.78,42.04,5.20) | 12 | 0.005 |
| n0:m0:p0:i0:c41 source mesh 0 / island 41 | unknown | (26.25,3.57,24.60) | (26.43,4.07,24.60) | (26.34,3.82,24.60) | 8 | not closed/oriented |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-14.71,31.52,9.93) | (-14.67,31.52,9.95) | (-14.68,31.52,9.94) | 14 | not closed/oriented |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | unknown | (17.19,31.52,9.93) | (17.24,31.52,9.95) | (17.22,31.52,9.94) | 14 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c38` / source mesh 0 / island 38. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-13.276,-22.060,31.602),(-8.274,-12.426,33.602))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c32`; bbox ((-20.991,-21.793,31.547),(-9.774,-18.579,32.102)) mm; projected patch area 2.066 mm²; height spread 0.555 mm; rear-reference separation 1.055 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.001 | 0.618 |
| 1 | 1.924 | 3.989 |
| 2 | unresolved | 4.882 |
| 3 | unresolved | 5.002 |
| 4 | 2.001 | 5.002 |
| 5 | 1.000 | 5.002 |
| 6 | 1.000 | 5.002 |
| 7 | 1.000 | 5.002 |
| 8 | 1.000 | 5.002 |
| 9 | 2.001 | 5.002 |
| 10 | 2.001 | 10.304 |
| 11 | 0.404 | 13.774 |
| 12 | 0.404 | 13.999 |
| 13 | 1.203 | 13.999 |
| 14 | 2.001 | 13.999 |
| 15 | 2.001 | 13.999 |
| 16 | 0.702 | 13.999 |
| 17 | 1.000 | 13.999 |
| 18 | 2.001 | 13.999 |
| 19 | 1.501 | 13.999 |
| 20 | 1.501 | 13.999 |
| 21 | 1.000 | 13.999 |
| 22 | 2.001 | 13.999 |
| 23 | unresolved | 13.999 |
| 24 | 2.367 | 17.699 |
| 25 | 1.256 | 17.699 |
| 26 | 1.250 | 17.699 |
| 27 | 1.291 | 19.076 |
| 28 | 1.309 | 21.324 |
| 29 | 0.989 | 23.327 |
| 30 | 1.323 | 24.851 |
| 31 | 1.254 | 25.530 |
| 32 | 1.052 | 25.858 |
| 33 | 1.585 | 26.016 |
| 34 | 1.609 | 26.144 |
| 35 | 1.096 | 26.272 |
| 36 | 0.917 | 26.400 |
| 37 | 0.903 | 26.528 |
| 38 | 1.315 | 26.641 |
| 39 | 2.024 | 26.736 |
| 40 | 1.094 | 26.830 |
| 41 | 0.989 | 26.922 |
| 42 | 1.263 | 27.014 |
| 43 | 0.938 | 27.096 |
| 44 | 1.153 | 27.182 |
| 45 | 1.260 | 27.273 |
| 46 | 1.060 | 27.343 |
| 47 | 1.207 | 24.097 |
| 48 | 1.023 | 23.316 |
| 49 | 0.902 | 22.951 |
| 50 | 1.375 | 22.861 |
| 51 | 0.887 | 22.908 |
| 52 | 0.948 | 22.961 |
| 53 | 1.383 | 23.014 |
| 54 | 0.978 | 23.041 |
| 55 | 1.032 | 23.064 |
| 56 | 1.272 | 23.086 |
| 57 | 0.829 | 23.108 |
| 58 | 1.143 | 23.130 |
| 59 | 1.225 | 23.153 |
| 60 | 0.811 | 23.171 |
| 61 | 1.196 | 23.184 |
| 62 | 1.008 | 23.197 |
| 63 | 0.895 | 23.203 |
| 64 | 1.345 | 23.217 |
| 65 | 0.920 | 23.235 |
| 66 | 0.937 | 23.197 |
| 67 | 1.242 | 23.098 |
| 68 | 0.942 | 22.425 |
| 69 | 2.105 | 21.481 |
| 70 | 1.360 | 20.231 |
| 71 | 1.006 | 18.566 |
| 72 | 1.275 | 16.620 |
| 73 | 1.383 | 14.417 |
| 74 | 1.447 | 12.037 |
| 75 | 1.480 | 9.470 |
| 76 | 2.955 | 6.746 |
| 77 | 3.227 | 3.924 |
| 78 | 1.827 | 1.010 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord unresolved mm. Polyline in [button-details.json](g-wolves-hts-ultra-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c37` / shell 28. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((8.726,-22.060,31.602),(13.721,-12.426,33.602))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c32`; bbox ((10.227,-21.793,31.547),(21.443,-18.579,32.102)) mm; projected patch area 2.043 mm²; height spread 0.555 mm; rear-reference separation 1.055 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.001 | 0.624 |
| 1 | 1.924 | 3.988 |
| 2 | unresolved | 4.886 |
| 3 | unresolved | 4.995 |
| 4 | 2.001 | 4.995 |
| 5 | 1.000 | 4.995 |
| 6 | 1.000 | 4.995 |
| 7 | 1.000 | 4.995 |
| 8 | 1.000 | 4.995 |
| 9 | 2.001 | 4.995 |
| 10 | 2.001 | 12.260 |
| 11 | 0.404 | 13.769 |
| 12 | 0.404 | 13.999 |
| 13 | 1.203 | 13.999 |
| 14 | 2.001 | 13.999 |
| 15 | 2.001 | 13.999 |
| 16 | 0.702 | 13.999 |
| 17 | 1.000 | 13.999 |
| 18 | 2.001 | 13.999 |
| 19 | 1.501 | 13.999 |
| 20 | 1.501 | 13.999 |
| 21 | 1.000 | 13.999 |
| 22 | 2.001 | 13.999 |
| 23 | unresolved | 13.999 |
| 24 | 2.362 | 17.699 |
| 25 | 1.265 | 17.699 |
| 26 | 1.266 | 17.699 |
| 27 | 1.318 | 19.076 |
| 28 | 1.356 | 21.314 |
| 29 | 0.991 | 23.327 |
| 30 | 1.317 | 24.850 |
| 31 | 1.236 | 25.524 |
| 32 | 1.052 | 25.858 |
| 33 | 1.585 | 26.017 |
| 34 | 1.609 | 26.145 |
| 35 | 1.107 | 26.274 |
| 36 | 0.915 | 26.403 |
| 37 | 0.903 | 26.531 |
| 38 | 1.311 | 26.644 |
| 39 | 2.027 | 26.735 |
| 40 | 1.092 | 26.832 |
| 41 | 0.986 | 26.924 |
| 42 | 1.269 | 27.015 |
| 43 | 0.937 | 27.104 |
| 44 | 1.151 | 27.192 |
| 45 | 1.260 | 27.281 |
| 46 | 1.060 | 27.349 |
| 47 | 1.208 | 24.100 |
| 48 | 1.022 | 23.317 |
| 49 | 0.897 | 22.949 |
| 50 | 1.381 | 22.863 |
| 51 | 0.885 | 22.912 |
| 52 | 0.949 | 22.963 |
| 53 | 1.384 | 23.014 |
| 54 | 0.975 | 23.038 |
| 55 | 1.037 | 23.057 |
| 56 | 1.274 | 23.086 |
| 57 | 0.828 | 23.113 |
| 58 | 1.162 | 23.133 |
| 59 | 1.227 | 23.154 |
| 60 | 0.809 | 23.172 |
| 61 | 1.197 | 23.186 |
| 62 | 1.007 | 23.200 |
| 63 | 0.905 | 23.214 |
| 64 | 1.356 | 23.228 |
| 65 | 0.924 | 23.242 |
| 66 | 0.941 | 23.200 |
| 67 | 1.245 | 23.098 |
| 68 | 0.941 | 22.429 |
| 69 | 2.103 | 21.483 |
| 70 | 1.362 | 20.231 |
| 71 | 1.001 | 18.574 |
| 72 | 1.281 | 16.619 |
| 73 | 1.386 | 14.427 |
| 74 | 1.446 | 12.038 |
| 75 | 1.476 | 9.479 |
| 76 | 2.951 | 6.754 |
| 77 | 3.235 | 3.917 |
| 78 | 1.828 | 1.008 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 1.428 mm. Polyline in [button-details.json](g-wolves-hts-ultra-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c30`, source role `pcb_assembly`. Outline bounding size (x × y) **(52.802,60.099) mm**; bbox `((-26.178,-15.928,6.653),(26.624,44.172,7.448))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 5, bottom 24. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (-14.776,-13.728,7.050) | 3.001 | 2.974 | round candidate |
| (15.223,-13.728,7.050) | 3.001 | 2.974 | round candidate |
| (17.723,4.072,7.050) | 1.603 | 1.597 | round candidate |
| (-17.277,4.072,7.050) | 1.603 | 1.597 | round candidate |
| (20.474,4.072,7.050) | 1.295 | 1.281 | round candidate |
| (-20.026,4.072,7.050) | 1.302 | 1.281 | round candidate |
| (21.224,39.071,7.050) | 1.302 | 1.281 | round candidate |
| (8.725,38.572,7.050) | 3.001 | 2.974 | round candidate |
| (16.723,23.071,7.050) | 3.001 | 2.967 | round candidate |
| (0.223,29.072,7.050) | 10.004 | 11.998 | round candidate |
| (-8.275,38.572,7.050) | 3.001 | 2.974 | round candidate |
| (-20.777,39.071,7.050) | 1.295 | 1.281 | round candidate |
| (-6.276,20.072,7.050) | 2.994 | 2.974 | round candidate |
| (2.203,10.072,7.050) | 17.404 | 8.599 | opening/slot |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c3 wheel candidate | top | (-10.699,16.640) | (12.248,41.499) | 24.852 |
| n0:m0:p0:i0:c25 unknown | bottom | (-6.259,5.951) | (10.055,14.194) | 9.195 |
| n0:m0:p0:i0:c27 left main switch candidate | top | (-18.826,27.672) | (-12.926,40.471) | 10.490 |
| n0:m0:p0:i0:c29 right main switch candidate | top | (13.077,27.672) | (18.977,40.471) | 10.490 |
| n0:m0:p0:i0:c24 unknown | bottom | (-4.245,37.594) | (4.697,45.172) | 4.365 |
| n0:m0:p0:i0:c42 unknown | bottom | (12.296,12.200) | (20.148,15.948) | 3.899 |
| n0:m0:p0:i0:c40 unknown | bottom | (25.246,3.162) | (26.302,4.464) | 0.048 |
| n0:m0:p0:i0:c20 unknown | bottom | (-1.977,38.834) | (-1.155,39.649) | 0.363 |
| n0:m0:p0:i0:c21 unknown | bottom | (1.607,38.834) | (2.422,39.649) | 0.363 |
| n0:m0:p0:i0:c14 unknown | bottom | (1.381,42.061) | (1.566,42.561) | 0.404 |
| n0:m0:p0:i0:c6 unknown | bottom | (0.880,43.192) | (1.065,43.692) | 0.377 |
| n0:m0:p0:i0:c12 unknown | bottom | (0.880,42.061) | (1.065,42.561) | 0.404 |
| n0:m0:p0:i0:c15 unknown | bottom | (2.881,42.061) | (3.066,42.561) | 0.404 |
| n0:m0:p0:i0:c5 unknown | bottom | (1.381,43.589) | (1.566,44.089) | 0.356 |
| n0:m0:p0:i0:c4 unknown | bottom | (2.881,43.589) | (3.066,44.089) | 0.356 |
| n0:m0:p0:i0:c22 unknown | bottom | (-0.613,43.192) | (-0.435,43.692) | 0.377 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](g-wolves-hts-ultra-8k/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](g-wolves-hts-ultra-8k/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](g-wolves-hts-ultra-8k/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](g-wolves-hts-ultra-8k/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
