---
title: "IDeltaSaveParticipant"
description: "A save participant capable of emitting and applying incremental delta payloads between full archive checkpoints."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/DeltaSaveArchive.cs)

A save participant capable of emitting and applying incremental delta payloads between full archive checkpoints.

```csharp
public interface IDeltaSaveParticipant : ISaveParticipant
```

## Properties

### HasChangesSinceLastSave

```csharp
bool HasChangesSinceLastSave { get; }
```

True when state owned by this participant changed since the last base or delta commit.

## Methods

### MarkSaved()

```csharp
void MarkSaved()
```

Clears dirty tracking after a successful base or delta commit.

### WriteDeltaState(BinaryWriter)

```csharp
void WriteDeltaState(BinaryWriter writer)
```

Serializes only incremental changes since the last saved checkpoint.

### ReadDeltaState(BinaryReader, uint)

```csharp
void ReadDeltaState(BinaryReader reader, uint schemaVersion)
```

Applies incremental changes emitted by [`IDeltaSaveParticipant.WriteDeltaState`](/reference/smoke-persistence/ideltasaveparticipant/).

## Inherited members

- From [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/): `WriteState`, `ReadState`, `SectionId`, `SchemaVersion`
