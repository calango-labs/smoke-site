---
title: "SkinnedMeshData"
description: "A triangle-list mesh in bind space with per-vertex joint influences for GPU skinning."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/SkinnedMeshData.cs)

A triangle-list mesh in bind space with per-vertex joint influences for GPU skinning.

```csharp
public sealed class SkinnedMeshData
```

A renderer skins each vertex as the weighted sum of `position * palette[joint]` in `System.Numerics` row-vector order, then applies the instance pose. Normals use the upper 3×3 of the same blend, so joint palettes should contain rotation, translation and uniform scale only.

## Constructors

```csharp
public SkinnedMeshData(MeshData mesh, MeshSkinWeights[] weights, int jointCount)
```

## Fields

### MaximumJoints

```csharp
public const int MaximumJoints = 256
```

Upper bound on palette entries per skinned mesh.

Signatures without a description:

```csharp
public const int MaximumLods = 8
```

## Properties

### Lods

```csharp
public ReadOnlyMemory<SkinnedMeshLod> Lods { get; }
```

Simpler triangle lists for instances that are small on screen. Empty unless [`SkinnedMeshData.WithLods`](/reference/smoke-graphics-abstractions/skinnedmeshdata/) added them.

Signatures without a description:

```csharp
public MeshData Mesh { get; }
public int JointCount { get; }
public ReadOnlyMemory<MeshSkinWeights> Weights { get; }
```

## Methods

### CreateFromOwnedArrays(MeshData, MeshSkinWeights\[\], int)

```csharp
public static SkinnedMeshData CreateFromOwnedArrays(MeshData mesh, MeshSkinWeights[] weights, int jointCount)
```

Creates skinned mesh data by taking ownership of `weights`, avoiding a second copy.

### WithLods(params ReadOnlySpan&lt;SkinnedMeshLod>)

```csharp
public SkinnedMeshData WithLods(params ReadOnlySpan<SkinnedMeshLod> lods)
```

Returns a mesh that shares this geometry and has the given levels of detail in place of any it had.

- `lods`: The levels, from the largest screen size to the smallest.
- Throws `ArgumentException`: A level does not fit this mesh, or the screen sizes do not decrease.

Meshes built from this one, such as merged or masked meshes, do not keep the levels. Add them to the final mesh.

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshSkinWeights`](/reference/smoke-graphics-abstractions/meshskinweights/), [`SkinnedMeshLod`](/reference/smoke-graphics-abstractions/skinnedmeshlod/)
