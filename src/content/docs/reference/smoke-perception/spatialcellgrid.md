---
title: "SpatialCellGrid"
description: "Fixed-capacity, zero-allocation 2D XZ spatial hash grid for accelerating sensory radius queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/SpatialCellGrid.cs)

Fixed-capacity, zero-allocation 2D XZ spatial hash grid for accelerating sensory radius queries.

```csharp
public sealed class SpatialCellGrid
```

## Constructors

```csharp
public SpatialCellGrid(int maxEntries, float cellSizeMeters = 16, int bucketCount = 256)
```

## Properties

```csharp
public int Capacity { get; }
public int Count { get; }
```

## Methods

### Clear()

```csharp
public void Clear()
```

Clears all entries in O(buckets) without allocating.

### TryAdd(int, Vector3)

```csharp
public bool TryAdd(int id, Vector3 position)
```

Inserts an item identifier and world position into the grid; returns false if full.

### QueryRadius(Vector3, float, Span&lt;int>)

```csharp
public int QueryRadius(Vector3 center, float radiusMeters, Span<int> results)
```

Writes IDs of all entries within `radiusMeters` in XZ to `results`, returning the count written. Allocates zero heap bytes.
