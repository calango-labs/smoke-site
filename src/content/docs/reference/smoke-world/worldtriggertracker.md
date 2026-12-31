---
title: "WorldTriggerTracker"
description: "Allocation-free tracker for WorldVolume trigger volumes with Enter/Stay/Exit edge semantics, one-shot consumption, cooldowns in SimulationTime, optional conditions, and checkpoint serialization."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldSequenceRunner.cs)

Allocation-free tracker for [`WorldVolume`](/reference/smoke-world/worldvolume/) trigger volumes with Enter/Stay/Exit edge semantics, one-shot consumption, cooldowns in [`SimulationTime`](/reference/smoke-core/simulationtime/), optional conditions, and checkpoint serialization.

```csharp
public sealed class WorldTriggerTracker : ISaveParticipant
```

## Constructors

```csharp
public WorldTriggerTracker(int capacity, string saveSectionId = "world.triggers")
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
public int Count { get; }
```

## Methods

### Evaluate(Vector3, SimulationTime, Func&lt;int, bool>?, GameEventBus?, Action&lt;TriggerVolumeEvent>?)

```csharp
public int Evaluate(Vector3 probePosition, SimulationTime now, Func<int, bool>? evaluateCondition = null, GameEventBus? eventBus = null, Action<TriggerVolumeEvent>? onEdge = null)
```

Evaluates all registered volumes against `probePosition` at `now`. Zero allocations on the hot path.

Signatures without a description:

```csharp
public void Register(in TriggerVolumeDefinition definition)
public bool IsConsumed(int triggerId)
public bool IsInside(int triggerId)
public void Rearm(int triggerId)
public void ClearByOwnerTag(int ownerTag)
public void WriteState(BinaryWriter writer)
public void ReadState(BinaryReader reader, uint schemaVersion)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`GameEventBus`](/reference/smoke-hosting/gameeventbus/), [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/), [`TriggerVolumeDefinition`](/reference/smoke-world/triggervolumedefinition/), [`TriggerVolumeEvent`](/reference/smoke-world/triggervolumeevent/)
