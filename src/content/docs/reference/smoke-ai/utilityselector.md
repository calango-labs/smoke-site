---
title: "UtilitySelector"
description: "Zero-allocation curve evaluation and hysteresis-aware action selection for Utility AI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/UtilitySelector.cs)

Zero-allocation curve evaluation and hysteresis-aware action selection for Utility AI.

```csharp
public static class UtilitySelector
```

## Methods

### EvaluateCurve(float, UtilityCurve, float, float)

```csharp
public static float EvaluateCurve(float normalizedInput, UtilityCurve curve, float steepness = 1, float threshold = 0.5)
```

Evaluates a response curve over `normalizedInput` clamped to \[0, 1\].

### SelectBest(ReadOnlySpan&lt;UtilityOption>, int, float, float)

```csharp
public static int SelectBest(ReadOnlySpan<UtilityOption> options, int currentActionId = -1, float hysteresisBonus = 0.1, float minimumScore = 0)
```

Selects the highest-utility action meeting `minimumScore`, applying `hysteresisBonus` to `currentActionId` to prevent rapid oscillation. Returns `-1` if no option qualifies.

## Related types

[`UtilityCurve`](/reference/smoke-ai/utilitycurve/), [`UtilityOption`](/reference/smoke-ai/utilityoption/)
