---
title: "GridChunkResidencyWindow"
description: "Reusable, zero-allocation residency window tracker for budgeted chunk streaming (scene geometry, scatter, nav tiles)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/GridChunkResidency.cs)

Reusable, zero-allocation residency window tracker for budgeted chunk streaming (scene geometry, scatter, nav tiles). Distinguishes continuous adjacent-chunk travel (budgeted per frame) from initial loads, teleports, and radius changes.

```csharp
public struct GridChunkResidencyWindow
```

## Methods

### SortNearestFirst(Span&lt;GridChunkCoord>, GridChunkCoord)

```csharp
public static void SortNearestFirst(Span<GridChunkCoord> coords, GridChunkCoord center)
```

Zero-allocation insertion sort ordering coordinates nearest to `center` first.

Signatures without a description:

```csharp
public bool TryBeginUpdate(GridChunkCoord center, int radius, int maxChunkLoads, out bool continuousTravel, out int loadBudget)
public void MarkSettled(GridChunkCoord center, int radius)
public void Reset()
```

## Related types

[`GridChunkCoord`](/reference/smoke-world/gridchunkcoord/)
