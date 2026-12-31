---
title: "Vitality"
description: "Applies damage to a living health value and reports a newly depleted value."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/Vitality.cs)

Applies damage to a living health value and reports a newly depleted value.

```csharp
public static class Vitality
```

## Methods

```csharp
public static bool ApplyDamage(ref float health, float damage)
public static float ApplyRate(float value, float signedRate, float deltaSeconds, float maximum)
```
