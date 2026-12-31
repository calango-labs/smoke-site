---
title: "EncounterDirector"
description: "Opt-in, domain-agnostic encounter and wave coordinator."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EncounterDirector.cs)

Opt-in, domain-agnostic encounter and wave coordinator. Manages wave activation, delays, condition gates, concurrent spawn caps, generational participant handles, cancellation, unload cleanup, and mid-wave checkpoint serialization without coding AI, species, or rewards.

```csharp
public sealed class EncounterDirector : ISaveParticipant
```

## Constructors

```csharp
public EncounterDirector(EncounterDefinition definition, int maxSlots = 64, string saveSectionId = "world.encounter")
```

## Properties

### SectionId

```csharp
public string SectionId { get; }
```

Stable identifier used to match this section on load (e.g., "player.inventory", "world.chunks").

### SchemaVersion

```csharp
public uint SchemaVersion { get; }
```

Schema version of this section's binary payload.

Signatures without a description:

```csharp
public EncounterDefinition Definition { get; }
public EncounterState State { get; }
public int CurrentWaveIndex { get; }
public int ActiveParticipantCount { get; }
public int SpawnedInCurrentWave { get; }
public int CompletedInCurrentWave { get; }
public int CompletionEmissionCount { get; }
```

## Methods

### Step(long, EncounterSpawnCallback, Func&lt;int, bool>?, Action&lt;int>?, Action&lt;int>?)

```csharp
public void Step(long deltaMicroseconds, EncounterSpawnCallback trySpawn, Func<int, bool>? evaluateCondition = null, Action<int>? onWaveStarted = null, Action<int>? onEncounterCompleted = null)
```

Advances the encounter by `deltaMicroseconds`. Does zero work when the encounter is not [`EncounterState.Running`](/reference/smoke-world/encounterstate/).

### NotifyParticipantExited(EncounterParticipantHandle, Action&lt;int>?)

```csharp
public bool NotifyParticipantExited(EncounterParticipantHandle handle, Action<int>? onEncounterCompleted = null)
```

Reports that a participant exited/was defeated. Rejects stale handles from previous waves, cancelled encounters, or duplicate exit notifications.

### Cancel(EncounterDespawnCallback?)

```csharp
public void Cancel(EncounterDespawnCallback? despawn = null)
```

Cancels the encounter and despawns all currently active participants via `despawn`.

### CopyActiveHandles(Span&lt;EncounterParticipantHandle>)

```csharp
public int CopyActiveHandles(Span<EncounterParticipantHandle> destination)
```

Copies currently active participant handles into `destination` for checkpoint synchronization.

Signatures without a description:

```csharp
public bool TryStart()
public bool CancelIfOwnerTagMatches(int ownerTag, EncounterDespawnCallback? despawn = null)
public void WriteState(BinaryWriter writer)
public void ReadState(BinaryReader reader, uint schemaVersion)
```

## Related types

[`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/), [`EncounterDefinition`](/reference/smoke-world/encounterdefinition/), [`EncounterDespawnCallback`](/reference/smoke-world/encounterdespawncallback/), [`EncounterParticipantHandle`](/reference/smoke-world/encounterparticipanthandle/), [`EncounterSpawnCallback`](/reference/smoke-world/encounterspawncallback/), [`EncounterState`](/reference/smoke-world/encounterstate/)
