---
title: "AnimationCheckLimits"
description: "Limits for AnimationClipChecker."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationClipChecker.cs)

Limits for [`AnimationClipChecker`](/reference/smoke-animation/animationclipchecker/). The defaults pass 38 reviewed humanoid clips (idles, walks, runs, sprints, hits, swings and reloads) and fail the drafts rejected beside them. The values quoted below are the largest in the reviewed clips. Use tighter limits for calm clips, where a smaller jump is already visible.

```csharp
public readonly struct AnimationCheckLimits : IEquatable<AnimationCheckLimits>
```

## Constructors

```csharp
public AnimationCheckLimits()
```

## Properties

### SampleRateHz

```csharp
public float SampleRateHz { get; init; }
```

Lowest rate at which clips are sampled, in Hz. Clips with regular keys are sampled on them.

### MaxFootSlideMeters

```csharp
public float MaxFootSlideMeters { get; init; }
```

Largest distance between two points of a planted foot joint, in metres. A walk reaches 0.020, because the joint rolls over the sole.

### MaxSupportHeightMeters

```csharp
public float MaxSupportHeightMeters { get; init; }
```

Height above the lowest point of a foot joint in the clip that still counts as planted, in metres.

### MinSupportSeconds

```csharp
public float MinSupportSeconds { get; init; }
```

Shortest contact treated as support, in seconds. A shorter one is a foot sweeping past the ground.

### MaxAngularSpeedDegreesPerSecond

```csharp
public float MaxAngularSpeedDegreesPerSecond { get; init; }
```

Largest local turn speed, in degrees per second. A machete swing reaches 1,752.

### MaxAngularAccelerationDegreesPerSecondSquared

```csharp
public float MaxAngularAccelerationDegreesPerSecondSquared { get; init; }
```

Largest change of local turn speed, in degrees per second squared. A sprint reaches 57,895. The default is 1,000 deg/s within one 60 Hz frame.

### MaxPopDegrees

```csharp
public float MaxPopDegrees { get; init; }
```

Largest angle a joint may jump between neighbouring keys before turning back or stopping, in degrees. Reviewed walks and runs reach 3.2, idles 0.2 and a swing 7.0.

### MaxTranslationSpeedMetersPerSecond

```csharp
public float MaxTranslationSpeedMetersPerSecond { get; init; }
```

Largest speed of a joint relative to its parent, in metres per second.

### MaxSeamPositionMeters

```csharp
public float MaxSeamPositionMeters { get; init; }
```

Largest model-space gap between the two ends of a loop, in metres.

### MaxSeamRotationDegrees

```csharp
public float MaxSeamRotationDegrees { get; init; }
```

Largest local rotation gap between the two ends of a loop, in degrees.

### MaxSeamVelocityMetersPerSecond

```csharp
public float MaxSeamVelocityMetersPerSecond { get; init; }
```

Change of model-space velocity at the seam that is always accepted, in metres per second.

### SeamVelocityRatio

```csharp
public float SeamVelocityRatio { get; init; }
```

Above [`AnimationCheckLimits.MaxSeamVelocityMetersPerSecond`](/reference/smoke-animation/animationchecklimits/), the change at the seam may reach this multiple of the joint's largest change elsewhere in the clip.

### MaxRootDriftMeters

```csharp
public float MaxRootDriftMeters { get; init; }
```

Largest horizontal distance between the first and last root position of a clip that should stay in place, in metres.

### MaxRestOffsetMeters

```csharp
public float MaxRestOffsetMeters { get; init; }
```

Largest rest-pose offset from the reference skeleton, in metres.

### MaxRestRotationDegrees

```csharp
public float MaxRestRotationDegrees { get; init; }
```

Largest rest-pose rotation from the reference skeleton, in degrees.

### MaxRestScaleDelta

```csharp
public float MaxRestScaleDelta { get; init; }
```

Largest rest-pose scale difference from the reference skeleton.

## Operators

```csharp
public static bool operator !=(AnimationCheckLimits left, AnimationCheckLimits right)
public static bool operator ==(AnimationCheckLimits left, AnimationCheckLimits right)
```
