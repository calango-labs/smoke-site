---
title: "MeshTexture"
description: "References an image in the accompanying image collection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MeshTexture.cs)

References an image in the accompanying image collection.

```csharp
public readonly struct MeshTexture : IEquatable<MeshTexture>
```

## Constructors

### MeshTexture(int, MeshSampler)

```csharp
public MeshTexture(int ImageIndex, MeshSampler Sampler)
```

References an image in the accompanying image collection.

## Properties

```csharp
public int ImageIndex { get; init; }
public MeshSampler Sampler { get; init; }
```

## Operators

```csharp
public static bool operator !=(MeshTexture left, MeshTexture right)
public static bool operator ==(MeshTexture left, MeshTexture right)
```

## Related types

[`MeshSampler`](/reference/smoke-graphics-abstractions/meshsampler/)
