---
title: "LocalCapsuleRoute"
description: "Short routes around solid bodies using the same capsule as locomotion."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/LocalCapsuleRoute.cs)

Short routes around solid bodies using the same capsule as locomotion.

```csharp
public static class LocalCapsuleRoute
```

## Methods

```csharp
public static bool TryFindWaypoint(CharacterController controller, Vector3 target, in WorldHeightmapDescriptor terrain, ReadOnlySpan<ushort> samples, out Vector3 waypoint, Vector2 preferredSide = default)
public static bool IsBlocked(CharacterController controller, Vector3 from, Vector3 to, out (Vector3 Min, Vector3 Max) bounds)
```

## Related types

[`CharacterController`](/reference/smoke-physics/charactercontroller/), [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/)
