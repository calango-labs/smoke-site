---
title: "HumanoidLocomotionSampler"
description: "Shared pre-IK locomotion sampling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HumanoidLocomotionSampler.cs)

Shared pre-IK locomotion sampling. Each span has one element per joint and must be disjoint.

```csharp
public static class HumanoidLocomotionSampler
```

## Methods

```csharp
public static void Evaluate(Skeleton skeleton, in HumanoidLocomotionSample sample, int hips, AnimationClip? turnBridge, float bridgeDegrees, Span<JointTransform> pose, Span<JointTransform> previousPose, Span<JointTransform> scratch)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`HumanoidLocomotionSample`](/reference/smoke-animation/humanoidlocomotionsample/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
