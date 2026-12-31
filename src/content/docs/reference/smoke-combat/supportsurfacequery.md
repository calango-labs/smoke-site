---
title: "SupportSurfaceQuery"
description: "Allocation-free short-range raycast query that detects rigid horizontal cover beneath or just ahead of a held object (walls, fence rails, logs, stationary vehicle hoods) within bracing distance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SupportSurfaceQuery.cs)

Allocation-free short-range raycast query that detects rigid horizontal cover beneath or just ahead of a held object (walls, fence rails, logs, stationary vehicle hoods) within bracing distance.

```csharp
public static class SupportSurfaceQuery
```

## Fields

```csharp
public const float DefaultMaxDistanceMeters = 0.8
public const float DefaultMinUpNormalDot = 0.70710677
public const float DefaultMaxDynamicSpeedMetersPerSecond = 0.35
public const float DefaultMinSurfaceHeightAboveFeetMeters = 0.45
public const float DefaultMaxSurfaceHeightAboveFeetMeters = 1.75
public const CollisionLayer DefaultSurfaceMask = WorldStatic | WorldDynamic
```

## Methods

```csharp
public static SupportSurfaceContact TryDetectCover(Vector3 origin, Vector3 forward, float feetY, IPhysicsReadView physicsWorld, CharacterController? character, CollisionLayer surfaceMask = CollisionLayer.WorldStatic | CollisionLayer.WorldDynamic, float maxDistanceMeters = 0.8, float minUpNormalDot = 0.70710677, float maxDynamicSpeedMetersPerSecond = 0.35, float minSurfaceHeightAboveFeetMeters = 0.45, float maxSurfaceHeightAboveFeetMeters = 1.75)
```

## Related types

[`SupportSurfaceContact`](/reference/smoke-combat/supportsurfacecontact/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`IPhysicsReadView`](/reference/smoke-physics/iphysicsreadview/)
