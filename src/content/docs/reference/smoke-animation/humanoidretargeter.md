---
title: "HumanoidRetargeter"
description: "Retargets humanoid clips between skeletons with different bone names, bind poses and proportions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HumanoidRetargeter.cs)

Retargets humanoid clips between skeletons with different bone names, bind poses and proportions. Rotations move as world-space deltas from each bone's rest orientation, so rigs whose local bone axes differ still agree, and the hips translation scales with the hips height. Rigs that face opposite ways are turned half a turn about Y first. Resolves source and target landmarks independently through each skeleton’s humanoid profile.

```csharp
public static class HumanoidRetargeter
```

## Methods

### CreateJointMap(Skeleton, Skeleton)

```csharp
public static (int Target, int Source)[] CreateJointMap(Skeleton source, Skeleton target)
```

Pairs each target joint with its source joint for the pack's bone names.

### CreateBindJointMap(Skeleton, Skeleton)

```csharp
public static (int Target, int Source)[] CreateBindJointMap(Skeleton source, Skeleton target)
```

Pairs supported humanoid landmarks present on both rigs, including partial skeletons.

### FacesOpposite(Skeleton, Skeleton)

```csharp
public static bool FacesOpposite(Skeleton source, Skeleton target)
```

True when the two rigs face opposite ways, judged by the sign of the left thigh's world X: a person's left side sits on the opposite X when they face the other way along Z, so the source must be turned half a turn about Y.

### HeightRatio(Skeleton, Skeleton)

```csharp
public static float HeightRatio(Skeleton source, Skeleton target)
```

Ratio of the target's hips height to the source's, used to scale hips travel and stride.

### Retarget(Skeleton, AnimationClip, Skeleton, float, ReadOnlySpan&lt;string>)

```csharp
public static AnimationClip Retarget(Skeleton source, AnimationClip clip, Skeleton target, float sampleRate = 30, ReadOnlySpan<string> directionOnlyJoints = default)
```

Preserves equivalent tracks, otherwise bakes onto the target at the requested sample rate.

### EstimateStrideLength(Skeleton, AnimationClip, Skeleton, float)

```csharp
public static float EstimateStrideLength(Skeleton source, AnimationClip clip, Skeleton target, float sampleRate = 30)
```

Estimates the ground covered by one loop of an in-place locomotion clip, in the target's units, from the horizontal speed of whichever foot is planted (lower) between consecutive frames.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`Skeleton`](/reference/smoke-animation/skeleton/)
