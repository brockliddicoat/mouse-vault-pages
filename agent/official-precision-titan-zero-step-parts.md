Generated: 2026-11-13T08:06:52.675990+00:00

# Precision Gaming Gear Titan-Ø · official STEP parts

- Slug: `official-precision-titan-zero-step-parts`; brand: **Precision Gaming Gear**; category: **partial**.
- Source / credit: [Precision Gaming Gear official CAD](https://precisiongaminggear.com/products/titan-o); original file `TitanZero.STEP`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `d822997ad231d158aa604cc86e8aa6f79110bf96fe7805f891ebb6c162afee3b`. 1,070,221 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (45.863,40.797,18.568) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.000000,-9.283911,0.000000)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 official-precision-titan-zero-step-parts primitive0 | source mesh; contains 4 geometric islands | (-20.40,-22.93,0.00) | (20.40,22.93,18.57) | (0.91,-0.97,6.69) | 1070221 | not closed/oriented |

### Geometric bodies and role candidates

4 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](official-precision-titan-zero-step-parts/parts-1.md). Machine-readable: [parts-1.json](official-precision-titan-zero-step-parts/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c2 shell 0 | bottom shell candidate | (-20.40,-22.93,0.04) | (20.40,22.47,18.57) | (-1.52,-5.13,6.83) | 733229 | not closed/oriented |
| n0:m0:p0:i0:c1 shell 2 | right button candidate | (9.09,-0.25,0.00) | (17.09,21.48,17.08) | (12.55,10.55,8.14) | 186866 | not closed/oriented |
| n0:m0:p0:i0:c3 official-precision-titan-zero-step-parts / island 3 | unknown | (-6.74,6.74,0.04) | (9.76,22.93,10.06) | (1.57,13.60,3.19) | 149118 | 446.400 |
| n0:m0:p0:i0:c0 official-precision-titan-zero-step-parts / island 0 | unknown | (13.40,-20.88,12.62) | (16.40,-18.38,15.12) | (14.90,-19.63,13.87) | 1008 | 11.040 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Right main button candidate

- Body `n0:m0:p0:i0:c1` / shell 2. This body has a different source mesh/node instance from the other identified main button, or the other button is unresolved. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((10.921,-0.248,0.438),(16.076,5.927,17.070))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: **unresolved**; no nearby planar patch passed the stated geometric test. It is not labelled a flat rib top.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | unresolved | 0.008 |
| 1 | 4.160 | 4.966 |
| 2 | 5.347 | 5.129 |
| 3 | unresolved | 5.127 |
| 4 | 5.449 | 5.001 |
| 5 | 3.329 | 4.724 |
| 6 | 1.800 | 4.466 |
| 7 | 5.421 | 3.996 |
| 8 | unresolved | 3.852 |
| 9 | 2.932 | 4.071 |
| 10 | unresolved | 3.244 |
| 11 | 3.502 | 3.209 |
| 12 | 3.903 | 3.186 |
| 13 | 3.177 | 3.188 |
| 14 | 1.980 | 4.349 |
| 15 | 1.453 | 6.285 |
| 16 | 1.434 | 7.216 |
| 17 | 1.226 | 7.868 |
| 18 | 1.469 | 7.984 |
| 19 | 2.284 | 7.587 |
| 20 | 1.968 | 6.587 |
| 21 | 1.524 | 4.604 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 1.935 mm. Polyline in [button-details.json](official-precision-titan-zero-step-parts/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](official-precision-titan-zero-step-parts/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](official-precision-titan-zero-step-parts/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](official-precision-titan-zero-step-parts/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
