---
title: "AnimationCheckKind"
description: "What AnimationClipChecker looks for."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationClipChecker.cs)

What [`AnimationClipChecker`](/reference/smoke-animation/animationclipchecker/) looks for.

```csharp
public enum AnimationCheckKind : byte
```

## Values

- `EmptyClip = 0`
- `InvalidPose = 1`
- `SkeletonMismatch = 2`
- `LoopSeamPosition = 3`
- `LoopSeamRotation = 4`
- `LoopSeamVelocity = 5`
- `AbruptAngularSpeed = 6`
- `AbruptAngularAcceleration = 7`
- `Pop = 8`: A joint that snaps away and back, or jumps to another angle, between neighbouring keys.
- `AbruptTranslation = 9`: A joint that jumps relative to its parent. Roots are measured in model space.
- `UnexpectedRootDisplacement = 10`
- `FootSlide = 11`
