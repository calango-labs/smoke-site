---
title: "RegionIntegritySpec"
description: "Consumer-defined specification for a single localized region's integrity or accumulation state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/RegionIntegritySet.cs)

Consumer-defined specification for a single localized region's integrity or accumulation state.

```csharp
public readonly struct RegionIntegritySpec : IEquatable<RegionIntegritySpec>
```

## Constructors

### RegionIntegritySpec(int, float, float, float, float, bool)

```csharp
public RegionIntegritySpec(int RegionId, float MaxIntegrity, float Threshold = 0, float RecoveryRatePerSecond = 0, float RecoveryDelaySeconds = 0, bool Enabled = true)
```

Consumer-defined specification for a single localized region's integrity or accumulation state.

## Properties

```csharp
public int RegionId { get; init; }
public float MaxIntegrity { get; init; }
public float Threshold { get; init; }
public float RecoveryRatePerSecond { get; init; }
public float RecoveryDelaySeconds { get; init; }
public bool Enabled { get; init; }
```

## Operators

```csharp
public static bool operator !=(RegionIntegritySpec left, RegionIntegritySpec right)
public static bool operator ==(RegionIntegritySpec left, RegionIntegritySpec right)
```
