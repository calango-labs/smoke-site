---
title: "SkinnedMeshData"
description: "A triangle-list mesh in bind space with per-vertex joint influences for GPU skinning."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/SkinnedMeshData.cs)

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

## Properties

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

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshSkinWeights`](/reference/smoke-graphics-abstractions/meshskinweights/)
