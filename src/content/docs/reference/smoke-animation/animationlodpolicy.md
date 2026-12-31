---
title: "AnimationLodPolicy"
description: "Distance thresholds and sampling intervals for CPU animation LOD."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationCadenceLod.cs)

Distance thresholds and sampling intervals for CPU animation LOD.

```csharp
public readonly struct AnimationLodPolicy : IEquatable<AnimationLodPolicy>
```

## Constructors

```csharp
public AnimationLodPolicy(float nearDistance, float farDistance, float hysteresis = 0.75, int middleInterval = 2, int farInterval = 4)
```

## Properties

```csharp
public static AnimationLodPolicy Default { get; }
public float NearDistance { get; }
public float FarDistance { get; }
public float Hysteresis { get; }
public int MiddleInterval { get; }
public int FarInterval { get; }
```

## Operators

```csharp
public static bool operator !=(AnimationLodPolicy left, AnimationLodPolicy right)
public static bool operator ==(AnimationLodPolicy left, AnimationLodPolicy right)
```
