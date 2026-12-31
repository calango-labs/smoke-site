---
title: "RegionIntegritySet"
description: "Opt-in, allocation-free (after construction) container for consumer-defined per-region integrity, threshold transitions, depletion, and timed recovery."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/RegionIntegritySet.cs)

Opt-in, allocation-free (after construction) container for consumer-defined per-region integrity, threshold transitions, depletion, and timed recovery. Imposes no anatomy, no automatic link to global health, no damage multipliers, and no automatic death rules.

```csharp
public sealed class RegionIntegritySet
```

## Constructors

```csharp
public RegionIntegritySet(ReadOnlySpan<RegionIntegritySpec> specs)
```

## Properties

```csharp
public int RegionCount { get; }
```

## Methods

### TryApplyImpact(int, float, out RegionImpactDelta)

```csharp
public bool TryApplyImpact(int regionId, float amount, out RegionImpactDelta delta)
```

Applies `amount` of integrity loss to `regionId`. Returns `false` when the region does not exist, is disabled, or `amount` is non-finite or non-positive.

### TryRecover(int, float, out RegionRecoveryDelta)

```csharp
public bool TryRecover(int regionId, float amount, out RegionRecoveryDelta delta)
```

Applies an explicit recovery amount to `regionId`.

### StepRecovery(float)

```csharp
public void StepRecovery(float deltaSeconds)
```

Advances recovery delay timers and passive recovery for all enabled regions.

### TryGetIntegrity(int, out float, out float)

```csharp
public bool TryGetIntegrity(int regionId, out float current, out float max)
```

Reads current and maximum integrity for `regionId`.

### IsDepleted(int)

```csharp
public bool IsDepleted(int regionId)
```

Returns true if `regionId` exists and is currently depleted.

### SetEnabled(int, bool)

```csharp
public bool SetEnabled(int regionId, bool enabled)
```

Enables or disables a region without altering its stored integrity.

### SetMaxIntegrity(int, float, bool)

```csharp
public bool SetMaxIntegrity(int regionId, float maxIntegrity, bool scaleCurrent = false)
```

Updates the maximum integrity of `regionId`, optionally scaling its current value proportionally.

### ResetRegion(int)

```csharp
public bool ResetRegion(int regionId)
```

Resets a single region to its full maximum integrity and clears threshold/delay state.

### ResetAll()

```csharp
public void ResetAll()
```

Resets all regions to their full maximum integrity and clears threshold/delay state.

## Related types

[`RegionImpactDelta`](/reference/smoke-combat/regionimpactdelta/), [`RegionIntegritySpec`](/reference/smoke-combat/regionintegrityspec/), [`RegionRecoveryDelta`](/reference/smoke-combat/regionrecoverydelta/)
