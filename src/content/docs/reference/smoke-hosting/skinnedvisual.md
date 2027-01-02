---
title: "SkinnedVisual"
description: "A skinned mesh, its model-space bounds and optional textures for GameScene.AddSkinned."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/GameScene.cs)

A skinned mesh, its model-space bounds and optional textures for [`GameScene.AddSkinned`](/reference/smoke-hosting/gamescene/).

```csharp
public readonly struct SkinnedVisual : IEquatable<SkinnedVisual>
```

## Constructors

### SkinnedVisual(SkinnedMeshData, Vector3, Vector3, ReadOnlyMemory&lt;RgbaTextureImage>, ReadOnlyMemory&lt;MeshTexture>)

```csharp
public SkinnedVisual(SkinnedMeshData Mesh, Vector3 BoundsMin, Vector3 BoundsMax, ReadOnlyMemory<RgbaTextureImage> Images = default, ReadOnlyMemory<MeshTexture> Textures = default)
```

A skinned mesh, its model-space bounds and optional textures for [`GameScene.AddSkinned`](/reference/smoke-hosting/gamescene/).

- `Mesh`: The geometry and joint weights. Entities added with the same mesh and textures are drawn as instances.
- `BoundsMin`: The smallest corner that any pose reaches.
- `BoundsMax`: The largest corner that any pose reaches. The renderer culls with these bounds, so a pose outside them can vanish at the screen edge.
- `Images`: The images referenced by `Textures`.
- `Textures`: The textures referenced by the mesh materials.

## Properties

### Mesh

```csharp
public SkinnedMeshData Mesh { get; init; }
```

The geometry and joint weights. Entities added with the same mesh and textures are drawn as instances.

### BoundsMin

```csharp
public Vector3 BoundsMin { get; init; }
```

The smallest corner that any pose reaches.

### BoundsMax

```csharp
public Vector3 BoundsMax { get; init; }
```

The largest corner that any pose reaches. The renderer culls with these bounds, so a pose outside them can vanish at the screen edge.

### Images

```csharp
public ReadOnlyMemory<RgbaTextureImage> Images { get; init; }
```

The images referenced by `Textures`.

### Textures

```csharp
public ReadOnlyMemory<MeshTexture> Textures { get; init; }
```

The textures referenced by the mesh materials.

## Operators

```csharp
public static bool operator !=(SkinnedVisual left, SkinnedVisual right)
public static bool operator ==(SkinnedVisual left, SkinnedVisual right)
```

## Related types

[`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/)
