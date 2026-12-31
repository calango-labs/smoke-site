---
title: "PeriodicLocomotionGrid"
description: "Periodic polar locomotion blend space (angle in degrees [-180, 180] x speed in m/s)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PeriodicLocomotionGrid.cs)

Periodic polar locomotion blend space (angle in degrees \[-180, 180\] x speed in m/s). Duplicates the +/-180 deg backward seam column so wrapping across backward angles never bleeds through Idle.

```csharp
public sealed class PeriodicLocomotionGrid
```

## Constructors

```csharp
public PeriodicLocomotionGrid(ReadOnlySpan<float> speeds, ReadOnlySpan<AnimationClip?[]> rowsBySpeed)
```

## Fields

```csharp
public const int AngleColumnCount = 9
```

## Properties

```csharp
public int SpeedCount { get; }
public ReadOnlySpan<float> Speeds { get; }
```

## Methods

### Evaluate(float, float, Span&lt;LocomotionGridCorner>)

```csharp
public int Evaluate(float angleDegrees, float speed, Span<LocomotionGridCorner> corners)
```

Evaluates up to 4 active corners for `angleDegrees` and `speed` into `corners` (length >= 4), coalescing duplicate clip references and normalizing weights to sum to 1. Allocation-free.

### Sample(Skeleton, ReadOnlySpan&lt;LocomotionGridCorner>, float, Span&lt;JointTransform>, Span&lt;JointTransform>)

```csharp
public static void Sample(Skeleton skeleton, ReadOnlySpan<LocomotionGridCorner> corners, float gaitPhase, Span<JointTransform> pose, Span<JointTransform> cornerBuffer)
```

Samples and blends `corners` at `gaitPhase` using `cornerBuffer` (length >= corners.Length \* skeleton.JointCount). Allocation-free.

### ComputeWeightedStride(ReadOnlySpan&lt;LocomotionGridCorner>, IReadOnlyDictionary&lt;AnimationClip, float>?)

```csharp
public static float ComputeWeightedStride(ReadOnlySpan<LocomotionGridCorner> corners, IReadOnlyDictionary<AnimationClip, float>? fallbackStrides = null)
```

Computes the weighted stride length in meters across `corners`.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`LocomotionGridCorner`](/reference/smoke-animation/locomotiongridcorner/), [`Skeleton`](/reference/smoke-animation/skeleton/)
