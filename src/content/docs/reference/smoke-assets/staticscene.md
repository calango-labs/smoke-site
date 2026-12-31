---
title: "StaticScene"
description: "Editable entities and their bindings to one imported set of meshes and materials."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/StaticScene.cs)

Editable entities and their bindings to one imported set of meshes and materials.

```csharp
public sealed class StaticScene
```

## Properties

```csharp
public Scene Entities { get; }
public int MeshInstanceCount { get; }
```

## Methods

### RemoveMeshBinding(int)

```csharp
public bool RemoveMeshBinding(int entityIndex)
```

Removes an entity's mesh from subsequent projections while preserving its hierarchy and transform.

### CreateLodMesh(AssetLodLevel)

```csharp
public MeshData? CreateLodMesh(AssetLodLevel targetLod)
```

Bakes instances matching an explicit `targetLod` suffix, or null if absent.

### CreatePreviewMesh()

```csharp
public MeshData CreatePreviewMesh()
```

Bakes instances into one mesh for the static viewport renderer.

Signatures without a description:

```csharp
public int AddEntity(string name, Matrix4x4 localTransform, int? parentIndex = null, int? meshIndex = null)
```

## Related types

[`AssetLodLevel`](/reference/smoke-assets/assetlodlevel/), [`Scene`](/reference/smoke-core/scene/), [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/)
