---
title: "ImportedScene"
description: "CPU data for one imported scene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/ImportedScene.cs)

CPU data for one imported scene. Parents precede their children.

```csharp
public sealed class ImportedScene
```

## Properties

```csharp
public string Name { get; }
public ReadOnlyMemory<ImportedSceneNode> Nodes { get; }
public ReadOnlyMemory<ImportedMesh> Meshes { get; }
public ReadOnlyMemory<MeshMaterial> Materials { get; }
public ReadOnlyMemory<ImportedImage> Images { get; }
public ReadOnlyMemory<MeshTexture> Textures { get; }
public ReadOnlyMemory<ImportedSkin> Skins { get; }
public ReadOnlyMemory<ImportedAnimation> Animations { get; }
```

## Methods

### FindAttachment(string, int?)

```csharp
public AssetSocketBinding FindAttachment(string name, int? skinIndex = null)
```

Resolves a uniquely named authored attachment in model space and, when specified, in a skin.

### CreatePreviewMesh()

```csharp
public MeshData CreatePreviewMesh()
```

Bakes the imported scene into one mesh for the static viewport renderer.

Skinned meshes appear in their bind pose.

### CreateSkeleton(int, HumanoidRigProfile?)

```csharp
public Skeleton CreateSkeleton(int skinIndex, HumanoidRigProfile? profile = null)
```

Builds the joint hierarchy of a skin from the scene's node hierarchy and rest transforms.

A joint's parent is its nearest joint ancestor. Static non-joint ancestors above a root joint fold into its root parent transform. A non-joint node between two joints is not supported.

### CreateAnimationClip(int, int)

```csharp
public AnimationClip CreateAnimationClip(int animationIndex, int skinIndex)
```

Builds a clip from the channels of an animation that target the joints of a skin.

Channels for nodes outside the skin do not contribute. Joint indices follow the skin's palette order.

### CreateSkinnedMesh(int)

```csharp
public SkinnedMeshData CreateSkinnedMesh(int nodeIndex)
```

Creates GPU skinning input for the skinned mesh instantiated by a node.

Positions stay in the mesh's bind space. glTF ignores the transform of a skinned mesh's node; the joint palette places the result in scene space. Missing normals become +Y and are flagged by the primitive for flat shading.

Signatures without a description:

```csharp
public StaticScene Instantiate()
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`HumanoidRigProfile`](/reference/smoke-animation/humanoidrigprofile/), [`Skeleton`](/reference/smoke-animation/skeleton/), [`AssetSocketBinding`](/reference/smoke-assets/assetsocketbinding/), [`ImportedAnimation`](/reference/smoke-assets/importedanimation/), [`ImportedImage`](/reference/smoke-assets/importedimage/), [`ImportedMesh`](/reference/smoke-assets/importedmesh/), [`ImportedSceneNode`](/reference/smoke-assets/importedscenenode/), [`ImportedSkin`](/reference/smoke-assets/importedskin/), [`StaticScene`](/reference/smoke-assets/staticscene/), [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshMaterial`](/reference/smoke-graphics-abstractions/meshmaterial/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/)
