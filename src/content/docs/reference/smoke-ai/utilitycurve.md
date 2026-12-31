---
title: "UtilityCurve"
description: "Standard response curves mapping normalized [0, 1] inputs to [0, 1] utility scores."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/UtilitySelector.cs)

Standard response curves mapping normalized \[0, 1\] inputs to \[0, 1\] utility scores.

```csharp
public enum UtilityCurve : byte
```

## Values

- `Linear = 0`
- `Quadratic = 1`
- `InverseLinear = 2`
- `Logistic = 3`
- `Step = 4`
