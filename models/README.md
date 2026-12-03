# Glueful vehicle model library

## Scope and terminology

The first catalogue phase covers India-market passenger cars, including current and discontinued models. Global-market expansion follows.

The first 3D phase is **whole-vehicle exterior visualization**, not OEM engineering CAD. A model's presence in the catalogue does not mean a matching 3D asset is available.

## Catalogue

- `data/india-cars.json` contains the India-market vehicle registry.
- Each record identifies manufacturer, model, generation / facelift, approximate India-market year range, current/discontinued status, and separate image / 3D asset metadata.
- Generation-specific records must not be merged merely because the marketing name is unchanged.
- Variant and year coverage must be confirmed before repair guidance is attached.

## Asset policy

- Only use an image or GLB that matches the listed generation and is licensed or explicitly authorized for the intended public hosting.
- Keep source URL, creator, exact license and license URL, and any modifications with each asset.
- Do not scrape or hotlink manufacturer images without permission or a compatible license.
- Do not substitute a different generation or generic model when an exact asset is unavailable.
- Until a verified asset is added, show a clear pending state rather than presenting a placeholder as the actual car.
- A GLB can be a visual exterior model; it is not OEM CAD, service geometry, or evidence of mechanical accuracy.

## Asset paths

Use `models/cars/<vehicle-id>/vehicle.glb` for whole-vehicle models. The registry's `model3d.url` is the authoritative loader path; do not infer a path from the display name.
