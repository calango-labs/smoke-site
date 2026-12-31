---
title: "HandLandmarks"
description: "Joint indices of one wrist and its four finger bases."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HandPose.cs)

Joint indices of one wrist and its four finger bases. Resolve once on the destination rig.

```csharp
public readonly struct HandLandmarks : IEquatable<HandLandmarks>
```

## Constructors

### HandLandmarks(int, int, int, int, int)

```csharp
public HandLandmarks(int Wrist, int Index, int Middle, int Ring, int Little)
```

Joint indices of one wrist and its four finger bases. Resolve once on the destination rig.

## Properties

```csharp
public int Wrist { get; init; }
public int Index { get; init; }
public int Middle { get; init; }
public int Ring { get; init; }
public int Little { get; init; }
```

## Methods

### Measure(ReadOnlySpan&lt;Matrix4x4>)

```csharp
public Matrix4x4 Measure(ReadOnlySpan<Matrix4x4> model)
```

Rigid palm frame in wrist coordinates, measured without assuming a bone roll or side.

### Measure(Skeleton, AnimationClip)

```csharp
public Matrix4x4 Measure(Skeleton skeleton, AnimationClip pose)
```

Sample a reference pose during rig preparation.

## Operators

```csharp
public static bool operator !=(HandLandmarks left, HandLandmarks right)
public static bool operator ==(HandLandmarks left, HandLandmarks right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`Skeleton`](/reference/smoke-animation/skeleton/)
