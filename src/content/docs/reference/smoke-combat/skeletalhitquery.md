---
title: "SkeletalHitQuery"
description: "Allocation-free, deterministic geometric queries (raycast, sphere overlap, sphere sweep) against SkeletalHitboxSets and WorldHitVolume buffers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SkeletalHitQuery.cs)

Allocation-free, deterministic geometric queries (raycast, sphere overlap, sphere sweep) against [`SkeletalHitboxSet`](/reference/smoke-combat/skeletalhitboxset/)s and [`WorldHitVolume`](/reference/smoke-combat/worldhitvolume/) buffers.

```csharp
public static class SkeletalHitQuery
```

## Methods

### TryRaycast(ReadOnlySpan&lt;WorldHitVolume>, Vector3, Vector3, float, out SkeletalHitResult, long, uint, int?)

```csharp
public static bool TryRaycast(ReadOnlySpan<WorldHitVolume> volumes, Vector3 origin, Vector3 direction, float maxDistance, out SkeletalHitResult hit, long excludedTargetId = 0, uint layerMask = 4294967295, int? requiredRegionId = null)
```

Finds the closest valid hit along a ray against a span of evaluated volumes.

### TryRaycast(ReadOnlySpan&lt;SkeletalHitboxSet>, Vector3, Vector3, float, out SkeletalHitResult, long, uint, int?)

```csharp
public static bool TryRaycast(ReadOnlySpan<SkeletalHitboxSet> sets, Vector3 origin, Vector3 direction, float maxDistance, out SkeletalHitResult hit, long excludedTargetId = 0, uint layerMask = 4294967295, int? requiredRegionId = null)
```

Finds the closest valid hit along a ray across multiple [`SkeletalHitboxSet`](/reference/smoke-combat/skeletalhitboxset/)s using aggregate AABB broadphase.

### RaycastAll(ReadOnlySpan&lt;SkeletalHitboxSet>, Vector3, Vector3, float, Span&lt;SkeletalHitResult>, out bool, bool, long, uint, int?)

```csharp
public static int RaycastAll(ReadOnlySpan<SkeletalHitboxSet> sets, Vector3 origin, Vector3 direction, float maxDistance, Span<SkeletalHitResult> destination, out bool truncated, bool deduplicateByTarget = true, long excludedTargetId = 0, uint layerMask = 4294967295, int? requiredRegionId = null)
```

Collects all valid hits along a ray into `destination`, sorted deterministically by `(Distance, -Priority, TargetId, RegionId, VolumeId)`.

### OverlapSphere(ReadOnlySpan&lt;SkeletalHitboxSet>, Vector3, float, Span&lt;SkeletalHitResult>, out bool, bool, long, uint, int?)

```csharp
public static int OverlapSphere(ReadOnlySpan<SkeletalHitboxSet> sets, Vector3 center, float radius, Span<SkeletalHitResult> destination, out bool truncated, bool deduplicateByTarget = false, long excludedTargetId = 0, uint layerMask = 4294967295, int? requiredRegionId = null)
```

Finds skeletal volumes overlapping a world-space sphere, sorted deterministically.

### SweepSphere(ReadOnlySpan&lt;SkeletalHitboxSet>, Vector3, Vector3, float, Span&lt;SkeletalHitResult>, out bool, bool, long, uint, int?)

```csharp
public static int SweepSphere(ReadOnlySpan<SkeletalHitboxSet> sets, Vector3 start, Vector3 end, float radius, Span<SkeletalHitResult> destination, out bool truncated, bool deduplicateByTarget = true, long excludedTargetId = 0, uint layerMask = 4294967295, int? requiredRegionId = null)
```

Sweeps a sphere of `radius` continuously from `start` to `end` against skeletal hit volumes, writing contacts sorted deterministically into `destination`.

## Related types

[`SkeletalHitResult`](/reference/smoke-combat/skeletalhitresult/), [`SkeletalHitboxSet`](/reference/smoke-combat/skeletalhitboxset/), [`WorldHitVolume`](/reference/smoke-combat/worldhitvolume/)
