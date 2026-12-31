---
title: "AnimationStateGraph"
description: "Immutable, Native AOT-safe declarative animation state graph shared across characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationStateGraph.cs)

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
