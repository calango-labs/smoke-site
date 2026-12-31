---
title: "AnimationChooser<TContext, TResult>"
description: "Declarative, statically typed, zero-allocation chooser table inspired by Unreal Engine 5 Chooser Tables."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationChooser.cs)

Declarative, statically typed, zero-allocation chooser table inspired by Unreal Engine 5 Chooser Tables. Compiles rules sorted by descending priority at construction and reports the exact winning rule for diagnostics.

```csharp
public sealed class AnimationChooser<TContext, TResult>
```

## Constructors

```csharp
public AnimationChooser(ReadOnlySpan<AnimationChooserRule<TContext, TResult>> rules, TResult defaultValue, string defaultRuleName = "Default")
```

## Properties

```csharp
public int RuleCount { get; }
public ReadOnlySpan<AnimationChooserRule<TContext, TResult>> Rules { get; }
```

## Methods

### Evaluate(TContext)

```csharp
public AnimationChooserMatch<TResult> Evaluate(TContext context)
```

Evaluates rules in priority order and returns the first match or the configured default. Zero allocations.
