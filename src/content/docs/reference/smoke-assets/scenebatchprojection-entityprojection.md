---
title: "SceneBatchProjection.EntityProjection"
description: "Public struct in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneBatchProjection.cs)

```csharp
public readonly struct SceneBatchProjection.EntityProjection : IEquatable<SceneBatchProjection.EntityProjection>
```

## Constructors

```csharp
public EntityProjection(Matrix4x4 World, ViewportMeshInstance Pose, MeshData? BakedMesh, BoundingBox3 Bounds)
```

## Properties

```csharp
public Matrix4x4 World { get; init; }
public ViewportMeshInstance Pose { get; init; }
public MeshData? BakedMesh { get; init; }
public BoundingBox3 Bounds { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneBatchProjection.EntityProjection left, SceneBatchProjection.EntityProjection right)
public static bool operator ==(SceneBatchProjection.EntityProjection left, SceneBatchProjection.EntityProjection right)
```

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
