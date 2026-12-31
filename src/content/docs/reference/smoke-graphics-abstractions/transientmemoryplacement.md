---
title: "TransientMemoryPlacement"
description: "Planned heap offset assignment for a transient render-graph target."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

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
