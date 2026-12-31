---
title: "TransientImageDescriptor"
description: "Lifetime and memory requirements for a transient render-graph image target."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

Lifetime and memory requirements for a transient render-graph image target.

```csharp
public readonly struct TransientImageDescriptor : IEquatable<TransientImageDescriptor>
```

## Constructors

### TransientImageDescriptor(int, int, int, ulong, ulong)

```csharp
public TransientImageDescriptor(int ResourceId, int FirstPass, int LastPass, ulong SizeBytes, ulong AlignmentBytes = 65536)
```

Lifetime and memory requirements for a transient render-graph image target.

## Properties

```csharp
public int ResourceId { get; init; }
public int FirstPass { get; init; }
public int LastPass { get; init; }
public ulong SizeBytes { get; init; }
public ulong AlignmentBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(TransientImageDescriptor left, TransientImageDescriptor right)
public static bool operator ==(TransientImageDescriptor left, TransientImageDescriptor right)
```
