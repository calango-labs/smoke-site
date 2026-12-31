---
title: "NavigationTile"
description: "One region's streamed layered heightfield with exact shortest paths between surfaces."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavigationTile.cs)

One region's streamed layered heightfield with exact shortest paths between surfaces.

```csharp
public sealed class NavigationTile : IDisposable
```

Each of the 16 × 16 columns holds up to [`NavigationTile.MaxLevels`](/reference/smoke-navigation/navigationtile/) walkable surfaces, each with an integer height in [`NavigationTile.HeightUnit`](/reference/smoke-navigation/navigationtile/) cells. Surfaces of one column are at least [`NavigationTile.Clearance`](/reference/smoke-navigation/navigationtile/) units apart. A move goes to one of the four neighboring columns, onto the surface whose height differs by at most [`NavigationTile.MaxStep`](/reference/smoke-navigation/navigationtile/) units, and costs `1 + |Δh|`. On a uniform grid the step limit is also the slope limit. Larger differences are cliffs, so no move drops from a bridge or a plateau, and level changes use ramps and stairs.

A tile is a lease owned by one load request. The baked [`TiledNavigation`](/reference/smoke-navigation/tilednavigation/) graph keeps only portals, landmarks, their costs and a copy of each base layout, so routes and canonical progress never depend on residency. A tile never stores dynamic obstacles: callers pass the navigation's overlay when they search it.

## Fields

### Size

```csharp
public const int Size = 16
```

The number of columns along each side of a tile.

### MaxLevels

```csharp
public const int MaxLevels = 2
```

The number of walkable surfaces a column can hold.

### HeightUnit

```csharp
public const float HeightUnit = 0.25
```

The height of one height unit, in cells.

### MaxStep

```csharp
public const int MaxStep = 2
```

The largest height difference, in units, that one move can climb or descend.

### Clearance

```csharp
public const int Clearance = 8
```

The smallest height difference, in units, between two surfaces of a column.

## Properties

### RegionId

```csharp
public int RegionId { get; }
```

The region whose layout this tile holds.

### LayoutKind

```csharp
public int LayoutKind { get; }
```

The [`INavigationLayoutSource.LayoutKind`](/reference/smoke-navigation/inavigationlayoutsource/) of the layout family the tile was generated from.

### Checksum

```csharp
public ulong Checksum { get; }
```

Identifies the base layout and heights that the baked graph was computed from, without obstacles.

### IsDisposed

```csharp
public bool IsDisposed { get; }
```

Whether the lease was released.

## Methods

### FromMasks(int, int, ReadOnlySpan&lt;ulong>, ReadOnlySpan&lt;byte>)

```csharp
public static NavigationTile FromMasks(int regionId, int layoutKind, ReadOnlySpan<ulong> walkable, ReadOnlySpan<byte> heights)
```

Creates a tile from a surface mask and one height per surface, indexed by [`HeightfieldLayout.Index`](/reference/smoke-navigation/heightfieldlayout/).

The mask and heights are copied. See [`INavigationLayoutSource.GenerateLayout`](/reference/smoke-navigation/inavigationlayoutsource/) for the column rules.

### FromLayout(int, int, ReadOnlySpan&lt;bool>, ReadOnlySpan&lt;byte>)

```csharp
public static NavigationTile FromLayout(int regionId, int layoutKind, ReadOnlySpan<bool> walkable, ReadOnlySpan<byte> heights)
```

Creates a tile from explicit surfaces and heights, indexed by `level * 256 + y * 16 + x`.

### IsWalkable(NavigationCell)

```csharp
public bool IsWalkable(NavigationCell cell)
```

Whether a surface of the tile is walkable in its base layout.

### GetSurfaceHeight(NavigationCell)

```csharp
public int GetSurfaceHeight(NavigationCell cell)
```

The height of a walkable surface, in [`NavigationTile.HeightUnit`](/reference/smoke-navigation/navigationtile/) cells.

### GetLocalPosition(NavigationCell)

```csharp
public Vector3 GetLocalPosition(NavigationCell cell)
```

The point of a walkable surface in the region-local frame, in cell units: X grows east, Y is up and Z grows north. The column `(x, y)` maps to `(x, height × 0.25, y)`, the same horizontal coordinates as the two-dimensional world cell units.

### GetWorldPosition(NavigationGrid, NavigationCell)

```csharp
public Vector3 GetWorldPosition(NavigationGrid grid, NavigationCell cell)
```

The point of a walkable surface in world cell units: region `(rx, ry)` adds `(16 rx, 0, 16 ry)` to [`NavigationTile.GetLocalPosition`](/reference/smoke-navigation/navigationtile/).

### ToWorld(NavigationGrid, int, Vector3)

```csharp
public static Vector3 ToWorld(NavigationGrid grid, int regionId, Vector3 local)
```

Moves a region-local position, in cell units, into the world frame of a grid.

### GetLayoutChecksum(ReadOnlySpan&lt;ulong>)

```csharp
public ulong GetLayoutChecksum(ReadOnlySpan<ulong> blocked)
```

Returns the layout checksum after applying an obstacle overlay, matching [`TiledNavigation.GetLayoutChecksum`](/reference/smoke-navigation/tilednavigation/).

### FindPath(NavigationCell, NavigationCell, ReadOnlySpan&lt;ulong>, HeightfieldScratch, List&lt;NavigationCell>?, List&lt;int>?)

```csharp
public int FindPath(NavigationCell start, NavigationCell goal, ReadOnlySpan<ulong> blocked, HeightfieldScratch scratch, List<NavigationCell>? path, List<int>? costs = null)
```

Returns the cost of a cheapest path that avoids blocked surfaces, or -1 when the goal is unreachable. The optional path receives every cell from start to goal inclusive, and the optional costs the cost to reach each of them.

### FindLegPath(NavigationCell, NavigationCell, ReadOnlySpan&lt;ulong>, HeightfieldScratch, List&lt;NavigationCell>?, List&lt;int>?)

```csharp
public int FindLegPath(NavigationCell start, NavigationCell goal, ReadOnlySpan<ulong> blocked, HeightfieldScratch scratch, List<NavigationCell>? path, List<int>? costs = null)
```

Like [`NavigationTile.FindPath`](/reference/smoke-navigation/navigationtile/), but the start cell stays open under the overlay.

### Dispose()

```csharp
public void Dispose()
```

Releases the layout. Later queries throw `ObjectDisposedException`.

## Related types

[`HeightfieldScratch`](/reference/smoke-navigation/heightfieldscratch/), [`NavigationCell`](/reference/smoke-navigation/navigationcell/), [`NavigationGrid`](/reference/smoke-navigation/navigationgrid/)
