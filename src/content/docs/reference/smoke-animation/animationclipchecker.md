---
title: "AnimationClipChecker"
description: "Finds defects in clips without playing them: sliding feet, abrupt motion, bad loop seams, unexpected root displacement and mismatched skeletons."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationClipChecker.cs)

Finds defects in clips without playing them: sliding feet, abrupt motion, bad loop seams, unexpected root displacement and mismatched skeletons.

```csharp
public static class AnimationClipChecker
```

## Methods

### CompareSkeletons(Skeleton, Skeleton, AnimationCheckOptions?)

```csharp
public static AnimationCheckMeasurement[] CompareSkeletons(Skeleton source, Skeleton reference, AnimationCheckOptions? options = null)
```

Returns every difference that prevents clips of `source` from playing on `reference`. Empty when they match. Joints named `Socket_*` do not count.

### Check(Skeleton, AnimationClip, AnimationCheckOptions?)

```csharp
public static AnimationClipCheckResult Check(Skeleton skeleton, AnimationClip clip, AnimationCheckOptions? options = null)
```

Checks how `clip` moves `skeleton`.

## Related types

[`AnimationCheckMeasurement`](/reference/smoke-animation/animationcheckmeasurement/), [`AnimationCheckOptions`](/reference/smoke-animation/animationcheckoptions/), [`AnimationClip`](/reference/smoke-animation/animationclip/), [`AnimationClipCheckResult`](/reference/smoke-animation/animationclipcheckresult/), [`Skeleton`](/reference/smoke-animation/skeleton/)
