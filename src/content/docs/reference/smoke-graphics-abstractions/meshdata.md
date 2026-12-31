---
title: "MeshData"
description: "CPU-side triangle-list mesh data, ready for a graphics backend to upload."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshData.cs)

CPU-side triangle-list mesh data, ready for a graphics backend to upload.

```csharp
public sealed class MeshData
```

## Constructors

```csharp
public MeshData(string name, MeshVertex[] vertices, uint[] indices)
public MeshData(string name, MeshVertex[] vertices, uint[] indices, MeshPrimitive[] primitives, MeshMaterial[] materials)
```

## Properties

```csharp
public string Name { get; }
public MeshMemoryCategory MemoryCategory { get; init; }
public MorphTargetSet? MorphTargets { get; }
public ReadOnlyMemory<MeshVertex> Vertices { get; }
public ReadOnlyMemory<uint> Indices { get; }
public ReadOnlyMemory<MeshPrimitive> Primitives { get; }
public ReadOnlyMemory<MeshMaterial> Materials { get; }
```

## Methods

### CreateFromOwnedArrays(string, MeshVertex\[\], uint\[\], MeshPrimitive\[\], MeshMaterial\[\], MeshMemoryCategory)

```csharp
public static MeshData CreateFromOwnedArrays(string name, MeshVertex[] vertices, uint[] indices, MeshPrimitive[] primitives, MeshMaterial[] materials, MeshMemoryCategory memoryCategory = MeshMemoryCategory.Scene)
```

Creates mesh data by taking ownership of the supplied arrays, avoiding a second copy for import pipelines.

Callers must not read or mutate the arrays after this call.

### WithMorphTargets(MorphTargetSet?)

```csharp
public MeshData WithMorphTargets(MorphTargetSet? morphTargets)
```

Returns a mesh sharing the same geometry and material arrays with the given optional morph targets attached.

## Related types

[`MeshMaterial`](/reference/smoke-graphics-abstractions/meshmaterial/), [`MeshMemoryCategory`](/reference/smoke-graphics-abstractions/meshmemorycategory/), [`MeshPrimitive`](/reference/smoke-graphics-abstractions/meshprimitive/), [`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/), [`MorphTargetSet`](/reference/smoke-graphics-abstractions/morphtargetset/)
