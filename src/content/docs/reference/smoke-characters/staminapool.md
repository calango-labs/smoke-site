---
title: "StaminaPool"
description: "Allocation-free stamina budget with recovery delay and exhaustion hysteresis (remains exhausted until stamina recovers to at least the configured fraction of StaminaPool.Max)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/StaminaPool.cs)

Allocation-free stamina budget with recovery delay and exhaustion hysteresis (remains exhausted until stamina recovers to at least the configured fraction of [`StaminaPool.Max`](/reference/smoke-characters/staminapool/)).

```csharp
public struct StaminaPool
```

## Fields

```csharp
public const float ExhaustionRecoveryThreshold = 0.22
public const float DefaultRecoveryDelaySeconds = 0.65
```

## Properties

```csharp
public readonly float Current { get; }
public readonly float Max { get; }
public readonly bool Exhausted { get; }
public readonly float RecoveryDelayRemaining { get; }
public readonly float Normalized { get; }
```

## Methods

### Create(float, float, float, float)

```csharp
public static StaminaPool Create(float max = 100, float recoveryThreshold = 0.22, float consumptionScale = 1, float recoveryScale = 1)
```

Creates a full stamina pool with the given positive capacity.

### TryConsume(float, float)

```csharp
public bool TryConsume(float amount, float recoveryDelaySeconds = 0.65)
```

Attempts to spend an instantaneous stamina cost (e.g., vault, dodge, or heavy swing). Returns false when exhausted or below `amount`.

### Drain(float, float, float)

```csharp
public bool Drain(float ratePerSecond, float deltaSeconds, float recoveryDelaySeconds = 0.65)
```

Continuously drains stamina at `ratePerSecond` over `deltaSeconds`. Returns false once exhausted.

### Recover(float, float)

```csharp
public void Recover(float ratePerSecond, float deltaSeconds)
```

Ticks down the recovery delay and restores stamina up to [`StaminaPool.Max`](/reference/smoke-characters/staminapool/).
