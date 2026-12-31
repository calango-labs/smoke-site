---
title: "WaterDepthGrid"
description: "Water coverage grid baked from the same cell layout and triangle split as a rendered water surface, supporting depth/submersion queries and IRainImpactSurface ray intersection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WaterDepthGrid.cs)

Water coverage grid baked from the same cell layout and triangle split as a rendered water surface, supporting depth/submersion queries and [`IRainImpactSurface`](/reference/smoke-world/irainimpactsurface/) ray intersection.

```csharp
public sealed class WaterDepthGrid : IRainImpactSurface
```

## Properties

```csharp
public static WaterDepthGrid Empty { get; }
public float Level { get; }
```

## Methods

### WriteShoreHeights(Span&lt;byte>, int, SplatControlRect, in WorldHeightmapDescriptor, ReadOnlySpan&lt;ushort>)

```csharp
public void WriteShoreHeights(Span<byte> controlRgba, int size, SplatControlRect rect, in WorldHeightmapDescriptor heightmap, ReadOnlySpan<ushort> samples)
```

Writes into the alpha of a terrain control map how far the ground stands above the water, 0 at or under the surface and 255 from [`MeshMaterial.SplatShoreHeightMeters`](/reference/smoke-graphics-abstractions/meshmaterial/) up, inside the area this grid covers. The terrain shader soaks the ground with it. Texels outside the grid keep their value.

Signatures without a description:

```csharp
public static WaterDepthGrid FromBytes(ReadOnlyMemory<byte> data, float level)
public float Depth(float x, float z, float elevation)
public float DepthAt(float x, float z, in WorldHeightmapDescriptor heightmap, ushort[] samples)
public float Submersion(Vector3 point, in WorldHeightmapDescriptor heightmap, ushort[] samples)
```

## Related types

[`SplatControlRect`](/reference/smoke-graphics-abstractions/splatcontrolrect/), [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/), [`IRainImpactSurface`](/reference/smoke-world/irainimpactsurface/)
