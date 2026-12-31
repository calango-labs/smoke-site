---
title: "MorphTargetSet"
description: "Collection of morph targets and default weights bound to a mesh's vertex count."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MorphTargetData.cs)

Collection of morph targets and default weights bound to a mesh's vertex count.

```csharp
public sealed class MorphTargetSet
```

## Constructors

```csharp
public MorphTargetSet(int vertexCount, MorphTarget[] targets, float[]? defaultWeights = null)
```

## Fields

### MaximumTargets

```csharp
public const int MaximumTargets = 64
```

Upper bound on morph targets per mesh.

## Properties

```csharp
public int VertexCount { get; }
public int TargetCount { get; }
public ReadOnlyMemory<MorphTarget> Targets { get; }
public ReadOnlyMemory<float> DefaultWeights { get; }
```

## Methods

### CreateFromOwnedArrays(int, MorphTarget\[\], float\[\]?)

```csharp
public static MorphTargetSet CreateFromOwnedArrays(int vertexCount, MorphTarget[] targets, float[]? defaultWeights = null)
```

Creates a morph target set by taking ownership of the supplied arrays.

### Evaluate(ReadOnlySpan&lt;MeshVertex>, ReadOnlySpan&lt;float>, Span&lt;MeshVertex>)

```csharp
public void Evaluate(ReadOnlySpan<MeshVertex> baseVertices, ReadOnlySpan<float> weights, Span<MeshVertex> destination)
```

Evaluates blended vertices into `destination` with zero heap allocations.

### ApplyToMesh(MeshData, ReadOnlySpan&lt;float>)

```csharp
public MeshData ApplyToMesh(MeshData baseMesh, ReadOnlySpan<float> weights)
```

Returns a new [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/) with evaluated vertices, preserving indices, primitives and materials.

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/), [`MorphTarget`](/reference/smoke-graphics-abstractions/morphtarget/)
