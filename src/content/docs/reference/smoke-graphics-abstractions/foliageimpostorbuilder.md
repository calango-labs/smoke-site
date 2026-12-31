---
title: "FoliageImpostorBuilder"
description: "Builds ultra-low-poly cross-quad billboard impostor meshes and distance-banded GPU instance ranges for open-world 5 km vegetation rendering with MaterialShaderPreset.FoliageWind."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/FoliageImpostorBuilder.cs)

Builds ultra-low-poly cross-quad billboard impostor meshes and distance-banded GPU instance ranges for open-world 5 km vegetation rendering with [`MaterialShaderPreset.FoliageWind`](/reference/smoke-graphics-abstractions/materialshaderpreset/).

```csharp
public static class FoliageImpostorBuilder
```

## Methods

### CreateCrossQuadImpostor(string, float, float, Vector3, MaterialShaderPreset)

```csharp
public static MeshData CreateCrossQuadImpostor(string name, float widthMeters, float heightMeters, Vector3 canopyTint, MaterialShaderPreset preset = MaterialShaderPreset.FoliageWind)
```

Creates a 2-plane crossed quad (4 triangles, 8 vertices) grounded at `Y = 0` for distant tree/shrub impostors.

### CreateCrownSilhouetteImpostor(string, float, float, Vector3, Vector3, int, int, int)

```csharp
public static MeshData CreateCrownSilhouetteImpostor(string name, float widthMeters, float heightMeters, Vector3 crownColor, Vector3 baseColor, int planeCount = 3, int outlineVertices = 14, int seed = 17)
```

Creates a textureless crown-silhouette impostor: `planeCount` vertical planes crossed around the Y axis, each a triangle fan whose outline is a lobed dome narrowing to a stem at the ground. Without a cutout texture a plain quad reads as a solid board at distance; the outline carries the shape in geometry instead (`planeCount × outlineVertices` triangles). Vertex normals lean toward the sky so every plane lights like a canopy from both sides, and the base is darker than the crown.

### BuildDistanceBandedInstances(ReadOnlySpan&lt;ViewportMeshInstance>, float, float, Span&lt;ViewportMeshInstance>, Span&lt;ViewportMeshInstance>)

```csharp
public static int BuildDistanceBandedInstances(ReadOnlySpan<ViewportMeshInstance> source, float lodSwitchMeters, float impostorMaxMeters, Span<ViewportMeshInstance> nearDetailedOut, Span<ViewportMeshInstance> farImpostorOut)
```

Writes near detailed and far impostor [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/) spans with non-overlapping [`MeshDistanceRange`](/reference/smoke-graphics-abstractions/meshdistancerange/) cutoffs without allocating.

## Related types

[`MaterialShaderPreset`](/reference/smoke-graphics-abstractions/materialshaderpreset/), [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/)
