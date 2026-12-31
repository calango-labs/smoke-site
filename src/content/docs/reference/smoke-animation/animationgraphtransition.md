---
title: "AnimationGraphTransition"
description: "Directed transition between two states in an AnimationStateGraph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationStateGraph.cs)

Directed transition between two states in an [`AnimationStateGraph`](/reference/smoke-animation/animationstategraph/).

```csharp
public readonly struct AnimationGraphTransition : IEquatable<AnimationGraphTransition>
```

## Constructors

### AnimationGraphTransition(int, int, float, AnimationGraphCondition, int)

```csharp
public AnimationGraphTransition(int FromState, int ToState, float CrossfadeSeconds, AnimationGraphCondition Condition, int Priority = 0)
```

Directed transition between two states in an [`AnimationStateGraph`](/reference/smoke-animation/animationstategraph/).

## Properties

```csharp
public int FromState { get; init; }
public int ToState { get; init; }
public float CrossfadeSeconds { get; init; }
public AnimationGraphCondition Condition { get; init; }
public int Priority { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationGraphTransition left, AnimationGraphTransition right)
public static bool operator ==(AnimationGraphTransition left, AnimationGraphTransition right)
```

## Related types

[`AnimationGraphCondition`](/reference/smoke-animation/animationgraphcondition/)
