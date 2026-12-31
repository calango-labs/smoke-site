---
title: "ObservationMemory"
description: "Opt-in, per-observer, fixed-capacity memory storing the last actually observed information per (SourceId, Category)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/ObservationMemory.cs)

Opt-in, per-observer, fixed-capacity memory storing the last actually observed information per `(SourceId, Category)`. Uses [`SimulationTime`](/reference/smoke-core/simulationtime/) so observation age reflects the exact observed instant independently of observer update cadence. Zero steady-state allocations; deterministic eviction tie-breaking.

```csharp
public sealed class ObservationMemory
```

## Constructors

```csharp
public ObservationMemory(int capacity)
```

## Properties

```csharp
public int Capacity { get; }
public int Count { get; }
```

## Methods

### PruneExpired(SimulationTime)

```csharp
public int PruneExpired(SimulationTime currentTime)
```

Removes all expired entries as of `currentTime`.

### TryRecord(in ObservationMemoryEntry, SimulationTime)

```csharp
public bool TryRecord(in ObservationMemoryEntry observation, SimulationTime currentTime)
```

Records an observation for `(SourceId, Category)`. Rejects already-expired observations and delayed observations older than the currently stored observation for the same `(SourceId, Category)`. When full, prunes expired entries first and otherwise evicts the oldest entry (tie-breaking deterministically by lowest `SourceId`, then lowest `Category`).

### TryGet(ulong, int, SimulationTime, out ObservationMemoryEntry)

```csharp
public bool TryGet(ulong sourceId, int category, SimulationTime currentTime, out ObservationMemoryEntry entry)
```

Looks up a non-expired observation for `(sourceId, category)` at `currentTime`.

### ForgetSource(ulong)

```csharp
public int ForgetSource(ulong sourceId)
```

Removes all observations associated with `sourceId`.

### CopyActiveEntries(SimulationTime, Span&lt;ObservationMemoryEntry>)

```csharp
public int CopyActiveEntries(SimulationTime currentTime, Span<ObservationMemoryEntry> destination)
```

Copies all non-expired entries at `currentTime` into `destination`.

### Restore(ReadOnlySpan&lt;ObservationMemoryEntry>, SimulationTime)

```csharp
public void Restore(ReadOnlySpan<ObservationMemoryEntry> entries, SimulationTime currentTime)
```

Clears and restores observations from persisted entries, pruning any already expired at `currentTime`.

### TryReceiveShared(in ObservationMemoryEntry, SimulationTime, float, out ObservationMemoryEntry)

```csharp
public bool TryReceiveShared(in ObservationMemoryEntry sharedObservation, SimulationTime currentTime, float confidenceMultiplier, out ObservationMemoryEntry recorded)
```

Records an observation shared from another observer while preserving its original [`ObservationMemoryEntry.ObservedAt`](/reference/smoke-perception/observationmemoryentry/) and [`ObservationMemoryEntry.ExpiresAt`](/reference/smoke-perception/observationmemoryentry/) timestamps (never refreshing age or lifetime) and attenuating [`ObservationMemoryEntry.Strength`](/reference/smoke-perception/observationmemoryentry/) by `confidenceMultiplier` in `(0, 1)` to naturally prevent circular re-sharing loops.

### TryShareObservation(ObservationMemory, ObservationMemory, ulong, int, SimulationTime, float, out ObservationMemoryEntry)

```csharp
public static bool TryShareObservation(ObservationMemory sender, ObservationMemory receiver, ulong sourceId, int category, SimulationTime currentTime, float confidenceMultiplier, out ObservationMemoryEntry received)
```

Explicitly shares a single non-expired observation for `(sourceId, category)` from `sender` to `receiver` with consumer-defined confidence attenuation.

Signatures without a description:

```csharp
public void Clear()
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`ObservationMemoryEntry`](/reference/smoke-perception/observationmemoryentry/)
