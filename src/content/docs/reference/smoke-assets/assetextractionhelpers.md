---
title: "AssetExtractionHelpers"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/AssetConventions.cs)

```csharp
public static class AssetExtractionHelpers
```

## Methods

```csharp
public static Dictionary<int, int>? BuildJointLookup(ImportedScene scene, int? skinIndex)
public static Matrix4x4[] ComputeWorldMatrices(ReadOnlySpan<ImportedSceneNode> nodes)
public static AssetSocketBinding CreateSocketBinding(string name, int nodeIndex, ReadOnlySpan<ImportedSceneNode> nodes, ReadOnlySpan<Matrix4x4> worldMatrices, Dictionary<int, int>? jointOfNode)
public static bool IsColliderName(string nodeName, string meshName)
public static (string BaseName, AssetLodLevel LodLevel, bool HasExplicitSuffix) ParseLodName(string nodeName, string meshName)
public static AssetColliderBox ExtractColliderBox(string nodeName, int nodeIndex, int meshIndex, ImportedMesh mesh, in Matrix4x4 worldMatrix)
```

## Related types

[`AssetColliderBox`](/reference/smoke-assets/assetcolliderbox/), [`AssetLodLevel`](/reference/smoke-assets/assetlodlevel/), [`AssetSocketBinding`](/reference/smoke-assets/assetsocketbinding/), [`ImportedMesh`](/reference/smoke-assets/importedmesh/), [`ImportedScene`](/reference/smoke-assets/importedscene/), [`ImportedSceneNode`](/reference/smoke-assets/importedscenenode/)
