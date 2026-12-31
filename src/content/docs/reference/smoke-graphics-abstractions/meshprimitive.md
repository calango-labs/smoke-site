---
title: "MeshPrimitive"
description: "An indexed range rendered with one material."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshData.cs)

An indexed range rendered with one material.

```csharp
public readonly struct MeshPrimitive : IEquatable<MeshPrimitive>
```

## Constructors

### MeshPrimitive(uint, uint, uint, bool)

```csharp
public MeshPrimitive(uint FirstIndex, uint IndexCount, uint MaterialIndex, bool HasVertexNormals = true)
```

An indexed range rendered with one material.

## Properties

```csharp
public uint FirstIndex { get; init; }
public uint IndexCount { get; init; }
public uint MaterialIndex { get; init; }
public bool HasVertexNormals { get; init; }
```

## Operators

```csharp
public static bool operator !=(MeshPrimitive left, MeshPrimitive right)
public static bool operator ==(MeshPrimitive left, MeshPrimitive right)
```
