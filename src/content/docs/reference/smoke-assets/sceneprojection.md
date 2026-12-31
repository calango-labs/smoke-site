---
title: "SceneProjection"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneProjection : IEquatable<SceneProjection>
```

## Constructors

```csharp
public SceneProjection(MeshData Mesh, int InstanceCount, RgbaTextureImage[] Images, MeshTexture[] Textures, SceneWorldBox[] Colliders)
```

## Properties

```csharp
public MeshData Mesh { get; init; }
public int InstanceCount { get; init; }
public RgbaTextureImage[] Images { get; init; }
public MeshTexture[] Textures { get; init; }
public SceneWorldBox[] Colliders { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneProjection? left, SceneProjection? right)
public static bool operator ==(SceneProjection? left, SceneProjection? right)
```

## Related types

[`SceneWorldBox`](/reference/smoke-assets/sceneworldbox/), [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/)
