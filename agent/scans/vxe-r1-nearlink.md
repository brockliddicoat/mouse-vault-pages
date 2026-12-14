Generated: 2026-11-16T03:33:17.096210+00:00

# VXE R1 Nearlink — AI exterior scan

- ID: `vxe-r1-nearlink`; brand: **VXE**. Preserved scan archive entry.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=vxe-r1-nearlink). Archived source file: `EloShapes-3D-Mice-2026-11-07\01_solid_scans\vxe-r1.glb`.
- Preserved historical delivered GLB: [download](../../scans/elo-vxe-r1-s.glb); 633,204 bytes, 401,928 delivered triangles; SHA-256 `da36d33969473562f7b792452e33e1518a8258872ad8e88bcc02dc695b9fa35e`.
- Recovered from source revision `427a84076d33f092cbd327e1db8db4ac79bea4a5`. Historical conversion removed 8 degenerate triangles. Recorded maximum conversion position error: 0.0003980890658011394 mm. That receipt is historical evidence; the original high-resolution master was not newly reverified. No new decimation, smoothing, filling or geometry repair occurs in this restoration.
- Historical catalog geometry alias: `elo-vxe-r1-s`; archive analysis ID: `ai-scan-elo-vxe-r1-s`. Multiple named variants may share this file. The archive's alias mapping is retained for lookup, not manufacturer certification.
- Measured delivered envelope length × width × height: **(120.760,64.305,38.330) mm**. Axes: +x right, +y inferred nose/front, +z inferred up. Origin and native-to-canonical transform are in [record.json](geometry/ai-scan-elo-vxe-r1-s/record.json). Orientation is inferred from geometry, not manufacturer-verified.
- Historical note: Archived exterior scan. Catalog aliases preserve historical mappings; equivalence to each named variant is not independently verified. 

## What the scan supports

Outer envelope, silhouettes, exterior heights, geometric centre sections and actual delivered triangle coordinates. Internal parts, PCB, screws, button hinges/fixings, tensioners, shell ribs, wall thickness and production assembly completeness are unavailable. A filled scan is not a manufactured solid shell. Closedness and enclosed volume are unassessed.

## Text-only files — plain GET

- [Measured source mesh/node inventory and provenance](geometry/ai-scan-elo-vxe-r1-s/record.json).
- [Numeric above/left silhouettes and centre sections](geometry/ai-scan-elo-vxe-r1-s/views.json.gz). Follow listed continuation pages if present. Closed polylines have at most 300 points, rounded to 0.05 mm; projection sampling is 0.25 mm.
- [96 × 64 outer-top height grid](geometry/ai-scan-elo-vxe-r1-s/depth-exterior-top.json.gz).
- [96 × 64 outer-bottom envelope height grid](geometry/ai-scan-elo-vxe-r1-s/depth-exterior-bottom.json.gz). This is the outer scan's lower surface, not the underside of a top shell.
- [View this model and download the STL](../../mouse.html?id=vxe-r1-nearlink).

Height grids contain integer tenths of a millimetre; -1 means no surface intersection. All files under /agent/scans/ are uncompressed text/JSON under 80,000 bytes. Every height grid is under 40,000 bytes. Binary GLBs are outside /agent/.

## Source meshes

| Mesh ordinal | Source node / mesh / primitive | Name | Min (x,y,z) mm | Max (x,y,z) mm | Surface centroid mm | Triangles |
|---:|---|---|---|---|---|---:|
| 0 | 0 / 0 / 0 | node-0 | (-32.15,-60.38,0.00) | (32.15,60.38,38.33) | (-0.20,2.72,14.00) | 401928 |

[AI scan index](index.md) · [Methods](METHODS.md) · [Main agent index](../index.md). Model rights remain with original authors and sources.
