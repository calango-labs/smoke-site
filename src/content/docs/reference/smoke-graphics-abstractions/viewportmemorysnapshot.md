---
title: "ViewportMemorySnapshot"
description: "Retained GPU memory vs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

Retained GPU memory vs. transient staging pool usage snapshot.

```csharp
public readonly struct ViewportMemorySnapshot : IEquatable<ViewportMemorySnapshot>
```

## Constructors

### ViewportMemorySnapshot(ulong, ulong, ulong, ulong)

```csharp
public ViewportMemorySnapshot(ulong RetainedDeviceLocalBytes, ulong TransientStagingBytes, ulong MemoryBlockPoolBytes, ulong PeakAllocatedBytes)
```

Retained GPU memory vs. transient staging pool usage snapshot.

## Properties

```csharp
public ulong RetainedDeviceLocalBytes { get; init; }
public ulong TransientStagingBytes { get; init; }
public ulong MemoryBlockPoolBytes { get; init; }
public ulong PeakAllocatedBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(ViewportMemorySnapshot left, ViewportMemorySnapshot right)
public static bool operator ==(ViewportMemorySnapshot left, ViewportMemorySnapshot right)
```
