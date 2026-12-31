---
title: "WorldSequenceRunner"
description: "Deterministic, bounded-work sequence runner driven by SimulationTime."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldSequenceRunner.cs)

Deterministic, bounded-work sequence runner driven by [`SimulationTime`](/reference/smoke-core/simulationtime/). Supports ordered actions, duration waits, signal waits, condition waits, reentrant signal queues, pause/resume, cancellation on scene unload, and checkpoint serialization.

```csharp
public sealed class WorldSequenceRunner : ISaveParticipant
```

## Constructors

```csharp
public WorldSequenceRunner(int sequenceCapacity = 32, int signalQueueCapacity = 64, int maxStepsPerTick = 64, string saveSectionId = "world.sequences")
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
public bool IsPaused { get; set; }
public int PendingSignalCount { get; }
public int LastTickExecutedSteps { get; }
public bool LastTickHitWorkBudget { get; }
```

## Methods

### TryEmitSignal(int)

```csharp
public bool TryEmitSignal(int signalId)
```

Enqueues a signal into the bounded FIFO queue. Returns false if the queue is full (never silently drops).

### Step(long, Action&lt;int>?, Func&lt;int, bool>?)

```csharp
public void Step(long deltaMicroseconds, Action<int>? invokeAction = null, Func<int, bool>? evaluateCondition = null)
```

Advances all running sequences by `deltaMicroseconds` in deterministic registration order, enforcing the configured per-tick step budget to prevent infinite instant chains. Zero allocations on the hot path.

Signatures without a description:

```csharp
public void Register(SequenceDefinition definition)
public SequenceRunState GetState(int sequenceId)
public bool IsConsumed(int sequenceId)
public bool TryStart(int sequenceId)
public bool Cancel(int sequenceId)
public int CancelByOwnerTag(int ownerTag)
public void WriteState(BinaryWriter writer)
public void ReadState(BinaryReader reader, uint schemaVersion)
```

## Related types

[`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/), [`SequenceDefinition`](/reference/smoke-world/sequencedefinition/), [`SequenceRunState`](/reference/smoke-world/sequencerunstate/)
