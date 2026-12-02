# Model-specific 3D assets

Glueful can load a model-specific air-filter assembly from a GLB file.

## Required path

For a selected motorcycle, the viewer requests:

`models/<vehicle-slug>/air-filter.glb`

The slug is the selected motorcycle name lowercased, with non-alphanumeric runs replaced by hyphens. Example:

`Bajaj Pulsar NS200` → `models/bajaj-pulsar-ns200/air-filter.glb`

## GLB authoring contract

- Export as glTF Binary (.glb), with the assembly aligned to a sensible local origin.
- Use mesh names (or glTF extras `gluefulPartId`) for supported selectable components: `housing`, `filter`, `gasket`, `lid`, `screw-1` through `screw-4`.
- For exploded animation, add glTF extras `gluefulExplodedPosition` as a three-number local-position array to each movable mesh. The assembled position is captured automatically on load.
- Keep geometry, materials and dimensions faithful to the exact motorcycle model/year/variant. Record the source and variant in the asset's accompanying metadata before treating it as OEM-accurate.
- Do not derive or guess torque values, fastener specifications, or fitment from the 3D mesh.

If no GLB exists, Glueful deliberately falls back to its clearly labelled concept assembly. A fallback is not an OEM model.
