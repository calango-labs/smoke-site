---
title: "LocomotionGridCorner"
description: "One active clip corner and normalized weight produced by PeriodicLocomotionGrid.Evaluate."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PeriodicLocomotionGrid.cs)

One active clip corner and normalized weight produced by [`PeriodicLocomotionGrid.Evaluate`](/reference/smoke-animation/periodiclocomotiongrid/).

```csharp
public readonly struct LocomotionGridCorner : IEquatable<LocomotionGridCorner>
```

## Constructors

### LocomotionGridCorner(AnimationClip, float)

```csharp
public LocomotionGridCorner(AnimationClip Clip, float Weight)
```

One active clip corner and normalized weight produced by [`PeriodicLocomotionGrid.Evaluate`](/reference/smoke-animation/periodiclocomotiongrid/).

## Properties

```csharp
public AnimationClip Clip { get; init; }
public float Weight { get; init; }
```

## Operators

```csharp
public static bool operator !=(LocomotionGridCorner left, LocomotionGridCorner right)
public static bool operator ==(LocomotionGridCorner left, LocomotionGridCorner right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/)
