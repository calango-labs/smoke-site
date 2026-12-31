---
title: "ImpactResolver"
description: "Allocation-free, deterministic impact query resolver supporting occlusion (including real IRaycastSource physics), instigator exclusion, multi-volume targets, stable tie-breaking, buffer saturation reporting, and non-finite input guards."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ImpactResolution.cs)

Allocation-free, deterministic impact query resolver supporting occlusion (including real [`IRaycastSource`](/reference/smoke-physics/iraycastsource/) physics), instigator exclusion, multi-volume targets, stable tie-breaking, buffer saturation reporting, and non-finite input guards.

```csharp
public static class ImpactResolver
```

## Methods

### ResolveRay(in ImpactQuery, ReadOnlySpan&lt;ImpactTargetVolume>, ReadOnlySpan&lt;ImpactTargetVolume>, Span&lt;ImpactResolutionResult>, out bool, ImpactCoefficientResolver?, float)

```csharp
public static int ResolveRay(in ImpactQuery query, ReadOnlySpan<ImpactTargetVolume> targets, ReadOnlySpan<ImpactTargetVolume> occluders, Span<ImpactResolutionResult> results, out bool truncated, ImpactCoefficientResolver? resolveCoefficients = null, float externalOccluderDistance = Infinity)
```

Resolves a ray query against `targets` occluded by `occluders` into caller-provided `results` with zero heap allocations.

### ResolveRayWithPhysics(IRaycastSource, in ImpactQuery, CollisionLayer, CharacterController?, ReadOnlySpan&lt;ImpactTargetVolume>, Span&lt;ImpactResolutionResult>, out bool, ImpactCoefficientResolver?)

```csharp
public static int ResolveRayWithPhysics(IRaycastSource physicsWorld, in ImpactQuery query, CollisionLayer occluderMask, CharacterController? excludedCharacter, ReadOnlySpan<ImpactTargetVolume> targets, Span<ImpactResolutionResult> results, out bool truncated, ImpactCoefficientResolver? resolveCoefficients = null)
```

Resolves a ray query using a real [`IRaycastSource`](/reference/smoke-physics/iraycastsource/) physics world as the static/dynamic occluder.

## Related types

[`ImpactCoefficientResolver`](/reference/smoke-combat/impactcoefficientresolver/), [`ImpactQuery`](/reference/smoke-combat/impactquery/), [`ImpactResolutionResult`](/reference/smoke-combat/impactresolutionresult/), [`ImpactTargetVolume`](/reference/smoke-combat/impacttargetvolume/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
