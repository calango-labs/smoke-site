---
title: "TiledNavigation"
description: "Partitioned navigation for a two-dimensional grid of regions whose tiles are layered heightfields."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/TiledNavigation.cs)

Partitioned navigation for a two-dimensional grid of regions whose tiles are layered heightfields. Baking keeps a small portal graph resident and releases every tile. Detailed paths are recomputed from streamed tiles when they are resident.

```csharp
public sealed class TiledNavigation
```

Regions connect on all four sides where both facing edge surfaces are walkable and their heights differ by at most [`NavigationTile.MaxStep`](/reference/smoke-navigation/navigationtile/). Within a region, every pair of nodes connects by its exact cheapest path cost, where a move costs `1 + |Δh|`, so a route through the graph has the same cost whether its regions are traversed in detail or abstractly. Crossing a boundary costs the same as a move inside a tile.

Dynamic obstacles are a canonical overlay of blocked surfaces. The graph keeps a copy of each base layout: a 512-bit surface mask and 512 one-byte heights (576 bytes per region), so changing an obstacle re-bakes only that region's intra-region costs and its portals' crossing edges without loading the tile. The node set and edge structure never change: an unreachable pair or a blocked portal has a cost of -1 and routes skip it.

The navigation and its agents belong to one logical caller.

## Fields

### Unreachable

```csharp
public const int Unreachable = -1
```

The cost of an edge or a path that does not exist or is blocked.

## Properties

### Grid

```csharp
public NavigationGrid Grid { get; }
```

The grid of regions the graph was baked for.

### LayoutKind

```csharp
public int LayoutKind { get; }
```

The [`INavigationLayoutSource.LayoutKind`](/reference/smoke-navigation/inavigationlayoutsource/) that streamed tiles must match.

### RegionCount

```csharp
public int RegionCount { get; }
```

The number of regions in the grid.

### NodeCount

```csharp
public int NodeCount { get; }
```

The number of baked nodes: each region's landmark and its boundary portals.

### EdgeCount

```csharp
public int EdgeCount { get; }
```

The number of directed edges between nodes.

### Revision

```csharp
public long Revision { get; }
```

Changes whenever an obstacle change alters the overlay. Agents compare it to replan lazily.

### ObstacleCount

```csharp
public int ObstacleCount { get; }
```

The number of blocked surfaces in the overlay.

## Methods

### Bake(NavigationGrid, INavigationLayoutSource)

```csharp
public static TiledNavigation Bake(NavigationGrid grid, INavigationLayoutSource source)
```

Generates every tile layout once and keeps its portals, landmark, costs, checksum and base layout.

### GetNode(int)

```csharp
public NavigationNode GetNode(int node)
```

The region and surface of a baked node.

### GetLandmark(int)

```csharp
public int GetLandmark(int regionId)
```

The node of a region's landmark.

### GetChecksum(int)

```csharp
public ulong GetChecksum(int regionId)
```

The checksum of the base tile layout and heights that streamed tiles must match.

### GetLayoutChecksum(int)

```csharp
public ulong GetLayoutChecksum(int regionId)
```

The checksum of the region's base layout with the obstacle overlay applied.

### GetRegionRevision(int)

```csharp
public int GetRegionRevision(int regionId)
```

Counts obstacle changes in a region. Detailed paths cached for an older revision are recomputed.

### GetRegionNodes(int)

```csharp
public (int Start, int End) GetRegionNodes(int regionId)
```

The nodes of one region, as a range of node indices.

### Blocked(int)

```csharp
public ReadOnlySpan<ulong> Blocked(int regionId)
```

The obstacle overlay of a region as a surface mask indexed by [`HeightfieldLayout.Index`](/reference/smoke-navigation/heightfieldlayout/).

### GetEdgeTargets(int)

```csharp
public ReadOnlySpan<int> GetEdgeTargets(int node)
```

The target nodes of a node's edges: the other nodes of its region in node order, then its partner across the boundary.

### GetEdgeCost(int, int)

```csharp
public int GetEdgeCost(int from, int to)
```

Returns the cost of the direct edge between two nodes, or -1 when they are not adjacent or the edge is blocked.

### IsWalkable(int, NavigationCell)

```csharp
public bool IsWalkable(int regionId, NavigationCell cell)
```

Whether a surface is walkable in the base layout and not blocked, without loading the tile.

### IsBlocked(int, NavigationCell)

```csharp
public bool IsBlocked(int regionId, NavigationCell cell)
```

Whether the obstacle overlay blocks a surface of a region.

### GetSurfaceHeight(int, NavigationCell)

```csharp
public int GetSurfaceHeight(int regionId, NavigationCell cell)
```

The baked height of a walkable base surface, in [`NavigationTile.HeightUnit`](/reference/smoke-navigation/navigationtile/) cells, without loading the tile. Obstacles do not change heights.

### SetBlocked(int, NavigationCell, bool)

```csharp
public bool SetBlocked(int regionId, NavigationCell cell, bool blocked)
```

Adds or removes a blocked surface and re-bakes the region. Returns whether the overlay changed. Agents replan lazily at their next [`NavigationAgent.Refresh`](/reference/smoke-navigation/navigationagent/).

### CaptureObstacles()

```csharp
public NavigationObstacle[] CaptureObstacles()
```

Copies the overlay in region, level, row and column order. Obstacles belong in the navigation snapshot.

### RestoreObstacles(ReadOnlySpan&lt;NavigationObstacle>)

```csharp
public void RestoreObstacles(ReadOnlySpan<NavigationObstacle> obstacles)
```

Replaces the overlay and re-bakes only the regions whose overlay changed. Restore obstacles before agents.

### FindRoute(int, int)

```csharp
public int[]? FindRoute(int from, int to)
```

Finds a shortest node route, or `null` when the goal is unreachable.

### ValidateTile(NavigationTile, int)

```csharp
public void ValidateTile(NavigationTile tile, int regionId)
```

Checks that a streamed tile belongs to the region and matches the baked base layout.

### BaseLayout(int)

```csharp
public ReadOnlySpan<ulong> BaseLayout(int regionId)
```

The baked walkable surface mask of a region, without obstacles, indexed by [`HeightfieldLayout.Index`](/reference/smoke-navigation/heightfieldlayout/).

### BaseHeights(int)

```csharp
public ReadOnlySpan<byte> BaseHeights(int regionId)
```

The baked height of every surface of a region, in [`HeightfieldLayout.HeightUnit`](/reference/smoke-navigation/heightfieldlayout/) cells, indexed like [`TiledNavigation.BaseLayout`](/reference/smoke-navigation/tilednavigation/).

## Related types

[`INavigationLayoutSource`](/reference/smoke-navigation/inavigationlayoutsource/), [`NavigationCell`](/reference/smoke-navigation/navigationcell/), [`NavigationGrid`](/reference/smoke-navigation/navigationgrid/), [`NavigationNode`](/reference/smoke-navigation/navigationnode/), [`NavigationObstacle`](/reference/smoke-navigation/navigationobstacle/), [`NavigationTile`](/reference/smoke-navigation/navigationtile/)
