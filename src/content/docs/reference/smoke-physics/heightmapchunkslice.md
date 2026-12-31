---
title: "HeightmapChunkSlice"
description: "Sample window within a 16-bit heightmap covering one 250 m × 250 m chunk."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/WorldHeightmapDescriptor.cs)

Sample window within a 16-bit heightmap covering one 250 m × 250 m chunk.

```csharp
public readonly struct HeightmapChunkSlice : IEquatable<HeightmapChunkSlice>
```

## Constructors

### HeightmapChunkSlice(int, int, int, int, Vector3)

```csharp
public HeightmapChunkSlice(int StartX, int StartZ, int SampleCountX, int SampleCountZ, Vector3 OriginWorld)
```

Sample window within a 16-bit heightmap covering one 250 m × 250 m chunk.

## Properties

```csharp
public int StartX { get; init; }
public int StartZ { get; init; }
public int SampleCountX { get; init; }
public int SampleCountZ { get; init; }
public Vector3 OriginWorld { get; init; }
```

## Operators

```csharp
public static bool operator !=(HeightmapChunkSlice left, HeightmapChunkSlice right)
public static bool operator ==(HeightmapChunkSlice left, HeightmapChunkSlice right)
```
