---
title: "NavMeshQuery"
description: "Reusable, allocation-conscious 3D NavMesh query workspace wrapping Detour.DtNavMeshQuery with pre-allocated scratch buffers for corridors, straight paths, filters, and deterministic RNG."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshQuery.cs)

Reusable, allocation-conscious 3D NavMesh query workspace wrapping `Detour.DtNavMeshQuery` with pre-allocated scratch buffers for corridors, straight paths, filters, and deterministic RNG. Intended for single-thread / per-simulation-owner usage.

```csharp
public sealed class NavMeshQuery
```

## Fields

```csharp
public const float DefaultDetourMarginMeters = 48
public const int DefaultMaxSearchNodes = 2048
```

## Properties

### DetourMarginMeters

```csharp
public float DetourMarginMeters { get; set; }
```

Extra horizontal margin around the start/end bounding box that tiled path searches may explore. Set to `PositiveInfinity` to disable spatial tile clipping.

### MaxSearchNodes

```csharp
public int MaxSearchNodes { get; set; }
```

Maximum A\* iterations expanded per path search (matching Unreal Engine's default 2048 budget). Set to `0` to run unbounded synchronous `FindPath`.

### LastVisitedNodes

```csharp
public int LastVisitedNodes { get; }
```

Nodes the last path search opened in the Detour node pool.

## Methods

### TryFindNearestPoint(Vector3, Vector3, out Vector3, in NavMeshFilterConfig?)

```csharp
public bool TryFindNearestPoint(Vector3 position, Vector3 halfExtents, out Vector3 nearestPoint, in NavMeshFilterConfig? filter = null)
```

Finds the nearest walkable surface point within `halfExtents` of `position`.

### FindPath(Vector3, Vector3, Span&lt;Vector3>, Vector3, in NavMeshFilterConfig?)

```csharp
public int FindPath(Vector3 start, Vector3 end, Span<Vector3> outWaypoints, Vector3 halfExtents, in NavMeshFilterConfig? filter = null)
```

Computes a straight-pulled 3D waypoint path from `start` to `end` into `outWaypoints`, returning the number of points written. Partial paths clamp their final point onto the closest reachable polygon.

### FindPath(Vector3, Vector3, Span&lt;Vector3>, Vector3, out bool, in NavMeshFilterConfig?)

```csharp
public int FindPath(Vector3 start, Vector3 end, Span<Vector3> outWaypoints, Vector3 halfExtents, out bool isPartial, in NavMeshFilterConfig? filter = null)
```

Computes a straight-pulled 3D waypoint path and indicates via `isPartial` whether the delivered path does not completely reach the projected goal (including corridor limits, iteration budget exhaustion, or output/internal buffer truncation).

### PlanPath(Vector3, Vector3, Span&lt;Vector3>, Vector3, in NavMeshFilterConfig?)

```csharp
public NavMeshPathResult PlanPath(Vector3 start, Vector3 end, Span<Vector3> outWaypoints, Vector3 halfExtents, in NavMeshFilterConfig? filter = null)
```

Plans a straight-pulled 3D waypoint path into `outWaypoints` and returns a verifiable [`NavMeshPathResult`](/reference/smoke-navigation/navmeshpathresult/) distinguishing projection failures, partial corridors, iteration budget exhaustion, and destination/internal buffer truncation in a single search pass.

### TryFindNextStep(Vector3, Vector3, Vector3, out NavMeshStep, in NavMeshFilterConfig?)

```csharp
public bool TryFindNextStep(Vector3 start, Vector3 end, Vector3 halfExtents, out NavMeshStep step, in NavMeshFilterConfig? filter = null)
```

Like [`NavMeshQuery.TryFindNextWaypoint`](/reference/smoke-navigation/navmeshquery/) but reports when the next leg is an off-mesh link (vault, window), so the caller can play the crossing instead of walking to the link end.

### TryFindNextWaypoint(Vector3, Vector3, Vector3, out Vector3, in NavMeshFilterConfig?)

```csharp
public bool TryFindNextWaypoint(Vector3 start, Vector3 end, Vector3 halfExtents, out Vector3 nextWaypoint, in NavMeshFilterConfig? filter = null)
```

Resolves the next steering target along the NavMesh path from `start` toward `end`.

### TryRaycast(Vector3, Vector3, Vector3, out float, out Vector3, in NavMeshFilterConfig?)

```csharp
public bool TryRaycast(Vector3 start, Vector3 end, Vector3 halfExtents, out float hitFraction, out Vector3 hitNormal, in NavMeshFilterConfig? filter = null)
```

Casts a navigation ray along walkable polygons from `start` to `end`. Returns `true` when the ray hits a NavMesh wall/boundary before reaching `end`.

### TryFindRandomPointAroundCircle(Vector3, float, Vector3, ref uint, out Vector3, in NavMeshFilterConfig?)

```csharp
public bool TryFindRandomPointAroundCircle(Vector3 center, float radius, Vector3 halfExtents, ref uint rngState, out Vector3 point, in NavMeshFilterConfig? filter = null)
```

Finds a deterministic reachable point within `radius` around `center`.

### Prewarm()

```csharp
public int Prewarm()
```

Grows the search workspace to its final size before gameplay. DotRecast's node pool and open list have no fixed capacity: they keep their storage across searches and allocate whenever a search needs more nodes than any earlier one, so the first long route allocates mid-game (~44-170 KB on the Serrano patch) and later record searches allocate again. A search holds at most one node per polygon and entry side (`DtDetour.DT_MAX_STATES_PER_NODE`), and each node enters the open list at most once, so this creates exactly that many nodes and reserves the open list for them. Dynamic obstacles rebuild tiles and can split polygons, so call it again once a tile-cache update completes: an unchanged or smaller NavMesh costs a walk over its polygons and allocates nothing. Returns the node capacity now reserved.

## Related types

[`NavMeshFilterConfig`](/reference/smoke-navigation/navmeshfilterconfig/), [`NavMeshPathResult`](/reference/smoke-navigation/navmeshpathresult/), [`NavMeshStep`](/reference/smoke-navigation/navmeshstep/)
