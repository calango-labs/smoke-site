---
title: "SkinnedMeshLod"
description: "A simpler triangle list for a SkinnedMeshData, drawn while an instance is small on screen."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/SkinnedMeshLod.cs)

A simpler triangle list for a [`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/), drawn while an instance is small on screen. It reuses the vertices, joint weights and materials of the mesh, so it costs only its indices.

```csharp
public sealed class SkinnedMeshLod
```

## Constructors

### SkinnedMeshLod(float, ReadOnlySpan&lt;uint>, ReadOnlySpan&lt;MeshPrimitive>)

```csharp
public SkinnedMeshLod(float screenSize, ReadOnlySpan<uint> indices, ReadOnlySpan<MeshPrimitive> primitives)
```

- `screenSize`: See [`SkinnedMeshLod.ScreenSize`](/reference/smoke-graphics-abstractions/skinnedmeshlod/).
- `indices`: Triangles over the vertices of the full mesh.
- `primitives`: Ranges of `indices` and the mesh materials they use.

## Properties

### ScreenSize

```csharp
public float ScreenSize { get; }
```

The level is used below this size: the diameter of the sphere around the animated bounds, as a fraction of the view height. That sphere is larger than the visible body, because it holds every pose.

Signatures without a description:

```csharp
public ReadOnlyMemory<uint> Indices { get; }
public ReadOnlyMemory<MeshPrimitive> Primitives { get; }
```

## Related types

[`MeshPrimitive`](/reference/smoke-graphics-abstractions/meshprimitive/)
