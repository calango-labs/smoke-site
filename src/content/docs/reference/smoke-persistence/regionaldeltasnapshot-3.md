---
title: "RegionalDeltaSnapshot<TRegionKey, TEntityPayload, TEventPayload>"
description: "Immutable point-in-time incremental save snapshot suitable for off-thread serialization and SaveSession<TSnapshot> queuing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/RegionalDeltaTracker.cs)

Immutable point-in-time incremental save snapshot suitable for off-thread serialization and [`SaveSession<TSnapshot>`](/reference/smoke-persistence/savesession-1/) queuing.

```csharp
public sealed class RegionalDeltaSnapshot<TRegionKey, TEntityPayload, TEventPayload> where TRegionKey : notnull
```

## Constructors

```csharp
public RegionalDeltaSnapshot(ulong snapshotVersion, ulong globalVersion, SimulationTimelineSnapshot timeline, SimulationEventSchedulerSnapshot<TEventPayload> events, ulong nextSequentialId, PersistentEntityId[] permanentlyRemovedIds, RegionalDeltaRegionSnapshot<TRegionKey, TEntityPayload>[] dirtyRegions)
```

## Properties

```csharp
public ulong SnapshotVersion { get; }
public ulong GlobalVersion { get; }
public SimulationTimelineSnapshot Timeline { get; }
public SimulationEventSchedulerSnapshot<TEventPayload> Events { get; }
public ulong NextSequentialId { get; }
public PersistentEntityId[] PermanentlyRemovedIds { get; }
public RegionalDeltaRegionSnapshot<TRegionKey, TEntityPayload>[] DirtyRegions { get; }
```

## Related types

[`SimulationTimelineSnapshot`](/reference/smoke-core/simulationtimelinesnapshot/), [`PersistentEntityId`](/reference/smoke-world/persistententityid/)
