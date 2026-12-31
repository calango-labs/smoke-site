---
title: "ClusteredLightGrid"
description: "Tile and depth-slice layout plus zero-allocation CPU culling for clustered local lights (up to 256 lights)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ClusteredLighting.cs)

Tile and depth-slice layout plus zero-allocation CPU culling for clustered local lights (up to 256 lights).

```csharp
public sealed class ClusteredLightGrid
```

## Constructors

```csharp
public ClusteredLightGrid()
```

## Fields

```csharp
public const int MaxLights = 256
public const int TilesX = 16
public const int TilesY = 9
public const int SlicesZ = 24
public const int ClusterCount = 3456
public const int MaxClusterLightIndices = 65536
```

## Properties

```csharp
public int ActiveLightCount { get; }
public int TotalIndexEntries { get; }
public float LogSliceFactor { get; }
public ReadOnlySpan<uint> CellOffsets { get; }
public ReadOnlySpan<uint> CellCounts { get; }
public ReadOnlySpan<uint> LightIndices { get; }
```

## Methods

### Assign(ReadOnlySpan&lt;LocalLight>, Vector3, float, in Matrix4x4, float, float, float, float)

```csharp
public void Assign(ReadOnlySpan<LocalLight> lights, Vector3 modelCenter, float modelScale, in Matrix4x4 view, float nearPlane, float farPlane, float focalLength, float aspect)
```

Assigns up to [`ClusteredLightGrid.MaxLights`](/reference/smoke-graphics-abstractions/clusteredlightgrid/) local lights into the 16×9×24 logarithmic view-space cluster grid with zero managed heap allocations.

## Related types

[`LocalLight`](/reference/smoke-graphics-abstractions/locallight/)
