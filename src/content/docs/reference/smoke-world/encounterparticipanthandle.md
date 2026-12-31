---
title: "EncounterParticipantHandle"
description: "Generational handle identifying one active participant spawned by an EncounterDirector."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EncounterDirector.cs)

Generational handle identifying one active participant spawned by an [`EncounterDirector`](/reference/smoke-world/encounterdirector/).

```csharp
public readonly struct EncounterParticipantHandle : IEquatable<EncounterParticipantHandle>
```

## Constructors

### EncounterParticipantHandle(int, int, int, uint)

```csharp
public EncounterParticipantHandle(int EncounterId, int WaveIndex, int SlotIndex, uint Generation)
```

Generational handle identifying one active participant spawned by an [`EncounterDirector`](/reference/smoke-world/encounterdirector/).

## Properties

```csharp
public int EncounterId { get; init; }
public int WaveIndex { get; init; }
public int SlotIndex { get; init; }
public uint Generation { get; init; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(EncounterParticipantHandle left, EncounterParticipantHandle right)
public static bool operator ==(EncounterParticipantHandle left, EncounterParticipantHandle right)
```
