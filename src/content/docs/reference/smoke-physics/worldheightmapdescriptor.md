---
title: "WorldHeightmapDescriptor"
description: "Shared 16-bit heightmap terrain descriptor (Gaea-compatible) covering the 4 km × 4 km open world (16 × 16 chunks of 250 m × 250 m) for both Vulkan rendering and BepuPhysics v2 chunk terrain meshes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/WorldHeightmapDescriptor.cs)

Shared 16-bit heightmap terrain descriptor (Gaea-compatible) covering the 4 km × 4 km open world (16 × 16 chunks of 250 m × 250 m) for both Vulkan rendering and BepuPhysics v2 chunk terrain meshes.

```csharp
public readonly struct WorldHeightmapDescriptor
```

## Constructors

```csharp
public WorldHeightmapDescriptor(int sampleWidth, int sampleHeight, float worldWidthMeters, float worldDepthMeters, float minHeightMeters, float maxHeightMeters, int chunkGridX = 16, int chunkGridZ = 16, float chunkSizeMeters = 250)
```

## Fields

```csharp
public const int DefaultPlayableGridSize = 16
public const float DefaultChunkSizeMeters = 250
public const float DefaultHeightmapExtentMeters = 4096
public const int DefaultSampleResolution = 4097
```

## Properties

```csharp
public int SampleWidth { get; }
public int SampleHeight { get; }
public float WorldWidthMeters { get; }
public float WorldDepthMeters { get; }
public float MinHeightMeters { get; }
public float MaxHeightMeters { get; }
public int ChunkGridX { get; }
public int ChunkGridZ { get; }
public float ChunkSizeMeters { get; }
public int TotalSampleCount { get; }
public float HeightRangeMeters { get; }
public float HorizontalScaleX { get; }
public float HorizontalScaleZ { get; }
public float PlayableWidthMeters { get; }
public float PlayableDepthMeters { get; }
```

## Methods

### CreateFourKilometerGaea(int, float, float)

```csharp
public static WorldHeightmapDescriptor CreateFourKilometerGaea(int sampleResolution = 4097, float minHeightMeters = 0, float maxHeightMeters = 400)
```

Creates a 4096 m × 4096 m Gaea-style 16-bit heightmap descriptor mapped over the 16 × 16 chunk world.

### CreateExactChunkAligned(int, float, int, float, float)

```csharp
public static WorldHeightmapDescriptor CreateExactChunkAligned(int sampleResolution = 4097, float chunkSizeMeters = 250, int gridSize = 16, float minHeightMeters = 0, float maxHeightMeters = 400)
```

Creates a heightmap descriptor aligned exactly to the playable 4000 m × 4000 m chunk boundaries.

Signatures without a description:

```csharp
public int GetSampleIndex(int sampleX, int sampleZ)
public float DecodeHeightMeters(ushort raw16Bit)
public Vector3 GetSampleWorldPosition(int sampleX, int sampleZ, ushort raw16Bit)
public float SampleHeightMeters(ReadOnlySpan<ushort> heightSamples, float worldX, float worldZ)
public Vector3 SampleNormal(ReadOnlySpan<ushort> heightSamples, float worldX, float worldZ)
public HeightmapChunkSlice GetChunkSampleSlice(int chunkX, int chunkZ)
public int GetChunkTriangleCount(int chunkX, int chunkZ, int sampleStep = 1)
```

## Related types

[`HeightmapChunkSlice`](/reference/smoke-physics/heightmapchunkslice/)
