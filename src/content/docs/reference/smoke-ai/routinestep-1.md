---
title: "RoutineStep<TActivity>"
description: "A timed activity and its destination in a recurring agent routine."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/RoutineStep.cs)

A timed activity and its destination in a recurring agent routine.

```csharp
public readonly struct RoutineStep<TActivity> : IEquatable<RoutineStep<TActivity>> where TActivity : struct, Enum
```

## Constructors

### RoutineStep(TActivity, Vector3, float)

```csharp
public RoutineStep(TActivity Activity, Vector3 Destination, float DurationSeconds)
```

A timed activity and its destination in a recurring agent routine.

## Properties

```csharp
public TActivity Activity { get; init; }
public Vector3 Destination { get; init; }
public float DurationSeconds { get; init; }
```

## Methods

```csharp
public void Apply(ref TActivity activity, ref Vector3 destination, ref float remainingSeconds)
```

## Operators

```csharp
public static bool operator !=(RoutineStep<TActivity> left, RoutineStep<TActivity> right)
public static bool operator ==(RoutineStep<TActivity> left, RoutineStep<TActivity> right)
```
