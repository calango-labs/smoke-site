---
title: "ISaveParticipant"
description: "A gameplay subsystem or service that owns one independently versioned section inside a SaveArchiveBase."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/ModularSaveArchive.cs)

A gameplay subsystem or service that owns one independently versioned section inside a [`SaveArchiveBase`](/reference/smoke-persistence/savearchivebase/).

```csharp
public interface ISaveParticipant
```

## Properties

### SectionId

```csharp
string SectionId { get; }
```

Stable identifier used to match this section on load (e.g., "player.inventory", "world.chunks").

### SchemaVersion

```csharp
uint SchemaVersion { get; }
```

Schema version of this section's binary payload.

## Methods

```csharp
void WriteState(BinaryWriter writer)
void ReadState(BinaryReader reader, uint schemaVersion)
```
