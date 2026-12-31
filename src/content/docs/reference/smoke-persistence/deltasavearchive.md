---
title: "DeltaSaveArchive"
description: "Zstandard-compressed incremental save frame (SMKD v1) writing only dirty IDeltaSaveParticipant sections while safely skipping unknown sections on load."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/DeltaSaveArchive.cs)

Zstandard-compressed incremental save frame (`SMKD` v1) writing only dirty [`IDeltaSaveParticipant`](/reference/smoke-persistence/ideltasaveparticipant/) sections while safely skipping unknown sections on load.

```csharp
public sealed class DeltaSaveArchive
```

## Constructors

```csharp
public DeltaSaveArchive()
```

## Properties

```csharp
public int ParticipantCount { get; }
```

## Methods

### RegisterParticipant(IDeltaSaveParticipant)

```csharp
public void RegisterParticipant(IDeltaSaveParticipant participant)
```

Registers a delta-capable save participant. Throws on duplicate [`ISaveParticipant.SectionId`](/reference/smoke-persistence/isaveparticipant/).

### MarkAllSaved()

```csharp
public void MarkAllSaved()
```

Marks every registered participant clean.

### SaveDelta(Stream, long, long, bool)

```csharp
public int SaveDelta(Stream output, long baseSequence, long deltaSequence, bool markSavedOnSuccess = true)
```

Writes a compressed `SMKD` v1 frame containing only participants with [`IDeltaSaveParticipant.HasChangesSinceLastSave`](/reference/smoke-persistence/ideltasaveparticipant/) set.

### ApplyDelta(Stream, out long, out long)

```csharp
public int ApplyDelta(Stream input, out long baseSequence, out long deltaSequence)
```

Reads and applies a compressed `SMKD` v1 delta frame, returning the count of matched sections applied. Unknown section IDs are skipped deterministically by length prefix.

## Related types

[`IDeltaSaveParticipant`](/reference/smoke-persistence/ideltasaveparticipant/)
