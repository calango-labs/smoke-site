---
title: "SpatialPlacementValidator"
description: "Allocation-free 3D spatial placement validator that checks footprint support area, surface slope, height unevenness, optional surface snapping, and clearance overlap with explicit self-exclusion without mutating scene state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/SpatialPlacementValidator.cs)

Allocation-free 3D spatial placement validator that checks footprint support area, surface slope, height unevenness, optional surface snapping, and clearance overlap with explicit self-exclusion without mutating scene state.

```csharp
public static class SpatialPlacementValidator
```

## Methods

```csharp
public static SpatialPlacementResult Validate(Vector3 candidatePosition, Quaternion candidateRotation, Vector3 halfExtents, in SpatialPlacementRules rules, TrySamplePlacementGround trySampleGround, HasPlacementOverlap? hasOverlap = null, ulong selfExclusionId = 0)
```

## Related types

[`HasPlacementOverlap`](/reference/smoke-world/hasplacementoverlap/), [`SpatialPlacementResult`](/reference/smoke-world/spatialplacementresult/), [`SpatialPlacementRules`](/reference/smoke-world/spatialplacementrules/), [`TrySamplePlacementGround`](/reference/smoke-world/trysampleplacementground/)
