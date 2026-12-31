---
title: "AnimationGraphCondition"
description: "Single numeric parameter predicate for an AnimationStateGraph transition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationStateGraph.cs)

Single numeric parameter predicate for an [`AnimationStateGraph`](/reference/smoke-animation/animationstategraph/) transition.

```csharp
public readonly struct AnimationGraphCondition : IEquatable<AnimationGraphCondition>
```

## Constructors

### AnimationGraphCondition(int, AnimationConditionOp, float)

```csharp
public AnimationGraphCondition(int ParameterIndex, AnimationConditionOp Op, float Threshold)
```

Single numeric parameter predicate for an [`AnimationStateGraph`](/reference/smoke-animation/animationstategraph/) transition.

## Properties

```csharp
public int ParameterIndex { get; init; }
public AnimationConditionOp Op { get; init; }
public float Threshold { get; init; }
```

## Methods

```csharp
public bool Evaluate(ReadOnlySpan<float> parameters)
```

## Operators

```csharp
public static bool operator !=(AnimationGraphCondition left, AnimationGraphCondition right)
public static bool operator ==(AnimationGraphCondition left, AnimationGraphCondition right)
```

## Related types

[`AnimationConditionOp`](/reference/smoke-animation/animationconditionop/)
