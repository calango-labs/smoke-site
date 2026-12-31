---
title: "MeshTexture"
description: "References an image in the accompanying image collection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshTexture.cs)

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
