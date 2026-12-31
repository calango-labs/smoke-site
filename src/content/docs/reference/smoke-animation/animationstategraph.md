---
title: "AnimationStateGraph"
description: "Immutable, Native AOT-safe declarative animation state graph shared across characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationStateGraph.cs)

Immutable, Native AOT-safe declarative animation state graph shared across characters.

```csharp
public sealed class AnimationStateGraph
```

## Constructors

```csharp
public AnimationStateGraph(AnimationGraphState[] states, AnimationGraphTransition[] transitions, int parameterCount, int defaultStateIndex = 0)
```

## Fields

```csharp
public const int AnyState = -1
```

## Properties

```csharp
public ReadOnlySpan<AnimationGraphState> States { get; }
public ReadOnlySpan<AnimationGraphTransition> Transitions { get; }
public int ParameterCount { get; }
public int DefaultStateIndex { get; }
```

## Related types

[`AnimationGraphState`](/reference/smoke-animation/animationgraphstate/), [`AnimationGraphTransition`](/reference/smoke-animation/animationgraphtransition/)
