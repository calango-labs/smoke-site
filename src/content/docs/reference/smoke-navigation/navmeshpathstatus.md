---
title: "NavMeshPathStatus"
description: "Primary observable outcome of a 3D NavMesh path query."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshPathResult.cs)

Primary observable outcome of a 3D NavMesh path query.

```csharp
public enum NavMeshPathStatus : byte
```

## Values

- `EmptyWorld = 0`: No search ran because the world has no walkable polygons.
- `DestinationEmpty = 1`: No search ran because the caller supplied an empty destination buffer.
- `StartProjectionFailed = 2`: The start position could not be projected onto a walkable polygon within the query extents and filter.
- `GoalProjectionFailed = 3`: The goal position could not be projected onto a walkable polygon within the query extents and filter.
- `NoPath = 4`: Both endpoints projected, but the search produced no usable corridor or straight path.
- `Complete = 5`: The polygon corridor reached the projected goal polygon and the written waypoints include its terminal point.
- `Partial = 6`: A usable waypoint prefix was written, but the delivered path does not completely reach the projected goal. Inspect [`NavMeshPathResult.Flags`](/reference/smoke-navigation/navmeshpathresult/) to distinguish partial corridors, iteration budget limits, and destination or internal buffer truncation.
