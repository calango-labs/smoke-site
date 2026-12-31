---
title: "RegionRecoveryDelta"
description: "Exact state transition produced by recovering integrity on a region."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/RegionIntegritySet.cs)

Exact state transition produced by recovering integrity on a region.

```csharp
public readonly struct RegionRecoveryDelta : IEquatable<RegionRecoveryDelta>
```

## Constructors

### RegionRecoveryDelta(int, float, float, float, bool, bool)

```csharp
public RegionRecoveryDelta(int RegionId, float PreviousValue, float CurrentValue, float RecoveredAmount, bool ClearedThreshold, bool RecoveredFromDepletion)
```

Exact state transition produced by recovering integrity on a region.

## Properties

```csharp
public int RegionId { get; init; }
public float PreviousValue { get; init; }
public float CurrentValue { get; init; }
public float RecoveredAmount { get; init; }
public bool ClearedThreshold { get; init; }
public bool RecoveredFromDepletion { get; init; }
```

## Operators

```csharp
public static bool operator !=(RegionRecoveryDelta left, RegionRecoveryDelta right)
public static bool operator ==(RegionRecoveryDelta left, RegionRecoveryDelta right)
```
