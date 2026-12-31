---
title: "FirearmCycle"
description: "Magazine, condition and timed actions for a weapon with a finite ammunition supply."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/FirearmCycle.cs)

Magazine, condition and timed actions for a weapon with a finite ammunition supply.

```csharp
public struct FirearmCycle
```

## Constructors

### FirearmCycle(byte, byte, float, bool, float, float, uint)

```csharp
public FirearmCycle(byte capacity, byte rounds, float condition, bool jammed = false, float reloadSeconds = 0, float clearJamSeconds = 0, uint attempts = 0)
```

Magazine, condition and timed actions for a weapon with a finite ammunition supply.

## Fields

```csharp
public readonly byte Capacity
```

## Properties

```csharp
public readonly byte Rounds { get; }
public readonly float Condition { get; }
public readonly bool IsJammed { get; }
public readonly float ReloadSeconds { get; }
public readonly float ClearJamSeconds { get; }
public readonly uint Attempts { get; }
public readonly bool IsBusy { get; }
public readonly bool IsShellByShellReload { get; }
```

## Methods

### Step(float)

```csharp
public int Step(float seconds)
```

Returns the number of rounds requested from external storage when a reload (or shell) completes.

### TryCancelReload()

```csharp
public bool TryCancelReload()
```

Interrupts a shell-by-shell reload early when at least one shell is chambered.

Signatures without a description:

```csharp
public bool TryStartReload(float duration, int availableRounds, bool shellByShell = false)
public bool TryStartClearingJam(float duration)
public void Load(int suppliedRounds)
public void Load(int suppliedRounds, int remainingReserveAfterLoad)
public DischargeResult TryDischarge(float wear, bool jamOnAttempt)
public void Repair(float amount)
```

## Related types

[`DischargeResult`](/reference/smoke-combat/dischargeresult/)
