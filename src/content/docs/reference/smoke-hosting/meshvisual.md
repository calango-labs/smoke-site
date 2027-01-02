---
title: "MeshVisual"
description: "Describes a renderable mesh representation with an instance scale and optional textures."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/Primitives.cs)

Describes a renderable mesh representation with an instance scale and optional textures.

```csharp
public readonly struct MeshVisual
```

## Constructors

### MeshVisual(MeshData, Vector3?, ReadOnlyMemory&lt;RgbaTextureImage>, ReadOnlyMemory&lt;MeshTexture>)

```csharp
public MeshVisual(MeshData mesh, Vector3? scale = null, ReadOnlyMemory<RgbaTextureImage> images = default, ReadOnlyMemory<MeshTexture> textures = default)
```

Creates a visual from a mesh.

- `mesh`: The geometry to draw.
- `scale`: A finite, positive scale on each axis. One when omitted.
- `images`: The images referenced by `textures`.
- `textures`: The textures referenced by the mesh materials.

## Properties

### Mesh

```csharp
public MeshData Mesh { get; }
```

The geometry. Reuse the same instance across entities to draw them together.

### Scale

```csharp
public Vector3 Scale { get; }
```

The scale applied to the mesh on each axis.

### Images

```csharp
public ReadOnlyMemory<RgbaTextureImage> Images { get; }
```

The images referenced by [`MeshVisual.Textures`](/reference/smoke-hosting/meshvisual/). Empty for an untextured mesh.

### Textures

```csharp
public ReadOnlyMemory<MeshTexture> Textures { get; }
```

The textures referenced by the mesh materials. Empty for an untextured mesh.

### Lods

```csharp
public ReadOnlyMemory<MeshLod> Lods { get; init; }
```

Simpler meshes for distant entities, from the largest screen size to the smallest. Empty by default. Shadows use the level that the camera sees. Reuse the same memory across entities to draw them together.

- Throws `ArgumentException`: A level has no mesh, other material slots or a screen size that does not decrease.

### MaxDrawDistance

```csharp
public float MaxDrawDistance { get; init; }
```

The distance in world units between the camera and the origin of the mesh at which its color and shadow stop being drawn. Zero, the default, draws it at any distance.

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`MeshLod`](/reference/smoke-hosting/meshlod/)
