---
title: "SkinnedModelAsset"
description: "A skinned model with its skeleton, clips and sockets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/SkinnedModelAsset.cs)

A skinned model with its skeleton, clips and sockets. Immutable, so any number of characters and threads can share one.

```csharp
public sealed class SkinnedModelAsset
```

## Constructors

### SkinnedModelAsset(SkinnedMeshData, Skeleton, ReadOnlySpan&lt;RgbaTextureImage>, ReadOnlySpan&lt;MeshTexture>, ReadOnlySpan&lt;AnimationClip>, ReadOnlySpan&lt;AssetSocketBinding>, float)

```csharp
public SkinnedModelAsset(SkinnedMeshData mesh, Skeleton skeleton, ReadOnlySpan<RgbaTextureImage> images, ReadOnlySpan<MeshTexture> textures, ReadOnlySpan<AnimationClip> clips, ReadOnlySpan<AssetSocketBinding> sockets, float boundsMargin = 0.25)
```

Creates a model and measures [`SkinnedModelAsset.AnimatedBounds`](/reference/smoke-assets/skinnedmodelasset/) over every clip.

- `mesh`: The mesh. Its joint indices follow `skeleton`.
- `skeleton`: The joint hierarchy.
- `images`: The images referenced by `textures`.
- `textures`: The textures referenced by the mesh materials.
- `clips`: The clips authored for `skeleton`.
- `sockets`: The named nodes that [`SkinnedModelAsset.GetSocket`](/reference/smoke-assets/skinnedmodelasset/) can return.
- `boundsMargin`: See [`SkinnedModelAsset.BoundsMargin`](/reference/smoke-assets/skinnedmodelasset/).

## Properties

### Mesh

```csharp
public SkinnedMeshData Mesh { get; }
```

The mesh in its bind pose.

### Skeleton

```csharp
public Skeleton Skeleton { get; }
```

The joint hierarchy shared by the mesh and clips.

### Images

```csharp
public ReadOnlyMemory<RgbaTextureImage> Images { get; }
```

The decoded images referenced by [`SkinnedModelAsset.Textures`](/reference/smoke-assets/skinnedmodelasset/).

### Textures

```csharp
public ReadOnlyMemory<MeshTexture> Textures { get; }
```

The textures referenced by the mesh materials.

### Clips

```csharp
public ReadOnlySpan<AnimationClip> Clips { get; }
```

Every clip of the model.

### BoundsMargin

```csharp
public float BoundsMargin { get; }
```

The distance added to each side of [`SkinnedModelAsset.AnimatedBounds`](/reference/smoke-assets/skinnedmodelasset/), in model units. It covers poses that no clip contains, such as blends, IK and ragdolls. Raise it when code can move a limb farther than this outside the clips.

### AnimatedBounds

```csharp
public BoundingBox3 AnimatedBounds { get; }
```

A model-space box around the bind pose and every clip, plus [`SkinnedModelAsset.BoundsMargin`](/reference/smoke-assets/skinnedmodelasset/). It samples every key and at least 30 times per second, and covers the arc between two samples. Joints that turn against each other between two samples can leave that arc by a small distance, which the margin absorbs. The renderer culls with it. Objects held in a socket have their own bounds and do not need to fit.

## Methods

### GetClip(string)

```csharp
public AnimationClip GetClip(string name)
```

Finds a clip by its exact, case-sensitive name.

- Throws `ArgumentException`: No clip, or more than one, has the name. The message lists the available clips.

### GetSocket(string)

```csharp
public AssetSocketBinding GetSocket(string name)
```

Finds a joint or another named node, such as a hand socket, by its exact, case-sensitive name.

- Throws `ArgumentException`: No node, or more than one, has the name. The message lists the available nodes.

### WithClips(params ReadOnlySpan&lt;AnimationClip>)

```csharp
public SkinnedModelAsset WithClips(params ReadOnlySpan<AnimationClip> clips)
```

Returns a model that also contains `clips`, for example from a separate animation pack or a mirrored clip. The mesh and textures are shared, also on the GPU within one scene, and [`SkinnedModelAsset.AnimatedBounds`](/reference/smoke-assets/skinnedmodelasset/) is measured again.

- Throws `ArgumentException`: A clip belongs to a skeleton with other joints.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`Skeleton`](/reference/smoke-animation/skeleton/), [`AssetSocketBinding`](/reference/smoke-assets/assetsocketbinding/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
