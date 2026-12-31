---
title: "EncounterWaveDefinition"
description: "Immutable definition of one encounter wave."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EncounterDirector.cs)

Immutable definition of one encounter wave.

```csharp
public readonly struct EncounterWaveDefinition : IEquatable<EncounterWaveDefinition>
```

## Constructors

### EncounterWaveDefinition(int, int, int, long, int)

```csharp
public EncounterWaveDefinition(int WaveId, int TotalToSpawn, int MaxConcurrentActive, long DelayMicroseconds = 0, int RequiredConditionId = 0)
```

Immutable definition of one encounter wave.

## Properties

```csharp
public int WaveId { get; init; }
public int TotalToSpawn { get; init; }
public int MaxConcurrentActive { get; init; }
public long DelayMicroseconds { get; init; }
public int RequiredConditionId { get; init; }
```

## Operators

```csharp
public static bool operator !=(EncounterWaveDefinition left, EncounterWaveDefinition right)
public static bool operator ==(EncounterWaveDefinition left, EncounterWaveDefinition right)
```
