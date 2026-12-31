---
title: "MeshSurfaceQuery"
description: "Allocation-free vertical surface height queries over a posed triangle-list MeshData."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshSurfaceQuery.cs)

Allocation-free vertical surface height queries over a posed triangle-list [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/). Reuses triangle storage across [`MeshSurfaceQuery.Reset`](/reference/smoke-graphics-abstractions/meshsurfacequery/) calls and supports layered surfaces via [`MeshSurfaceQuery.HeightBelow`](/reference/smoke-graphics-abstractions/meshsurfacequery/).

```csharp
public sealed class MeshSurfaceQuery
```

## Constructors

```csharp
public MeshSurfaceQuery()
public MeshSurfaceQuery(MeshData mesh, Vector3 position, Vector3 scale)
```

## Properties

```csharp
public int TriangleCount { get; }
```

## Methods

### Reset(MeshData, Vector3, Vector3)

```csharp
public void Reset(MeshData mesh, Vector3 position, Vector3 scale)
```

Poses `mesh` by scaling vertices then translating them, reusing backing storage.

### DistanceToSurface(Vector3)

```csharp
public float DistanceToSurface(Vector3 point)
```

Finds the shortest distance from a point to any triangle in the surface.

### EnclosesPoint(Vector3, Vector3)

```csharp
public bool EnclosesPoint(Vector3 point, Vector3 direction)
```

Tests containment in a closed, consistently wound triangle surface using an oriented ray count.

### HeightBelow(float, float, float)

```csharp
public float HeightBelow(float x, float z, float maxY)
```

Returns the highest triangle height under `(x, z)` at or below `maxY`, or the mesh floor.

Signatures without a description:

```csharp
public void Reset(MeshData mesh)
public float HeightAt(float x, float z)
```

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/)
