---
title: Smoke.Persistence
description: "Public types in Smoke.Persistence: 12."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`BinaryCodec`](/reference/smoke-persistence/binarycodec/) (class): Factory and built-in codecs for IBinaryCodec&lt;T>.
- [`BinarySaveExtensions`](/reference/smoke-persistence/binarysaveextensions/) (class): Reusable binary serialization extensions for engine math primitives and bounded collection counts.
- [`DeltaSaveArchive`](/reference/smoke-persistence/deltasavearchive/) (class): Zstandard-compressed incremental save frame (SMKD v1) writing only dirty IDeltaSaveParticipant sections while safely skipping unknown sections on load.
- [`IBinaryCodec<T>`](/reference/smoke-persistence/ibinarycodec-1/) (interface): AOT-friendly binary serializer for caller-defined keys and payloads in portable persistence.
- [`IDeltaSaveParticipant`](/reference/smoke-persistence/ideltasaveparticipant/) (interface): A save participant capable of emitting and applying incremental delta payloads between full archive checkpoints.
- [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/) (interface): A gameplay subsystem or service that owns one independently versioned section inside a SaveArchiveBase.
- [`PoseTrack`](/reference/smoke-persistence/posetrack/) (class): An immutable recording of one body's pose and caller-defined float channels, made by PoseTrackRecorder or PoseTrack.Load.
- [`PoseTrackRecorder`](/reference/smoke-persistence/posetrackrecorder/) (class): Records one body's pose over fixed simulation steps into storage reserved up front, for time-trial ghosts and replays.
- [`RetainedSaveSections`](/reference/smoke-persistence/retainedsavesections/) (class): Opaque, immutable after publication.
- [`SaveArchiveBase`](/reference/smoke-persistence/savearchivebase/) (class): Extensible, section-framed binary save archive (EF Core provider style).
- [`SaveCoordinator<TSnapshot>`](/reference/smoke-persistence/savecoordinator-1/) (class): Coordinates ordered off-thread save writes to a single exclusively owned file path.
- [`SaveSession<TSnapshot>`](/reference/smoke-persistence/savesession-1/) (class): Manages ordered off-thread world save commits via SaveCoordinator&lt;TSnapshot> and asynchronous reloads after pending writes.
