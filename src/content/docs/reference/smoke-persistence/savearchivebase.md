---
title: "SaveArchiveBase"
description: "Extensible, section-framed binary save archive (EF Core provider style)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/ModularSaveArchive.cs)

Extensible, section-framed binary save archive (EF Core provider style). Each [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/) writes and reads its own length-prefixed, versioned section so adding, removing, or replacing subsystems never corrupts unrelated save data. Archive v2 compresses the payload stream with .NET 11 native Zstandard (`ZstandardStream`); v1 uncompressed archives remain supported on load.

```csharp
public class SaveArchiveBase
```

## Constructors

```csharp
public SaveArchiveBase()
```

## Fields

```csharp
public const uint UncompressedArchiveVersion = 1
public const uint CompressedArchiveVersion = 2
```

## Properties

### CompressWithZstandard

```csharp
public bool CompressWithZstandard { get; init; }
```

When `true` (default), [`SaveArchiveBase.Save`](/reference/smoke-persistence/savearchivebase/) writes archive v2 with .NET 11 native Zstandard compression and a frame checksum. Set to `false` to emit legacy v1 uncompressed archives.

Signatures without a description:

```csharp
public RetainedSaveSections? RetainedSections { get; }
protected virtual uint ArchiveVersion { get; }
public int ParticipantCount { get; }
```

## Methods

### RegisterParticipant(ISaveParticipant)

```csharp
public void RegisterParticipant(ISaveParticipant participant)
```

Registers a save participant. Throws if another participant already owns the same [`ISaveParticipant.SectionId`](/reference/smoke-persistence/isaveparticipant/).

### ReplaceParticipant(ISaveParticipant)

```csharp
public void ReplaceParticipant(ISaveParticipant participant)
```

Replaces an existing participant with the same [`ISaveParticipant.SectionId`](/reference/smoke-persistence/isaveparticipant/), or registers it if absent.

### CaptureParticipantsExcept(ISaveParticipant)

```csharp
protected void CaptureParticipantsExcept(ISaveParticipant snapshot)
```

Detach live participants for a write-only archive before queuing background work.

Signatures without a description:

```csharp
public void RestoreRetainedSections(RetainedSaveSections? sections)
protected virtual bool IsCompressedArchiveVersion(uint version)
public byte[] SaveToBytes()
public void Save(Stream destination)
public Task SaveAtomicAsync(string path, CancellationToken cancellationToken = default)
public void LoadFromBytes(ReadOnlySpan<byte> data)
public void Load(Stream source)
protected virtual void OnBeforeSave(BinaryWriter writer)
protected virtual void OnAfterSave()
protected virtual void OnBeforeLoad(BinaryReader reader, uint archiveVersion)
protected virtual void OnUnknownSection(string sectionId, uint sectionVersion, ReadOnlySpan<byte> payload)
protected virtual void OnAfterLoad()
```

## Related types

[`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/), [`RetainedSaveSections`](/reference/smoke-persistence/retainedsavesections/)
