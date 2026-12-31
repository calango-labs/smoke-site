---
title: "SteadyAimController"
description: "Applies the supplied stabilization while the character can pay its stamina cost."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Combat/SteadyAimController.cs)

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
