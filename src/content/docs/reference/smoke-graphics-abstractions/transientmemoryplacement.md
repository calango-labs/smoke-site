---
title: "TransientMemoryPlacement"
description: "Planned heap offset assignment for a transient render-graph target."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

Planned heap offset assignment for a transient render-graph target.

```csharp
public readonly struct TransientMemoryPlacement : IEquatable<TransientMemoryPlacement>
```

## Constructors

### TransientMemoryPlacement(int, ulong, ulong)

```csharp
public TransientMemoryPlacement(int ResourceId, ulong HeapOffsetBytes, ulong SizeBytes)
```

Planned heap offset assignment for a transient render-graph target.

## Properties

```csharp
public int ResourceId { get; init; }
public ulong HeapOffsetBytes { get; init; }
public ulong SizeBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(TransientMemoryPlacement left, TransientMemoryPlacement right)
public static bool operator ==(TransientMemoryPlacement left, TransientMemoryPlacement right)
```
