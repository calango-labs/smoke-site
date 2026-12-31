---
title: "RegionalDeltaSaveStore<TRegionKey, TEntityPayload, TEventPayload>"
description: "Crash-safe, versioned regional incremental persistence store."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/RegionalDeltaSaveStore.cs)

Crash-safe, versioned regional incremental persistence store. Writes only modified region blobs (`.smkr`) using generation-stamped files and publishes global state (timeline, scheduler, tombstones, next sequential ID, and region table) atomically through a single manifest (`manifest.smkm`) with automatic backup recovery (`manifest.smkm.bak`).

```csharp
public sealed class RegionalDeltaSaveStore<TRegionKey, TEntityPayload, TEventPayload> where TRegionKey : notnull
```

## Constructors

```csharp
public RegionalDeltaSaveStore(string directoryPath, IBinaryCodec<TRegionKey> regionKeyCodec, IBinaryCodec<TEntityPayload> entityPayloadCodec, IBinaryCodec<TEventPayload> eventPayloadCodec, IEqualityComparer<TRegionKey>? regionKeyComparer = null, bool compressWithZstandard = true, Func<string, ReadOnlyMemory<byte>, CancellationToken, Task>? atomicWriteAsync = null)
```

## Fields

```csharp
public const uint ManifestFormatVersion = 1
public const uint RegionFormatVersion = 1
```

## Properties

```csharp
public string DirectoryPath { get; }
public string ManifestPath { get; }
public string BackupManifestPath { get; }
public string RegionsDirectoryPath { get; }
public bool HasCommittedSave { get; }
```

## Methods

### CommitAsync(RegionalDeltaSnapshot&lt;TRegionKey, TEntityPayload, TEventPayload>, CancellationToken)

```csharp
public Task<RegionalSaveCommitResult<TRegionKey>> CommitAsync(RegionalDeltaSnapshot<TRegionKey, TEntityPayload, TEventPayload> snapshot, CancellationToken cancellationToken = default)
```

Commits `snapshot` incrementally: writes only dirty region blobs to new generation-stamped files, preserves untouched region files on disk, updates the backup manifest, and atomically publishes the new manifest so cross-region transfers are all-or-nothing.

### LoadInto(PersistentEntityRegistry&lt;TRegionKey>, SimulationTimeline, SimulationEventScheduler&lt;TEventPayload>, RegionalDeltaTracker&lt;TRegionKey>?, Action&lt;PersistentEntityId, TEntityPayload>)

```csharp
public RegionalSaveLoadResult<TRegionKey> LoadInto(PersistentEntityRegistry<TRegionKey> registry, SimulationTimeline timeline, SimulationEventScheduler<TEventPayload> scheduler, RegionalDeltaTracker<TRegionKey>? tracker, Action<PersistentEntityId, TEntityPayload> applyEntityPayload)
```

Validates and loads the latest intact commit into `registry`, `timeline`, `scheduler`, and optional `tracker`. Automatically recovers from `manifest.smkm.bak` if the primary manifest or any of its referenced region files was truncated or corrupted. Never partially mutates live state on failure.

### TryLoadInto(PersistentEntityRegistry&lt;TRegionKey>, SimulationTimeline, SimulationEventScheduler&lt;TEventPayload>, RegionalDeltaTracker&lt;TRegionKey>?, Action&lt;PersistentEntityId, TEntityPayload>)

```csharp
public RegionalSaveLoadResult<TRegionKey>? TryLoadInto(PersistentEntityRegistry<TRegionKey> registry, SimulationTimeline timeline, SimulationEventScheduler<TEventPayload> scheduler, RegionalDeltaTracker<TRegionKey>? tracker, Action<PersistentEntityId, TEntityPayload> applyEntityPayload)
```

Attempts to load a committed save if present. Returns `null` only when neither `manifest.smkm` nor `manifest.smkm.bak` exists.

### TryGetCommittedRegionFilePath(TRegionKey)

```csharp
public string? TryGetCommittedRegionFilePath(TRegionKey region)
```

Returns the currently committed region file path on disk for `region`, or `null` if the region has no committed blob. Useful for diagnostics and verification.

## Related types

[`SimulationTimeline`](/reference/smoke-core/simulationtimeline/), [`PersistentEntityId`](/reference/smoke-world/persistententityid/)
