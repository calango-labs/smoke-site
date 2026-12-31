---
title: "RegionalDeltaTracker<TRegionKey>"
description: "Tracks per-region and global dirty versions, origin-object removals, and cross-region departures on the simulation thread so incremental saves write only modified regions and an earlier capture commit never clears mutations made after capture."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/RegionalDeltaTracker.cs)

Tracks per-region and global dirty versions, origin-object removals, and cross-region departures on the simulation thread so incremental saves write only modified regions and an earlier capture commit never clears mutations made after capture.

```csharp
public sealed class RegionalDeltaTracker<TRegionKey> where TRegionKey : notnull
```

## Constructors

```csharp
public RegionalDeltaTracker(IEqualityComparer<TRegionKey>? regionComparer = null)
```

## Properties

```csharp
public ulong CurrentChangeVersion { get; }
public bool IsGlobalDirty { get; }
public int DirtyRegionCount { get; }
public bool HasDirtyRegions { get; }
public bool HasPendingChanges { get; }
```

## Methods

### RecordTransfer(PersistentEntityId, TRegionKey, TRegionKey, TRegionKey)

```csharp
public void RecordTransfer(PersistentEntityId id, TRegionKey originRegion, TRegionKey fromRegion, TRegionKey toRegion)
```

Records an entity transfer from `fromRegion` to `toRegion`, dirtying both regions and maintaining origin-region departure tracking so the origin region never duplicates migrated entities on reload.

### RecordPermanentRemoval(PersistentEntityId, TRegionKey, TRegionKey)

```csharp
public void RecordPermanentRemoval(PersistentEntityId id, TRegionKey originRegion, TRegionKey currentRegion)
```

Records permanent removal of an entity that was owned by `currentRegion` and originated in `originRegion`, dirtying both affected regions and global state.

### RecordOriginObjectRemoval(PersistentEntityId, TRegionKey)

```csharp
public void RecordOriginObjectRemoval(PersistentEntityId id, TRegionKey originRegion)
```

Records permanent removal of an unloaded authored/origin object belonging to `originRegion`.

### IsOriginEntitySuppressed(TRegionKey, PersistentEntityId)

```csharp
public bool IsOriginEntitySuppressed(TRegionKey originRegion, PersistentEntityId id)
```

Returns `true` when an authored origin object of `originRegion` must not be spawned from static region data because it was either permanently removed or transferred to another region.

### CaptureSnapshot&lt;TEntityPayload, TEventPayload>(PersistentEntityRegistry&lt;TRegionKey>, SimulationTimeline, SimulationEventScheduler&lt;TEventPayload>, Func&lt;PersistentEntityId, TEntityPayload>)

```csharp
public RegionalDeltaSnapshot<TRegionKey, TEntityPayload, TEventPayload> CaptureSnapshot<TEntityPayload, TEventPayload>(PersistentEntityRegistry<TRegionKey> registry, SimulationTimeline timeline, SimulationEventScheduler<TEventPayload> scheduler, Func<PersistentEntityId, TEntityPayload> readEntityPayload)
```

Captures an immutable incremental snapshot containing global simulation state (timeline, scheduler, sequential ID cursor, tombstones) and only the regions currently marked dirty. Must be called on the simulation thread owning `registry`, `timeline`, and `scheduler`.

### AcknowledgeCommitted&lt;TEntityPayload, TEventPayload>(RegionalDeltaSnapshot&lt;TRegionKey, TEntityPayload, TEventPayload>)

```csharp
public void AcknowledgeCommitted<TEntityPayload, TEventPayload>(RegionalDeltaSnapshot<TRegionKey, TEntityPayload, TEventPayload> snapshot)
```

Marks only the versions actually captured by `snapshot` as committed. Any mutation recorded after [`RegionalDeltaTracker.CaptureSnapshot`](/reference/smoke-persistence/regionaldeltatracker-1/) retains a higher version and stays dirty for the next save.

Signatures without a description:

```csharp
public bool IsRegionDirty(TRegionKey region)
public ulong MarkGlobalDirty()
public ulong MarkRegionDirty(TRegionKey region)
public bool IsOriginEntityRemoved(TRegionKey originRegion, PersistentEntityId id)
public bool IsOriginEntityTransferredOut(TRegionKey originRegion, PersistentEntityId id)
public int CopyRemovedOriginEntities(TRegionKey originRegion, Span<PersistentEntityId> destination)
public int CopyTransferredOutOriginEntities(TRegionKey originRegion, Span<PersistentEntityId> destination)
```

## Related types

[`SimulationTimeline`](/reference/smoke-core/simulationtimeline/), [`PersistentEntityId`](/reference/smoke-world/persistententityid/)
