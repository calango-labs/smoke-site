---
title: "SpatialHashGrid"
description: "Fixed-capacity, zero-allocation 3D spatial hash grid for exact sphere and axis-aligned box proximity queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/SpatialHashGrid.cs)

Fixed-capacity, zero-allocation 3D spatial hash grid for exact sphere and axis-aligned box proximity queries.

```csharp
public sealed class SpatialHashGrid
```

Items inserted via [`SpatialHashGrid.TryInsert`](/reference/smoke-mathematics/spatialhashgrid/) are tested as closed spheres, and items inserted via [`SpatialHashGrid.TryInsertBounds`](/reference/smoke-mathematics/spatialhashgrid/) are tested as closed axis-aligned bounding boxes. Grid indexing supports items whose cell coordinates fit within `MinValue` to `MaxValue`; items outside that range or requiring more cell slots than remain fail insertion without mutating the grid.

## Constructors

### SpatialHashGrid(float, int, int)

```csharp
public SpatialHashGrid(float cellSize, int bucketCount = 4096, int maxEntries = 8192)
```

Creates a spatial hash grid with pre-allocated bucket and entry storage.

## Properties

### CellSize

```csharp
public float CellSize { get; }
```

Edge length of a single cubic grid cell in world units.

### EntryCount

```csharp
public int EntryCount { get; }
```

Number of cell-entry slots currently occupied (multi-cell items count once per overlapped cell).

### MaxEntries

```csharp
public int MaxEntries { get; }
```

Maximum number of cell-entry slots available in the pre-allocated buffer.

## Methods

### Clear()

```csharp
public void Clear()
```

Clears all entries in O(bucketCount) without allocating.

### TryInsert(int, Vector3, float)

```csharp
public bool TryInsert(int id, Vector3 position, float radius = 0)
```

Inserts an item represented by a closed sphere into all overlapped cells.

### TryInsertBounds(int, BoundingBox3)

```csharp
public bool TryInsertBounds(int id, BoundingBox3 bounds)
```

Inserts an item represented by a closed axis-aligned bounding box into all overlapped cells.

### QuerySphere(Vector3, float, Span&lt;int>)

```csharp
public int QuerySphere(Vector3 center, float radius, Span<int> results)
```

Finds unique item IDs whose stored shape overlaps the query sphere, returning the count written.

### QueryBox(BoundingBox3, Span&lt;int>)

```csharp
public int QueryBox(BoundingBox3 bounds, Span<int> results)
```

Finds unique item IDs whose stored shape overlaps `bounds`, returning the count written.

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
