---
title: "MeshUploadTiming"
description: "CPU intervals for scene uploads."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

CPU intervals for scene uploads. Recording includes staging, not GPU execution.

```csharp
public readonly struct MeshUploadTiming : IEquatable<MeshUploadTiming>
```

## Constructors

### MeshUploadTiming(TimeSpan, TimeSpan, TimeSpan, TimeSpan, int, int, int, ulong)

```csharp
public MeshUploadTiming(TimeSpan Images, TimeSpan Descriptors, TimeSpan Submit, TimeSpan Wait, int Commands, int Submissions, int Waits, ulong PeakStagingBytes = 0)
```

CPU intervals for scene uploads. Recording includes staging, not GPU execution.

## Properties

```csharp
public TimeSpan Images { get; init; }
public TimeSpan Descriptors { get; init; }
public TimeSpan Submit { get; init; }
public TimeSpan Wait { get; init; }
public int Commands { get; init; }
public int Submissions { get; init; }
public int Waits { get; init; }
public ulong PeakStagingBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(MeshUploadTiming left, MeshUploadTiming right)
public static bool operator ==(MeshUploadTiming left, MeshUploadTiming right)
```
