---
title: "RegionImpactDelta"
description: "Exact state transition produced by applying an impact to a region."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/RegionIntegritySet.cs)

Exact state transition produced by applying an impact to a region.

```csharp
public readonly struct RegionImpactDelta : IEquatable<RegionImpactDelta>
```

## Constructors

### RegionImpactDelta(int, float, float, float, bool, bool, bool)

```csharp
public RegionImpactDelta(int RegionId, float PreviousValue, float CurrentValue, float AppliedAmount, bool CrossedThreshold, bool BecameDepleted, bool IsDepleted)
```

Exact state transition produced by applying an impact to a region.

## Properties

```csharp
public int RegionId { get; init; }
public float PreviousValue { get; init; }
public float CurrentValue { get; init; }
public float AppliedAmount { get; init; }
public bool CrossedThreshold { get; init; }
public bool BecameDepleted { get; init; }
public bool IsDepleted { get; init; }
```

## Operators

```csharp
public static bool operator !=(RegionImpactDelta left, RegionImpactDelta right)
public static bool operator ==(RegionImpactDelta left, RegionImpactDelta right)
```
