---
title: "CheckpointHeader"
description: "Header metadata captured inside a checkpoint archive."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/CheckpointCoordinator.cs)

Header metadata captured inside a checkpoint archive.

```csharp
public readonly struct CheckpointHeader : IEquatable<CheckpointHeader>
```

## Constructors

### CheckpointHeader(uint, ulong, string, string, long)

```csharp
public CheckpointHeader(uint CheckpointFormatVersion, ulong RequiredCapabilities, string StageId, string EntryId, long SimulationStep)
```

Header metadata captured inside a checkpoint archive.

## Properties

```csharp
public uint CheckpointFormatVersion { get; init; }
public ulong RequiredCapabilities { get; init; }
public string StageId { get; init; }
public string EntryId { get; init; }
public long SimulationStep { get; init; }
```

## Operators

```csharp
public static bool operator !=(CheckpointHeader left, CheckpointHeader right)
public static bool operator ==(CheckpointHeader left, CheckpointHeader right)
```
