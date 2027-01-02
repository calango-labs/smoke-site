---
title: "AnimationCheckOptions"
description: "What is known about the clips being checked."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationClipChecker.cs)

What is known about the clips being checked.

```csharp
public sealed record AnimationCheckOptions : IEquatable<AnimationCheckOptions>
```

## Constructors

```csharp
public AnimationCheckOptions()
```

## Properties

### ExpectedVelocity

```csharp
public Vector3? ExpectedVelocity { get; init; }
```

Velocity of the character in model space while an in-place clip plays, in m/s. When null, uses validated [`ClipMotionMetadata.AverageVelocity`](/reference/smoke-animation/clipmotionmetadata/), or zero without it.

### AllowRootMotion

```csharp
public bool AllowRootMotion { get; init; }
```

The clip itself moves the root. Accepts the displacement and measures the feet without an expected velocity.

### CheckRestPoseProportions

```csharp
public bool CheckRestPoseProportions { get; init; }
```

Set to false for a body with other bone lengths than the reference.

Signatures without a description:

```csharp
public bool IsLooping { get; init; }
public AnimationCheckLimits Limits { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationCheckOptions? left, AnimationCheckOptions? right)
public static bool operator ==(AnimationCheckOptions? left, AnimationCheckOptions? right)
```

## Related types

[`AnimationCheckLimits`](/reference/smoke-animation/animationchecklimits/)
