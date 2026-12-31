---
title: "DiscreteInputValue"
description: "Moves a configurable input setting through sorted values."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/DiscreteInputValue.cs)

Moves a configurable input setting through sorted values.

```csharp
public static class DiscreteInputValue
```

## Methods

```csharp
public static float Step(ReadOnlySpan<float> steps, float current, int direction, float defaultValue, float tolerance)
```
