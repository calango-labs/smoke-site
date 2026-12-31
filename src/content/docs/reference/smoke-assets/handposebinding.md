---
title: "HandPoseBinding"
description: "Resolves a named hand in a pose library and in its destination skeleton during loading."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/HandPoseBinding.cs)

Resolves a named hand in a pose library and in its destination skeleton during loading.

```csharp
public static class HandPoseBinding
```

## Methods

```csharp
public static HandLandmarks Resolve(Skeleton skeleton, string wristName)
public static Matrix4x4 Transfer(Skeleton source, AnimationClip sourcePose, HandLandmarks sourceHand, Skeleton target, AnimationClip targetPose, HandLandmarks targetHand, in Matrix4x4 attachment)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`HandLandmarks`](/reference/smoke-animation/handlandmarks/), [`Skeleton`](/reference/smoke-animation/skeleton/)
