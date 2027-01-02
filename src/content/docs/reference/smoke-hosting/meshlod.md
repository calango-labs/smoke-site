---
title: "MeshLod"
description: "A simpler mesh that replaces the one of a MeshVisual while it is small on screen."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/Primitives.cs)

A simpler mesh that replaces the one of a [`MeshVisual`](/reference/smoke-hosting/meshvisual/) while it is small on screen.

```csharp
public readonly struct MeshLod : IEquatable<MeshLod>
```

## Constructors

### MeshLod(MeshData, float)

```csharp
public MeshLod(MeshData Mesh, float ScreenSize)
```

A simpler mesh that replaces the one of a [`MeshVisual`](/reference/smoke-hosting/meshvisual/) while it is small on screen.

- `Mesh`: The geometry. It uses the same material slots and textures as the full mesh.
- `ScreenSize`: The level is used below this size, in (0, 1\]: the diameter of the sphere around the mesh bounds as a fraction of the view height. It follows the field of view of the camera, so a scope brings the detail back.

## Properties

### Mesh

```csharp
public MeshData Mesh { get; init; }
```

The geometry. It uses the same material slots and textures as the full mesh.

### ScreenSize

```csharp
public float ScreenSize { get; init; }
```

The level is used below this size, in (0, 1\]: the diameter of the sphere around the mesh bounds as a fraction of the view height. It follows the field of view of the camera, so a scope brings the detail back.

## Operators

```csharp
public static bool operator !=(MeshLod left, MeshLod right)
public static bool operator ==(MeshLod left, MeshLod right)
```

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/)
