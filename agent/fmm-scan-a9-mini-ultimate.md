Generated: 2026-12-13T04:51:37.995646+00:00

# ATK A9 Mini Ultimate+

- Slug: `fmm-scan-a9-mini-ultimate`; brand: **ATK**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/atk-a9-mini-ultimate); original file `a9-mini-ultimate.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `726b680297867cf69b2d9f0094f3b1595f6b8446eef75bb64571a825e12a141e`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (117.527,61.453,38.761) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000006,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 ATK A9 Mini Ultimate+ primitive0 | source mesh; contains 8 geometric islands | (-30.73,-58.76,0.00) | (30.73,58.76,38.76) | (-0.06,0.19,15.16) | 150000 | 161047.923 |

### Geometric bodies and role candidates

8 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-a9-mini-ultimate/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-a9-mini-ultimate/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 ATK A9 Mini Ultimate+ / island 0 | exterior scan surface | (-30.73,-58.76,0.00) | (30.73,58.76,38.76) | (-0.06,0.19,15.16) | 149932 | 161047.927 |
| n0:m0:p0:i0:c1 ATK A9 Mini Ultimate+ / island 1 | exterior scan surface | (1.54,49.60,2.84) | (2.29,49.92,3.33) | (2.01,49.78,3.13) | 36 | 0.003 |
| n0:m0:p0:i0:c5 ATK A9 Mini Ultimate+ / island 5 | exterior scan surface | (0.12,21.70,30.67) | (0.33,21.84,30.79) | (0.22,21.78,30.71) | 4 | 0.000 |
| n0:m0:p0:i0:c3 ATK A9 Mini Ultimate+ / island 3 | exterior scan surface | (-2.78,50.21,2.19) | (-2.58,50.32,2.29) | (-2.62,50.25,2.23) | 12 | 0.000 |
| n0:m0:p0:i0:c7 ATK A9 Mini Ultimate+ / island 7 | exterior scan surface | (-25.47,47.64,10.79) | (-25.39,47.67,10.93) | (-25.42,47.65,10.84) | 4 | 0.000 |
| n0:m0:p0:i0:c6 ATK A9 Mini Ultimate+ / island 6 | exterior scan surface | (-0.62,21.59,30.61) | (-0.53,21.61,30.66) | (-0.58,21.60,30.63) | 4 | 0.000 |
| n0:m0:p0:i0:c4 ATK A9 Mini Ultimate+ / island 4 | exterior scan surface | (-3.05,50.26,2.20) | (-3.05,50.27,2.20) | (-3.05,50.26,2.20) | 4 | 0.000 |
| n0:m0:p0:i0:c2 ATK A9 Mini Ultimate+ / island 2 | exterior scan surface | (1.14,49.88,2.82) | (1.15,49.88,2.83) | (1.14,49.88,2.82) | 4 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-a9-mini-ultimate/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-a9-mini-ultimate/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-a9-mini-ultimate/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-a9-mini-ultimate/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-a9-mini-ultimate/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
