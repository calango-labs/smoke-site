---
title: "HybridLocomotionController"
description: "Allocation-free experimental hybrid locomotion controller (option C): queries MotionMatchingDatabase periodically, applies pre-IK inertialization only on segment jumps, and falls back explicitly to option A when no acceptable candidate exists or motion matching is disallowed."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HybridLocomotionController.cs)

Allocation-free experimental hybrid locomotion controller (option C): queries [`MotionMatchingDatabase`](/reference/smoke-animation/motionmatchingdatabase/) periodically, applies pre-IK inertialization only on segment jumps, and falls back explicitly to option A when no acceptable candidate exists or motion matching is disallowed.

```csharp
public sealed class HybridLocomotionController
```

## Constructors

```csharp
public HybridLocomotionController(int jointCount, int searchIntervalTicks = 6, float inertializationSeconds = 0.18)
```

## Properties

```csharp
public int JointCount { get; }
public bool IsInertializing { get; }
public ReadOnlySpan<MotionMatchingCandidateCost> LastTopCandidates { get; }
```

## Methods

### ObserveExternalPose(ReadOnlySpan&lt;JointTransform>)

```csharp
public void ObserveExternalPose(ReadOnlySpan<JointTransform> pose)
```

Feeds a pose evaluated by Fallback A so transitioning back into Motion Matching stays continuous.

Signatures without a description:

```csharp
public void Reset()
public HybridLocomotionResult Step(Skeleton skeleton, MotionMatchingDatabase? database, MotionMatchingSearcher searcher, ReadOnlySpan<float> queryFeatures32, in MotionMatchingQuery query, bool allowMotionMatching, float deltaSeconds, Span<JointTransform> pose, out AnimationClip? selectedClip, out float selectedTime)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`HybridLocomotionResult`](/reference/smoke-animation/hybridlocomotionresult/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`MotionMatchingCandidateCost`](/reference/smoke-animation/motionmatchingcandidatecost/), [`MotionMatchingDatabase`](/reference/smoke-animation/motionmatchingdatabase/), [`MotionMatchingQuery`](/reference/smoke-animation/motionmatchingquery/), [`MotionMatchingSearcher`](/reference/smoke-animation/motionmatchingsearcher/), [`Skeleton`](/reference/smoke-animation/skeleton/)
