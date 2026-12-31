---
title: "HumanoidLocomotionSampler"
description: "Shared pre-IK locomotion sampling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/HumanoidLocomotionSampler.cs)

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
