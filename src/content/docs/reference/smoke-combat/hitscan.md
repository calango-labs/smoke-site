---
title: "Hitscan"
description: "Public class in Smoke.Combat."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/Hitscan.cs)

```csharp
public static class Hitscan
```

## Methods

### Trace(IRaycastSource, Vector3, Vector3, Vector3, float, CollisionLayer, CharacterController?)

```csharp
public static HitscanResult Trace(IRaycastSource world, Vector3 muzzle, Vector3 direction, Vector3 fallbackDirection, float range, CollisionLayer mask, CharacterController? shooter)
```

Traces from the muzzle, excluding the firing character.

### TraceLocalized(IRaycastSource, Vector3, Vector3, Vector3, float, CollisionLayer, CharacterController?, ReadOnlySpan&lt;SkeletalHitboxSet>, long, uint, int?, CollisionLayer)

```csharp
public static LocalizedHitscanResult TraceLocalized(IRaycastSource world, Vector3 muzzle, Vector3 direction, Vector3 fallbackDirection, float range, CollisionLayer worldOccluderMask, CharacterController? shooter, ReadOnlySpan<SkeletalHitboxSet> targets, long excludedTargetId = 0, uint hitboxLayerMask = 4294967295, int? requiredRegionId = null, CollisionLayer fallbackPhysicsMask = CollisionLayer.None)
```

Traces from `muzzle` against world occluders, optional skeletal hitbox sets, and an optional fallback physics mask (for targets without skeletal hitboxes). World geometry in `worldOccluderMask` blocks shots in front of targets. Keep movement proxies out of that mask. When using character fallback, assign each [`SkeletalHitboxSet.MovementProxy`](/reference/smoke-combat/skeletalhitboxset/) so its capsule is skipped during candidate selection when `world` implements [`IFilteredRaycastSource`](/reference/smoke-physics/ifilteredraycastsource/) (such as [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)).

## Related types

[`HitscanResult`](/reference/smoke-combat/hitscanresult/), [`LocalizedHitscanResult`](/reference/smoke-combat/localizedhitscanresult/), [`SkeletalHitboxSet`](/reference/smoke-combat/skeletalhitboxset/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
