---
title: "AnimationCheckMeasurement"
description: "The worst value one check found, with the joint and time where it happened."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationClipChecker.cs)

The worst value one check found, with the joint and time where it happened.

```csharp
public sealed record AnimationCheckMeasurement : IEquatable<AnimationCheckMeasurement>
```

## Constructors

### AnimationCheckMeasurement(AnimationCheckKind, string?, float, float, float, string)

```csharp
public AnimationCheckMeasurement(AnimationCheckKind Kind, string? Joint, float TimeSeconds, float Measured, float Limit, string Unit)
```

The worst value one check found, with the joint and time where it happened.

## Properties

```csharp
public AnimationCheckKind Kind { get; init; }
public string? Joint { get; init; }
public float TimeSeconds { get; init; }
public float Measured { get; init; }
public float Limit { get; init; }
public string Unit { get; init; }
public bool Passed { get; }
```

## Operators

```csharp
public static bool operator !=(AnimationCheckMeasurement? left, AnimationCheckMeasurement? right)
public static bool operator ==(AnimationCheckMeasurement? left, AnimationCheckMeasurement? right)
```

## Related types

[`AnimationCheckKind`](/reference/smoke-animation/animationcheckkind/)
