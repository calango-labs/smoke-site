---
title: "AnimationCullBounds"
description: "Bounding sphere used by AnimationVisibilityCuller."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationVisibilityCuller.cs)

Bounding sphere used by [`AnimationVisibilityCuller`](/reference/smoke-animation/animationvisibilityculler/).

```csharp
public readonly struct AnimationCullBounds : IEquatable<AnimationCullBounds>
```

## Constructors

### AnimationCullBounds(Vector3, float)

```csharp
public AnimationCullBounds(Vector3 Center, float Radius)
```

Bounding sphere used by [`AnimationVisibilityCuller`](/reference/smoke-animation/animationvisibilityculler/).

## Properties

```csharp
public Vector3 Center { get; init; }
public float Radius { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationCullBounds left, AnimationCullBounds right)
public static bool operator ==(AnimationCullBounds left, AnimationCullBounds right)
```
