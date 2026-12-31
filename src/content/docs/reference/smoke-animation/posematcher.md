---
title: "PoseMatcher"
description: "Stateless, allocation-free pose comparison and best-candidate selection for recovery pose matching."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseMatcher.cs)

Stateless, allocation-free pose comparison and best-candidate selection for recovery pose matching. Operates on root-relative local poses with optional [`BoneMask`](/reference/smoke-animation/bonemask/) weighting and deterministic tie-breaking.

```csharp
public static class PoseMatcher
```

## Methods

### ComputePoseDistance(Skeleton, ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, BoneMask?, float, float, bool)

```csharp
public static float ComputePoseDistance(Skeleton skeleton, ReadOnlySpan<JointTransform> poseA, ReadOnlySpan<JointTransform> poseB, BoneMask? mask = null, float rotationWeight = 1, float translationWeight = 1, bool ignoreRootTransform = true)
```

Computes a non-negative weighted distance between `poseA` and `poseB`. Rotation distance uses shortest-arc angular difference (invariant to `q` vs `-q`).

### TryFindBestCandidate(Skeleton, ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, int, out int, out float, BoneMask?, float, float, bool)

```csharp
public static bool TryFindBestCandidate(Skeleton skeleton, ReadOnlySpan<JointTransform> queryPose, ReadOnlySpan<JointTransform> packedCandidatePoses, int candidateCount, out int bestCandidateIndex, out float bestDistance, BoneMask? mask = null, float rotationWeight = 1, float translationWeight = 1, bool ignoreRootTransform = true)
```

Evaluates `candidateCount` packed poses (each of length [`Skeleton.JointCount`](/reference/smoke-animation/skeleton/)) against `queryPose` and selects the closest candidate with deterministic lowest-index tie-breaking. Zero heap allocations.

## Related types

[`BoneMask`](/reference/smoke-animation/bonemask/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
