---
title: "HeightfieldSearch"
description: "Deterministic A* and Dial's shortest-path search over a layered heightfield tile."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/HeightfieldSearch.cs)

Deterministic A\* and Dial's shortest-path search over a layered heightfield tile.

```csharp
public static class HeightfieldSearch
```

## Methods

### FindPath(ReadOnlySpan&lt;ulong>, ReadOnlySpan&lt;byte>, NavigationCell, NavigationCell, HeightfieldScratch, List&lt;NavigationCell>?, List&lt;int>?)

```csharp
public static int FindPath(ReadOnlySpan<ulong> walkable, ReadOnlySpan<byte> heights, NavigationCell start, NavigationCell goal, HeightfieldScratch scratch, List<NavigationCell>? path, List<int>? pathCosts = null)
```

A\* with deterministic tie-breaking. Equal inputs produce equal paths.

### Distances(ReadOnlySpan&lt;ulong>, ReadOnlySpan&lt;byte>, NavigationCell, Span&lt;int>, HeightfieldScratch)

```csharp
public static void Distances(ReadOnlySpan<ulong> walkable, ReadOnlySpan<byte> heights, NavigationCell start, Span<int> distances, HeightfieldScratch scratch)
```

Dial's bucketed Dijkstra computing cheapest costs from `start` to every surface.

Signatures without a description:

```csharp
public static int StepCost(int fromHeight, int toHeight)
public static bool IsWalkable(ReadOnlySpan<ulong> walkable, NavigationCell cell)
public static int Neighbor(ReadOnlySpan<ulong> walkable, ReadOnlySpan<byte> heights, int x, int y, int height, out int cost)
```

## Related types

[`HeightfieldScratch`](/reference/smoke-navigation/heightfieldscratch/), [`NavigationCell`](/reference/smoke-navigation/navigationcell/)
