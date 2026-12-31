---
title: "AnimationChooserMatch<TResult>"
description: "Selection outcome reported by AnimationChooser.Evaluate, including the winning rule name for debugging."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationChooser.cs)

Selection outcome reported by [`AnimationChooser.Evaluate`](/reference/smoke-animation/animationchooser-2/), including the winning rule name for debugging.

```csharp
public readonly struct AnimationChooserMatch<TResult> : IEquatable<AnimationChooserMatch<TResult>>
```

## Constructors

### AnimationChooserMatch(bool, int, string, TResult)

```csharp
public AnimationChooserMatch(bool Matched, int RuleIndex, string RuleName, TResult Value)
```

Selection outcome reported by [`AnimationChooser.Evaluate`](/reference/smoke-animation/animationchooser-2/), including the winning rule name for debugging.

## Properties

```csharp
public bool Matched { get; init; }
public int RuleIndex { get; init; }
public string RuleName { get; init; }
public TResult Value { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationChooserMatch<TResult> left, AnimationChooserMatch<TResult> right)
public static bool operator ==(AnimationChooserMatch<TResult> left, AnimationChooserMatch<TResult> right)
```
