---
title: "EncounterDefinition"
description: "Immutable definition of an encounter composed of ordered waves."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EncounterDirector.cs)

Immutable definition of an encounter composed of ordered waves.

```csharp
public sealed class EncounterDefinition
```

## Constructors

```csharp
public EncounterDefinition(int encounterId, ReadOnlySpan<EncounterWaveDefinition> waves, int ownerTag = 0)
```

## Properties

```csharp
public int EncounterId { get; }
public int OwnerTag { get; }
public EncounterWaveDefinition[] Waves { get; }
```

## Related types

[`EncounterWaveDefinition`](/reference/smoke-world/encounterwavedefinition/)
