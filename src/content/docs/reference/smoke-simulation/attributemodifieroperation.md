---
title: "AttributeModifierOperation"
description: "Operation kind applied to an attribute's base value."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Simulation/AttributeModifierSet.cs)

Operation kind applied to an attribute's base value.

```csharp
public enum AttributeModifierOperation : byte
```

## Values

- `Additive = 0`: Added directly to the base value before scaling.
- `AdditivePercent = 1`: Summed with other additive percentages and applied as `(1 + sum)`.
- `Multiplicative = 2`: Multiplied into the running value after additive and additive-percent stages.
