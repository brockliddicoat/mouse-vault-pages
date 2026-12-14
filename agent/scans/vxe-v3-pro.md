Generated: 2026-11-16T03:33:17.096210+00:00

# VXE V3 Pro — AI exterior scan

- ID: `vxe-v3-pro`; brand: **VXE**. Preserved scan archive entry.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=vxe-v3-pro). Archived source file: `EloShapes-3D-Mice-2026-11-07\01_solid_scans\vxe-v3.glb`.
- Preserved historical delivered GLB: [download](../../scans/elo-vxe-v3-pro.glb); 635,848 bytes, 401,922 delivered triangles; SHA-256 `b4d4f68140c76971447357e40f1ed3439358c0e2907008d3189c228eee8e14da`.
- Recovered from source revision `427a84076d33f092cbd327e1db8db4ac79bea4a5`. Historical conversion removed 24 degenerate triangles. Recorded maximum conversion position error: 0.0003805017110086769 mm. That receipt is historical evidence; the original high-resolution master was not newly reverified. No new decimation, smoothing, filling or geometry repair occurs in this restoration.
- Historical catalog geometry alias: `elo-vxe-v3-pro`; archive analysis ID: `ai-scan-elo-vxe-v3-pro`. Multiple named variants may share this file. The archive's alias mapping is retained for lookup, not manufacturer certification.
- Measured delivered envelope length × width × height: **(116.553,64.106,38.353) mm**. Axes: +x right, +y inferred nose/front, +z inferred up. Origin and native-to-canonical transform are in [record.json](geometry/ai-scan-elo-vxe-v3-pro/record.json). Orientation is inferred from geometry, not manufacturer-verified.
- Historical note: Archived exterior scan. Catalog aliases preserve historical mappings; equivalence to each named variant is not independently verified. 

## What the scan supports

Outer envelope, silhouettes, exterior heights, geometric centre sections and actual delivered triangle coordinates. Internal parts, PCB, screws, button hinges/fixings, tensioners, shell ribs, wall thickness and production assembly completeness are unavailable. A filled scan is not a manufactured solid shell. Closedness and enclosed volume are unassessed.

## Text-only files — plain GET

- [Measured source mesh/node inventory and provenance](geometry/ai-scan-elo-vxe-v3-pro/record.json).
- [Numeric above/left silhouettes and centre sections](geometry/ai-scan-elo-vxe-v3-pro/views.json.gz). Follow listed continuation pages if present. Closed polylines have at most 300 points, rounded to 0.05 mm; projection sampling is 0.25 mm.
- [96 × 64 outer-top height grid](geometry/ai-scan-elo-vxe-v3-pro/depth-exterior-top.json.gz).
- [96 × 64 outer-bottom envelope height grid](geometry/ai-scan-elo-vxe-v3-pro/depth-exterior-bottom.json.gz). This is the outer scan's lower surface, not the underside of a top shell.
- [View this model and download the STL](../../mouse.html?id=vxe-v3-pro).

Height grids contain integer tenths of a millimetre; -1 means no surface intersection. All files under /agent/scans/ are uncompressed text/JSON under 80,000 bytes. Every height grid is under 40,000 bytes. Binary GLBs are outside /agent/.

## Source meshes

| Mesh ordinal | Source node / mesh / primitive | Name | Min (x,y,z) mm | Max (x,y,z) mm | Surface centroid mm | Triangles |
|---:|---|---|---|---|---|---:|
| 0 | 0 / 0 / 0 | node-0 | (-32.05,-58.28,0.00) | (32.05,58.28,38.35) | (-0.48,-1.17,15.34) | 401922 |

[AI scan index](index.md) · [Methods](METHODS.md) · [Main agent index](../index.md). Model rights remain with original authors and sources.
