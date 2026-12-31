---
title: "HandPose"
description: "Blend authored finger rotations with independent masks and weights."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HandPose.cs)

Blend authored finger rotations with independent masks and weights. Scratch belongs to the caller.

```csharp
public static class HandPose
```

## Methods

```csharp
public static void Apply(Span<JointTransform> pose, Span<JointTransform> scratch, AnimationClip? primary, BoneMask? primaryMask, float primaryWeight, AnimationClip? support, BoneMask? supportMask, float supportWeight)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`BoneMask`](/reference/smoke-animation/bonemask/), [`JointTransform`](/reference/smoke-animation/jointtransform/)
