---
title: "AnimationClipCheckResult"
description: "Public class in Smoke.Animation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationClipChecker.cs)

```csharp
public sealed record AnimationClipCheckResult : IEquatable<AnimationClipCheckResult>
```

## Constructors

### AnimationClipCheckResult(string, float, AnimationCheckMeasurement\[\], Vector3?)

```csharp
public AnimationClipCheckResult(string Clip, float DurationSeconds, AnimationCheckMeasurement[] Measurements, Vector3? GroundVelocity)
```

- `Measurements`: One entry for each check that ran. A check that could not run has none, such as [`AnimationCheckKind.FootSlide`](/reference/smoke-animation/animationcheckkind/) on a rig without known feet or in a clip where no foot is planted.
- `GroundVelocity`: Character velocity that would keep the planted feet still, in m/s. Null when no foot is planted. Compare it with the speed at which the game plays the clip.

## Properties

### Measurements

```csharp
public AnimationCheckMeasurement[] Measurements { get; init; }
```

One entry for each check that ran. A check that could not run has none, such as [`AnimationCheckKind.FootSlide`](/reference/smoke-animation/animationcheckkind/) on a rig without known feet or in a clip where no foot is planted.

### GroundVelocity

```csharp
public Vector3? GroundVelocity { get; init; }
```

Character velocity that would keep the planted feet still, in m/s. Null when no foot is planted. Compare it with the speed at which the game plays the clip.

Signatures without a description:

```csharp
public string Clip { get; init; }
public float DurationSeconds { get; init; }
public bool Passed { get; }
```

## Operators

```csharp
public static bool operator !=(AnimationClipCheckResult? left, AnimationClipCheckResult? right)
public static bool operator ==(AnimationClipCheckResult? left, AnimationClipCheckResult? right)
```

## Related types

[`AnimationCheckMeasurement`](/reference/smoke-animation/animationcheckmeasurement/)
