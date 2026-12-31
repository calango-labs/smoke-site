---
title: "AnimationChooserRule<TContext, TResult>"
description: "One declarative rule inside AnimationChooser<TContext, TResult>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationChooser.cs)

One declarative rule inside [`AnimationChooser<TContext, TResult>`](/reference/smoke-animation/animationchooser-2/).

```csharp
public readonly struct AnimationChooserRule<TContext, TResult> : IEquatable<AnimationChooserRule<TContext, TResult>>
```

## Constructors

### AnimationChooserRule(string, Func&lt;TContext, bool>, TResult, int)

```csharp
public AnimationChooserRule(string Name, Func<TContext, bool> Predicate, TResult Value, int Priority = 0)
```

One declarative rule inside [`AnimationChooser<TContext, TResult>`](/reference/smoke-animation/animationchooser-2/).

## Properties

```csharp
public string Name { get; init; }
public Func<TContext, bool> Predicate { get; init; }
public TResult Value { get; init; }
public int Priority { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationChooserRule<TContext, TResult> left, AnimationChooserRule<TContext, TResult> right)
public static bool operator ==(AnimationChooserRule<TContext, TResult> left, AnimationChooserRule<TContext, TResult> right)
```
