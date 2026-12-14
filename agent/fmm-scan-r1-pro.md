Generated: 2026-12-13T04:51:37.995646+00:00

# VXE R1 Pro

- Slug: `fmm-scan-r1-pro`; brand: **VXE**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/vxe-r1-pro); original file `r1-pro_color.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `d0b6a8e6572bd544086673d11a24f5bae35bebb37f010b3641d1a934cdbc739f`. 204,169 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.377,64.160,38.219) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000004,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 VXE R1 Pro primitive0 | source mesh; contains 7 geometric islands | (-32.08,-60.19,0.00) | (32.08,60.19,38.22) | (0.00,1.24,14.06) | 204169 | not closed/oriented |

### Geometric bodies and role candidates

7 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-r1-pro/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-r1-pro/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 VXE R1 Pro / island 0 | exterior scan surface | (-32.08,-60.19,0.00) | (32.08,60.19,38.22) | (0.00,1.24,14.06) | 204159 | not closed/oriented |
| n0:m0:p0:i0:c3 VXE R1 Pro / island 3 | exterior scan surface | (-4.23,42.03,22.90) | (-4.18,42.16,23.01) | (-4.21,42.10,22.96) | 2 | not closed/oriented |
| n0:m0:p0:i0:c2 VXE R1 Pro / island 2 | exterior scan surface | (2.17,26.13,28.73) | (2.22,26.18,28.79) | (2.20,26.16,28.76) | 2 | not closed/oriented |
| n0:m0:p0:i0:c4 VXE R1 Pro / island 4 | exterior scan surface | (-3.03,25.88,27.96) | (-3.00,25.91,28.00) | (-3.01,25.89,27.98) | 2 | not closed/oriented |
| n0:m0:p0:i0:c1 VXE R1 Pro / island 1 | exterior scan surface | (4.21,26.93,27.96) | (4.22,26.96,28.01) | (4.21,26.94,27.98) | 1 | not closed/oriented |
| n0:m0:p0:i0:c6 VXE R1 Pro / island 6 | exterior scan surface | (-3.08,25.92,27.96) | (-3.05,25.96,27.97) | (-3.06,25.94,27.97) | 2 | not closed/oriented |
| n0:m0:p0:i0:c5 VXE R1 Pro / island 5 | exterior scan surface | (-3.17,25.94,27.88) | (-3.15,25.96,27.90) | (-3.16,25.95,27.89) | 1 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-r1-pro/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-r1-pro/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-r1-pro/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-r1-pro/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-r1-pro/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
