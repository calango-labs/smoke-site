---
title: Smoke.Persistence
description: "Public types in Smoke.Persistence: 19."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`BinaryCodec`](/reference/smoke-persistence/binarycodec/) (class): Factory and built-in codecs for IBinaryCodec&lt;T>.
- [`BinarySaveExtensions`](/reference/smoke-persistence/binarysaveextensions/) (class): Reusable binary serialization extensions for engine math primitives and bounded collection counts.
- [`CheckpointCoordinator`](/reference/smoke-persistence/checkpointcoordinator/) (class): Composes SaveArchiveBase and ISaveParticipant for transactional, version-validated checkpoints in memory or through SaveSession&lt;TSnapshot>.
- [`CheckpointHeader`](/reference/smoke-persistence/checkpointheader/) (struct): Header metadata captured inside a checkpoint archive.
- [`CheckpointTransitionPolicy`](/reference/smoke-persistence/checkpointtransitionpolicy/) (enum): Policy when a checkpoint capture is requested while a stage transition is in progress.
- [`DeltaSaveArchive`](/reference/smoke-persistence/deltasavearchive/) (class): Zstandard-compressed incremental save frame (SMKD v1) writing only dirty IDeltaSaveParticipant sections while safely skipping unknown sections on load.
- [`IBinaryCodec<T>`](/reference/smoke-persistence/ibinarycodec-1/) (interface): AOT-friendly binary serializer for caller-defined keys and payloads in portable persistence.
- [`IDeltaSaveParticipant`](/reference/smoke-persistence/ideltasaveparticipant/) (interface): A save participant capable of emitting and applying incremental delta payloads between full archive checkpoints.
- [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/) (interface): A gameplay subsystem or service that owns one independently versioned section inside a SaveArchiveBase.
- [`PersistedEntityRecord<TRegionKey, TEntityPayload>`](/reference/smoke-persistence/persistedentityrecord-2/) (struct): Durable serialized representation of a logical entity without temporary SlotHandle or scene object references.
- [`RegionalDeltaRegionSnapshot<TRegionKey, TEntityPayload>`](/reference/smoke-persistence/regionaldeltaregionsnapshot-2/) (class): Immutable regional delta payload captured at a specific change version.
- [`RegionalDeltaSaveStore<TRegionKey, TEntityPayload, TEventPayload>`](/reference/smoke-persistence/regionaldeltasavestore-3/) (class): Crash-safe, versioned regional incremental persistence store.
- [`RegionalDeltaSnapshot<TRegionKey, TEntityPayload, TEventPayload>`](/reference/smoke-persistence/regionaldeltasnapshot-3/) (class): Immutable point-in-time incremental save snapshot suitable for off-thread serialization and SaveSession&lt;TSnapshot> queuing.
- [`RegionalDeltaTracker<TRegionKey>`](/reference/smoke-persistence/regionaldeltatracker-1/) (class): Tracks per-region and global dirty versions, origin-object removals, and cross-region departures on the simulation thread so incremental saves write only modified regions and an earlier capture commit never clears mutations made after capture.
- [`RegionalSaveCommitResult<TRegionKey>`](/reference/smoke-persistence/regionalsavecommitresult-1/) (class): Summary returned after committing a RegionalDeltaSnapshot&lt;TRegionKey, TEntityPayload, TEventPayload>.
- [`RegionalSaveLoadResult<TRegionKey>`](/reference/smoke-persistence/regionalsaveloadresult-1/) (class): Summary returned after loading a regional delta save into live simulation state.
- [`RetainedSaveSections`](/reference/smoke-persistence/retainedsavesections/) (class): Opaque, immutable after publication.
- [`SaveArchiveBase`](/reference/smoke-persistence/savearchivebase/) (class): Extensible, section-framed binary save archive (EF Core provider style).
- [`SaveSession<TSnapshot>`](/reference/smoke-persistence/savesession-1/) (class): Manages ordered off-thread world save commits via SaveCoordinator&lt;TSnapshot> and asynchronous reloads after pending writes.
