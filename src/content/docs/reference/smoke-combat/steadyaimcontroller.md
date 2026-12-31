---
title: "SteadyAimController"
description: "Applies the supplied stabilization while the character can pay its stamina cost."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SteadyAimController.cs)

Applies the supplied stabilization while the character can pay its stamina cost.

```csharp
public struct SteadyAimController
```

## Properties

```csharp
public readonly bool IsActive { get; }
```

## Methods

```csharp
public SteadyAimState Step(bool requested, ref StaminaPool stamina, float drainPerSecond, float deltaSeconds, in SteadyAimState steady, in SteadyAimState relaxed)
```

## Related types

[`StaminaPool`](/reference/smoke-characters/staminapool/), [`SteadyAimState`](/reference/smoke-combat/steadyaimstate/)
