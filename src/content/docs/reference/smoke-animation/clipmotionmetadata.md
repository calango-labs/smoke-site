---
title: "ClipMotionMetadata"
description: "Authored or validated offline motion metadata attached to an AnimationClip: progression curve, stride length, average velocity, and foot contact intervals."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/ClipMotionMetadata.cs)

Authored or validated offline motion metadata attached to an [`AnimationClip`](/reference/smoke-animation/animationclip/): progression curve, stride length, average velocity, and foot contact intervals.

```csharp
public sealed class ClipMotionMetadata
```

## Constructors

```csharp
public ClipMotionMetadata(bool isValidated, float strideDistanceMeters, Vector3 averageVelocity, ReadOnlySpan<float> progressionTimes, ReadOnlySpan<float> progressionDistances, ReadOnlySpan<FootContactInterval> footContacts)
```

## Properties

```csharp
public bool IsValidated { get; }
public float StrideDistanceMeters { get; }
public Vector3 AverageVelocity { get; }
public ReadOnlySpan<float> ProgressionTimes { get; }
public ReadOnlySpan<float> ProgressionDistances { get; }
public ReadOnlySpan<FootContactInterval> FootContacts { get; }
```

## Methods

### TrySampleDistance(float, out float)

```csharp
public bool TrySampleDistance(float time, out float distance)
```

Samples cumulative horizontal progression distance in meters at `time`.

### TrySampleTimeForDistance(float, out float)

```csharp
public bool TrySampleTimeForDistance(float distance, out float time)
```

Inverts the monotonic progression curve to find the clip time corresponding to `distance`.

### GetContactRegion(FootSide, float, out float, float)

```csharp
public FootContactRegion GetContactRegion(FootSide side, float normalizedPhase, out float weight, float edgeFadePhase = 0.04)
```

Evaluates the strongest active contact region and smooth edge-ramped weight for `side` at `normalizedPhase`. Allocation-free.

### TryGetLeadingContactPhase(FootSide, out float)

```csharp
public bool TryGetLeadingContactPhase(FootSide side, out float phase)
```

Returns the start phase of the earliest contact interval for `side`, if present.

## Related types

[`FootContactInterval`](/reference/smoke-animation/footcontactinterval/), [`FootContactRegion`](/reference/smoke-animation/footcontactregion/), [`FootSide`](/reference/smoke-animation/footside/)
