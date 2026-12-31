---
title: "AttackTiming"
description: "Tracks the anticipation and recovery phases of an attack."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/AttackTiming.cs)

Tracks the anticipation and recovery phases of an attack.

```csharp
public struct AttackTiming
```

## Properties

```csharp
public readonly bool IsPreparing { get; }
public readonly bool IsRecovering { get; }
```

## Methods

```csharp
public void Begin(float seconds)
public bool AdvanceWindup(float seconds)
public void Recover(float seconds)
public void AdvanceRecovery(float seconds)
public bool Interrupt(float deltaSeconds, float interruptedRecoverySeconds)
```
