---
title: "AnimationTrack"
description: "Keyframes for one transform component of one joint."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationClip.cs)

Keyframes for one transform component of one joint.

```csharp
public sealed class AnimationTrack
```

Times are in seconds, finite, non-negative and strictly increasing. Translation and scale values use XYZ and ignore W. Rotation values are unit quaternions stored as XYZW.

## Constructors

```csharp
public AnimationTrack(int joint, AnimationPath path, AnimationInterpolation interpolation, ReadOnlySpan<float> times, ReadOnlySpan<Vector4> values)
```

## Properties

```csharp
public int Joint { get; }
public AnimationPath Path { get; }
public AnimationInterpolation Interpolation { get; }
public ReadOnlySpan<float> Times { get; }
public ReadOnlySpan<Vector4> Values { get; }
public float EndTime { get; }
```

## Methods

### FromNormalizedKeys(int, AnimationPath, AnimationInterpolation, ReadOnlySpan&lt;float>, ReadOnlySpan&lt;Vector4>)

```csharp
public static AnimationTrack FromNormalizedKeys(int joint, AnimationPath path, AnimationInterpolation interpolation, ReadOnlySpan<float> times, ReadOnlySpan<Vector4> values)
```

Restore validated track data without rounding unit rotations a second time.

### Sample(float)

```csharp
public Vector4 Sample(float time)
```

Samples the track at a clip-local time. Times outside the keys clamp to the first or last key.

## Related types

[`AnimationInterpolation`](/reference/smoke-animation/animationinterpolation/), [`AnimationPath`](/reference/smoke-animation/animationpath/)
