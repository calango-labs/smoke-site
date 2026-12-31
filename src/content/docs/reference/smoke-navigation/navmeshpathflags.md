---
title: "NavMeshPathFlags"
description: "Combinable observable conditions reported alongside a NavMeshPathResult."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshPathResult.cs)

Combinable observable conditions reported alongside a [`NavMeshPathResult`](/reference/smoke-navigation/navmeshpathresult/).

```csharp
[Flags]
public enum NavMeshPathFlags : byte
```

## Values

- `None = 0`: No additional condition.
- `CorridorPartial = 1`: The polygon corridor did not reach the projected goal polygon (for example due to disconnection, filter exclusion, spatial detour bounds, or partial tile residency).
- `IterationBudgetExhausted = 2`: The A\* search stopped because [`NavMeshQuery.MaxSearchNodes`](/reference/smoke-navigation/navmeshquery/) was exhausted.
- `CorridorTruncated = 4`: The query's internal polygon corridor buffer could not hold the entire corridor.
- `DestinationBufferTooSmall = 8`: The caller's destination span was too small to hold all straight-path waypoints.
- `InternalBufferTooSmall = 16`: The query's internal straight-path buffer limit was reached before the terminal point.
- `ReachedGoalPolygon = 32`: The polygon corridor reached the projected goal polygon.
- `ContainsTerminalPoint = 64`: The last written waypoint is the terminal point of the planned corridor (the projected goal when [`NavMeshPathFlags.ReachedGoalPolygon`](/reference/smoke-navigation/navmeshpathflags/) is set, or the clamped point on the last reachable corridor polygon otherwise).
