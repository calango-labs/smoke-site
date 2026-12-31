---
title: "GridChunkResidency"
description: "Reusable, zero-allocation 2D chunk residency tracker for open-world streaming across Active, Background, and Unloaded tiers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/GridChunkResidency.cs)

Reusable, zero-allocation 2D chunk residency tracker for open-world streaming across Active, Background, and Unloaded tiers.

```csharp
public sealed class GridChunkResidency
```

## Constructors

```csharp
public GridChunkResidency(int gridWidth, int gridHeight, float chunkSizeMeters, int activeRadiusChunks = 1, int backgroundRadiusChunks = 2)
```

## Properties

```csharp
public int GridWidth { get; }
public int GridHeight { get; }
public float ChunkSizeMeters { get; }
public int ActiveRadiusChunks { get; }
public int BackgroundRadiusChunks { get; }
public int TotalChunks { get; }
```

## Methods

### Update(Vector3, Span&lt;GridChunkTransition>)

```csharp
public int Update(Vector3 focusWorldPosition, Span<GridChunkTransition> transitionsOut)
```

Updates chunk residency around `focusWorldPosition` and writes any tier transitions into `transitionsOut` with zero heap allocations. Returns the number of transitions written.

Signatures without a description:

```csharp
public bool IsInBounds(GridChunkCoord coord)
public GridResidencyTier GetTier(GridChunkCoord coord)
```

## Related types

[`GridChunkCoord`](/reference/smoke-world/gridchunkcoord/), [`GridChunkTransition`](/reference/smoke-world/gridchunktransition/), [`GridResidencyTier`](/reference/smoke-world/gridresidencytier/)
