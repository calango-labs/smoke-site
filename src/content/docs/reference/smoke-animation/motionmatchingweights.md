---
title: "MotionMatchingWeights"
description: "Group weights and transition penalties for MotionMatchingSearcher."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/MotionMatchingDatabase.cs)

Group weights and transition penalties for [`MotionMatchingSearcher`](/reference/smoke-animation/motionmatchingsearcher/).

```csharp
public readonly struct MotionMatchingWeights : IEquatable<MotionMatchingWeights>
```

## Constructors

### MotionMatchingWeights(float, float, float, float, float, float)

```csharp
public MotionMatchingWeights(float Trajectory = 1, float Feet = 1, float Pelvis = 0.75, float Context = 0.5, float SwitchPenalty = 0.15, float ContactPenalty = 0.25)
```

Group weights and transition penalties for [`MotionMatchingSearcher`](/reference/smoke-animation/motionmatchingsearcher/).

## Properties

```csharp
public float Trajectory { get; init; }
public float Feet { get; init; }
public float Pelvis { get; init; }
public float Context { get; init; }
public float SwitchPenalty { get; init; }
public float ContactPenalty { get; init; }
public static MotionMatchingWeights Default { get; }
```

## Operators

```csharp
public static bool operator !=(MotionMatchingWeights left, MotionMatchingWeights right)
public static bool operator ==(MotionMatchingWeights left, MotionMatchingWeights right)
```
