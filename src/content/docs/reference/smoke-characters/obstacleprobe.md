---
title: "ObstacleProbe"
description: "Static geometry probes shared by traversal controllers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/ObstacleProbe.cs)

Static geometry probes shared by traversal controllers.

```csharp
public static class ObstacleProbe
```

## Methods

```csharp
public static bool TryProbeObstacleFront(IRaycastSource physics, Vector3 feet, Vector3 fwd3, float maxDistance, out PhysicsRayHit hit)
public static bool TryFindObstacleTop(IRaycastSource physics, Vector3 feet, Vector2 fwdXZ, Vector3 fwd3, float maxForwardDist, Vector3 frontHitPos, out PhysicsRayHit topHit, out Vector2 topProbeXZ)
public static bool TryFindVaultLanding(IRaycastSource physics, Vector3 feet, Vector2 fwdXZ, Vector3 fwd3, Vector3 frontHitPos, float topY, float requiredClearance, out float landingGroundY, out Vector2 landingXZ)
```

## Related types

[`IRaycastSource`](/reference/smoke-physics/iraycastsource/), [`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/)
