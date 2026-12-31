---
title: "CheckpointCoordinator"
description: "Composes SaveArchiveBase and ISaveParticipant for transactional, version-validated checkpoints in memory or through SaveSession<TSnapshot>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/CheckpointCoordinator.cs)

Composes [`SaveArchiveBase`](/reference/smoke-persistence/savearchivebase/) and [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/) for transactional, version-validated checkpoints in memory or through [`SaveSession<TSnapshot>`](/reference/smoke-persistence/savesession-1/). Validates format version, integrity, capability bits, and stage/entry IDs before mutating live state, and rolls back all participants if any late participant fails during restore.

```csharp
public sealed class CheckpointCoordinator
```

## Constructors

```csharp
public CheckpointCoordinator(StageCatalog catalog, string initialStageId, string initialEntryId, ulong supportedCapabilities = 0)
```

## Fields

```csharp
public const uint CurrentCheckpointFormatVersion = 1
```

## Properties

```csharp
public string StageId { get; }
public string EntryId { get; }
public long SimulationStep { get; }
public ulong SupportedCapabilities { get; }
public IReadOnlyCollection<string> Flags { get; }
public IReadOnlyDictionary<string, int> Progress { get; }
```

## Methods

### CaptureBytes(StageTransitionCoordinator?, CheckpointTransitionPolicy, ulong)

```csharp
public byte[] CaptureBytes(StageTransitionCoordinator? transitionCoordinator = null, CheckpointTransitionPolicy transitionPolicy = CheckpointTransitionPolicy.RejectDuringTransition, ulong requiredCapabilities = 0)
```

Captures an immutable in-memory checkpoint archive (Zstandard-compressed with checksum).

### RestoreBytes(ReadOnlySpan&lt;byte>)

```csharp
public CheckpointHeader RestoreBytes(ReadOnlySpan<byte> checkpointBytes)
```

Validates and restores a checkpoint atomically. If archive integrity, version, capabilities, stage/entry catalog validation, or any participant fails, all state is rolled back to the exact pre-restore snapshot.

Signatures without a description:

```csharp
public void RegisterParticipant(ISaveParticipant participant)
public void SetLocation(string stageId, string entryId, long simulationStep)
public bool HasFlag(string flag)
public void SetFlag(string flag)
public bool ClearFlag(string flag)
public int GetProgress(string key)
public void SetProgress(string key, int value)
```

## Related types

[`StageCatalog`](/reference/smoke-hosting/stagecatalog/), [`StageTransitionCoordinator`](/reference/smoke-hosting/stagetransitioncoordinator/), [`CheckpointHeader`](/reference/smoke-persistence/checkpointheader/), [`CheckpointTransitionPolicy`](/reference/smoke-persistence/checkpointtransitionpolicy/), [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/)
