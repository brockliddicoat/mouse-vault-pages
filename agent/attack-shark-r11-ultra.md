Generated: 2026-11-13T08:06:52.675990+00:00

# Attack Shark R11 Ultra

- Slug: `attack-shark-r11-ultra`; brand: **Attack Shark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=attack-shark-r11-ultra); original file `attack-shark-r11-ultra.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `3e3d3e73bd7101ba0e3d8ec8ef13b3866ec617a949626228d0fecb9c29e42675`. 546,054 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (123.758,64.995,38.375) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.522969,-13.854326,5.906200)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 141,584 triangles and the lower shell has 83,880. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-ipi-qi-pro.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 16 geometric islands | (-32.50,-61.88,0.00) | (32.50,61.88,38.37) | (-0.59,4.80,13.66) | 546054 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.50,-61.88,0.00) | (32.50,61.88,38.37) | (-0.59,4.80,13.66) | 546054 | not closed/oriented |

### Geometric bodies and role candidates

16 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](attack-shark-r11-ultra/parts-1.md). Machine-readable: [parts-1.json](attack-shark-r11-ultra/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c14 shell 0 | bottom shell candidate | (-32.50,-61.88,0.30) | (32.50,61.69,38.37) | (0.18,-1.99,12.62) | 225464 | not closed/oriented |
| n0:m0:p0:i0:c8 shell 14 | right button candidate | (0.30,-14.61,10.71) | (29.76,61.88,36.74) | (14.56,27.37,24.41) | 16865 | not closed/oriented |
| n0:m0:p0:i0:c9 shell 2 | left button candidate | (-29.76,-14.61,10.71) | (-0.30,61.88,36.74) | (-14.56,27.37,24.41) | 16857 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | wheel candidate | (-9.50,24.89,3.30) | (12.50,50.89,29.30) | (0.15,37.89,16.30) | 228203 | not closed/oriented |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | skate candidate | (-28.31,-58.51,0.00) | (28.31,-34.11,0.50) | (-0.00,-46.48,0.25) | 1008 | 377.126 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-26.27,40.89,0.00) | (26.27,56.20,0.50) | (-0.00,47.44,0.25) | 792 | 322.504 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-15.50,-45.91,0.75) | (15.50,-33.61,0.80) | (-0.00,-38.75,0.77) | 684 | 15.203 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-6.60,0.59,0.00) | (6.60,19.49,0.50) | (-0.00,10.04,0.25) | 848 | 56.092 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-31.10,-12.77,4.60) | (-21.85,21.16,26.39) | (-26.11,3.79,17.71) | 10833 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-9.43,0.45,1.56) | (9.43,21.80,10.76) | (0.01,11.03,4.36) | 26325 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (11.00,3.39,0.55) | (19.00,16.39,6.60) | (15.00,9.88,3.23) | 3722 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-4.47,51.08,3.39) | (4.47,58.69,7.55) | (-0.00,54.82,5.05) | 1881 | not closed/oriented |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-4.44,4.76,5.60) | (4.44,19.13,9.01) | (0.00,12.29,7.81) | 4740 | 143.663 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-22.70,4.04,0.50) | (-11.50,15.74,4.65) | (-16.67,9.88,2.18) | 3398 | 83.720 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-17.60,16.79,0.75) | (-12.40,21.99,6.70) | (-15.00,19.39,3.61) | 2002 | 53.741 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-5.72,57.59,2.14) | (5.72,58.84,7.80) | (-0.00,58.11,4.97) | 2432 | 28.457 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c9` / shell 2. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-16.747,-14.613,26.500),(-9.254,-7.875,28.501))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c14`; bbox ((-27.572,-11.939,25.299),(-12.170,-8.396,27.044)) mm; projected patch area 2.883 mm²; height spread 1.745 mm; rear-reference separation 1.303 mm.
  - `n0:m0:p0:i0:c7`; bbox ((-28.154,-11.660,24.543),(-25.004,-8.139,26.213)) mm; projected patch area 10.370 mm²; height spread 1.669 mm; rear-reference separation 2.344 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.002 | 4.505 |
| 1 | 1.721 | 7.333 |
| 2 | 1.303 | 7.494 |
| 3 | 1.303 | 7.494 |
| 4 | 1.303 | 7.494 |
| 5 | 1.805 | 7.494 |
| 6 | 0.604 | 7.494 |
| 7 | 0.604 | 8.059 |
| 8 | 0.604 | 9.998 |
| 9 | 0.604 | 11.992 |
| 10 | 0.604 | 13.972 |
| 11 | 1.551 | 14.936 |
| 12 | 0.604 | 15.002 |
| 13 | 0.604 | 15.002 |
| 14 | 1.538 | 15.002 |
| 15 | 2.002 | 15.002 |
| 16 | 0.888 | 15.002 |
| 17 | 1.203 | 15.002 |
| 18 | 0.604 | 15.002 |
| 19 | 0.604 | 15.002 |
| 20 | 0.604 | 15.002 |
| 21 | 0.632 | 15.002 |
| 22 | 1.002 | 21.131 |
| 23 | 1.005 | 21.257 |
| 24 | 0.771 | 21.337 |
| 25 | 0.747 | 26.614 |
| 26 | 0.750 | 26.693 |
| 27 | 0.754 | 26.773 |
| 28 | 0.755 | 26.851 |
| 29 | 0.759 | 26.927 |
| 30 | 0.762 | 27.005 |
| 31 | 0.766 | 27.082 |
| 32 | 0.770 | 27.161 |
| 33 | 0.774 | 27.235 |
| 34 | 0.774 | 27.310 |
| 35 | 0.778 | 27.385 |
| 36 | 0.778 | 27.463 |
| 37 | 0.781 | 27.541 |
| 38 | 0.783 | 27.612 |
| 39 | 0.788 | 27.687 |
| 40 | 0.791 | 27.763 |
| 41 | 0.790 | 27.840 |
| 42 | 0.792 | 27.913 |
| 43 | 0.797 | 27.985 |
| 44 | 0.797 | 28.062 |
| 45 | 0.798 | 28.136 |
| 46 | 0.802 | 24.710 |
| 47 | 0.804 | 24.011 |
| 48 | 0.806 | 24.054 |
| 49 | 0.808 | 24.127 |
| 50 | 0.808 | 24.201 |
| 51 | 0.808 | 24.270 |
| 52 | 0.809 | 24.340 |
| 53 | 0.806 | 24.415 |
| 54 | 0.807 | 24.488 |
| 55 | 0.806 | 24.554 |
| 56 | 0.804 | 24.623 |
| 57 | 0.806 | 24.694 |
| 58 | 0.802 | 24.767 |
| 59 | 0.800 | 24.836 |
| 60 | 2.000 | 24.905 |
| 61 | 0.790 | 24.974 |
| 62 | 0.792 | 25.041 |
| 63 | 0.797 | 25.107 |
| 64 | 0.792 | 25.159 |
| 65 | 0.784 | 24.783 |
| 66 | 0.785 | 24.204 |
| 67 | 0.779 | 23.489 |
| 68 | 0.778 | 22.626 |
| 69 | 0.777 | 21.584 |
| 70 | 0.784 | 20.347 |
| 71 | 0.781 | 18.861 |
| 72 | 0.785 | 17.089 |
| 73 | 0.790 | 14.988 |
| 74 | 0.787 | 12.426 |
| 75 | 0.795 | 9.070 |
| 76 | 1.884 | 4.243 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 3.275 mm. Polyline in [button-details.json](attack-shark-r11-ultra/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c8` / shell 14. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((9.246,-14.613,26.500),(16.747,-7.875,28.501))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c14`; bbox ((12.170,-11.939,26.197),(26.099,-10.285,27.044)) mm; projected patch area 1.629 mm²; height spread 0.846 mm; rear-reference separation 1.303 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.002 | 4.505 |
| 1 | 1.722 | 7.326 |
| 2 | 1.303 | 7.501 |
| 3 | 1.303 | 7.501 |
| 4 | 1.303 | 7.501 |
| 5 | 1.806 | 7.501 |
| 6 | 0.604 | 7.501 |
| 7 | 0.604 | 8.065 |
| 8 | 0.604 | 9.992 |
| 9 | 0.604 | 11.990 |
| 10 | 0.604 | 13.972 |
| 11 | 1.551 | 14.936 |
| 12 | 0.604 | 15.002 |
| 13 | 0.604 | 15.002 |
| 14 | 1.538 | 15.002 |
| 15 | 2.002 | 15.002 |
| 16 | 0.888 | 15.002 |
| 17 | 1.203 | 15.002 |
| 18 | 0.604 | 15.002 |
| 19 | 0.604 | 15.002 |
| 20 | 0.604 | 15.002 |
| 21 | 0.632 | 15.002 |
| 22 | 1.002 | 21.131 |
| 23 | 1.005 | 21.257 |
| 24 | 0.772 | 21.337 |
| 25 | 0.747 | 26.614 |
| 26 | 0.750 | 26.693 |
| 27 | 0.754 | 26.770 |
| 28 | 0.755 | 26.846 |
| 29 | 0.759 | 26.927 |
| 30 | 0.762 | 27.005 |
| 31 | 0.765 | 27.079 |
| 32 | 0.769 | 27.156 |
| 33 | 0.773 | 27.235 |
| 34 | 0.774 | 27.310 |
| 35 | 0.778 | 27.385 |
| 36 | 0.778 | 27.461 |
| 37 | 0.781 | 27.536 |
| 38 | 0.781 | 27.612 |
| 39 | 0.787 | 27.687 |
| 40 | 0.791 | 27.763 |
| 41 | 0.790 | 27.840 |
| 42 | 0.792 | 27.913 |
| 43 | 0.797 | 27.985 |
| 44 | 0.797 | 28.059 |
| 45 | 0.797 | 28.131 |
| 46 | 0.801 | 24.714 |
| 47 | 0.803 | 24.006 |
| 48 | 0.806 | 24.054 |
| 49 | 0.807 | 24.127 |
| 50 | 0.809 | 24.201 |
| 51 | 0.808 | 24.270 |
| 52 | 0.809 | 24.340 |
| 53 | 0.806 | 24.410 |
| 54 | 0.808 | 24.480 |
| 55 | 0.806 | 24.551 |
| 56 | 0.804 | 24.623 |
| 57 | 0.806 | 24.694 |
| 58 | 0.802 | 24.762 |
| 59 | 0.799 | 24.833 |
| 60 | 2.000 | 24.905 |
| 61 | 0.791 | 24.974 |
| 62 | 0.793 | 25.041 |
| 63 | 0.797 | 25.107 |
| 64 | 0.792 | 25.159 |
| 65 | 0.784 | 24.783 |
| 66 | 0.785 | 24.204 |
| 67 | 0.779 | 23.489 |
| 68 | 0.778 | 22.626 |
| 69 | 0.777 | 21.584 |
| 70 | 0.783 | 20.347 |
| 71 | 0.781 | 18.861 |
| 72 | 0.784 | 17.089 |
| 73 | 0.789 | 14.988 |
| 74 | 0.787 | 12.426 |
| 75 | 0.795 | 9.070 |
| 76 | 1.886 | 4.243 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 3.448 mm. Polyline in [button-details.json](attack-shark-r11-ultra/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](attack-shark-r11-ultra/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](attack-shark-r11-ultra/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](attack-shark-r11-ultra/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
