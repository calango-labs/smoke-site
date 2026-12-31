---
title: "IWorldTerrainSource"
description: "Supplies CPU-side terrain data and its world map projection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/IWorldTerrainSource.cs)

Supplies CPU-side terrain data and its world map projection.

```csharp
public interface IWorldTerrainSource
```

## Methods

### PrepareAssets(in WorldHeightmapDescriptor, ushort\[\], string?)

```csharp
void PrepareAssets(in WorldHeightmapDescriptor heightmap, ushort[] heightSamples, string? terrainDumpDirectory)
```

Warms assets before renderer access is available.

Signatures without a description:

```csharp
ushort[] CreateHeightmap(out WorldHeightmapDescriptor heightmap)
RgbaTextureImage CreateMapImage(in WorldHeightmapDescriptor heightmap, ushort[] heightSamples)
```

## Related types

[`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/)
