Generated: 2026-11-16T03:33:17.096210+00:00

# Scyrox V12M — AI exterior scan

- ID: `scyrox-v12m`; brand: **Scyrox**. Preserved scan archive entry.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=scyrox-v12m). Archived source file: `EloShapes-3D-Mice-2026-11-07\01_solid_scans\scyrox-v12m.glb`.
- Preserved historical delivered GLB: [download](../../scans/elo-scyrox-v12m.glb); 881,564 bytes, 614,216 delivered triangles; SHA-256 `e0ad9eab4a27edd96efbe60b9e92059fe8b7a8694d0bcd24c73b31eefe06e9a5`.
- Recovered from source revision `427a84076d33f092cbd327e1db8db4ac79bea4a5`. Historical conversion removed 128 degenerate triangles. Recorded maximum conversion position error: 0.0003986609601604001 mm. That receipt is historical evidence; the original high-resolution master was not newly reverified. No new decimation, smoothing, filling or geometry repair occurs in this restoration.
- Historical catalog geometry alias: `elo-scyrox-v12m`; archive analysis ID: `ai-scan-elo-scyrox-v12m`. Multiple named variants may share this file. The archive's alias mapping is retained for lookup, not manufacturer certification.
- Measured delivered envelope length × width × height: **(121.528,62.518,38.032) mm**. Axes: +x right, +y inferred nose/front, +z inferred up. Origin and native-to-canonical transform are in [record.json](geometry/ai-scan-elo-scyrox-v12m/record.json). Orientation is inferred from geometry, not manufacturer-verified.
- Historical note: Archived exterior scan. Catalog aliases preserve historical mappings; equivalence to each named variant is not independently verified. 

## What the scan supports

Outer envelope, silhouettes, exterior heights, geometric centre sections and actual delivered triangle coordinates. Internal parts, PCB, screws, button hinges/fixings, tensioners, shell ribs, wall thickness and production assembly completeness are unavailable. A filled scan is not a manufactured solid shell. Closedness and enclosed volume are unassessed.

## Text-only files — plain GET

- [Measured source mesh/node inventory and provenance](geometry/ai-scan-elo-scyrox-v12m/record.json).
- [Numeric above/left silhouettes and centre sections](geometry/ai-scan-elo-scyrox-v12m/views.json.gz). Follow listed continuation pages if present. Closed polylines have at most 300 points, rounded to 0.05 mm; projection sampling is 0.25 mm.
- [96 × 64 outer-top height grid](geometry/ai-scan-elo-scyrox-v12m/depth-exterior-top.json.gz).
- [96 × 64 outer-bottom envelope height grid](geometry/ai-scan-elo-scyrox-v12m/depth-exterior-bottom.json.gz). This is the outer scan's lower surface, not the underside of a top shell.
- [View this model and download the STL](../../mouse.html?id=scyrox-v12m).

Height grids contain integer tenths of a millimetre; -1 means no surface intersection. All files under /agent/scans/ are uncompressed text/JSON under 80,000 bytes. Every height grid is under 40,000 bytes. Binary GLBs are outside /agent/.

## Source meshes

| Mesh ordinal | Source node / mesh / primitive | Name | Min (x,y,z) mm | Max (x,y,z) mm | Surface centroid mm | Triangles |
|---:|---|---|---|---|---|---:|
| 0 | 0 / 0 / 0 | node-0 | (-31.26,-60.76,0.00) | (31.26,60.76,38.03) | (0.20,-1.78,13.63) | 614216 |

[AI scan index](index.md) · [Methods](METHODS.md) · [Main agent index](../index.md). Model rights remain with original authors and sources.
