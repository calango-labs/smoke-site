---
title: "MeshSampler"
description: "Sampler state for a sampled mesh texture."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshTexture.cs)

Sampler state for a sampled mesh texture.

```csharp
public readonly struct MeshSampler : IEquatable<MeshSampler>
```

## Constructors

### MeshSampler(TextureAddressMode, TextureAddressMode, TextureFilter, TextureFilter)

```csharp
public MeshSampler(TextureAddressMode WrapU, TextureAddressMode WrapV, TextureFilter MinFilter, TextureFilter MagFilter)
```

Sampler state for a sampled mesh texture.

## Properties

```csharp
public TextureAddressMode WrapU { get; init; }
public TextureAddressMode WrapV { get; init; }
public TextureFilter MinFilter { get; init; }
public TextureFilter MagFilter { get; init; }
```

## Operators

```csharp
public static bool operator !=(MeshSampler left, MeshSampler right)
public static bool operator ==(MeshSampler left, MeshSampler right)
```

## Related types

[`TextureAddressMode`](/reference/smoke-graphics-abstractions/textureaddressmode/), [`TextureFilter`](/reference/smoke-graphics-abstractions/texturefilter/)
