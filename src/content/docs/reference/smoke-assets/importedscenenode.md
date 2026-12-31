---
title: "ImportedSceneNode"
description: "An imported node."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/ImportedScene.cs)

An imported node. Indices refer to the owning scene's node, mesh and skin collections.

```csharp
public readonly struct ImportedSceneNode : IEquatable<ImportedSceneNode>
```

## Constructors

### ImportedSceneNode(string, int?, int?, Matrix4x4)

```csharp
public ImportedSceneNode(string Name, int? ParentIndex, int? MeshIndex, Matrix4x4 LocalTransform)
```

An imported node. Indices refer to the owning scene's node, mesh and skin collections.

## Properties

### SkinIndex

```csharp
public int? SkinIndex { get; init; }
```

The skin that deforms this node's mesh, if any.

### SourceNodeIndex

```csharp
public int SourceNodeIndex { get; init; }
```

Original node index in the source glTF document, or -1 when synthesized.

### Extras

```csharp
public ReadOnlyMemory<ImportedExtraProperty> Extras { get; init; }
```

Bounded typed metadata extracted from the glTF node `extras` object.

Signatures without a description:

```csharp
public string Name { get; init; }
public int? ParentIndex { get; init; }
public int? MeshIndex { get; init; }
public Matrix4x4 LocalTransform { get; init; }
```

## Methods

### TryGetExtraString(string, out string)

```csharp
public bool TryGetExtraString(string key, out string value)
```

Finds a string property in [`ImportedSceneNode.Extras`](/reference/smoke-assets/importedscenenode/) by exact key.

### TryGetExtraBoolean(string, out bool)

```csharp
public bool TryGetExtraBoolean(string key, out bool value)
```

Finds a boolean property in [`ImportedSceneNode.Extras`](/reference/smoke-assets/importedscenenode/) by exact key.

### TryGetExtraNumber(string, out double)

```csharp
public bool TryGetExtraNumber(string key, out double value)
```

Finds a numeric property in [`ImportedSceneNode.Extras`](/reference/smoke-assets/importedscenenode/) by exact key.

### TryGetExtraVector3(string, out Vector3)

```csharp
public bool TryGetExtraVector3(string key, out Vector3 value)
```

Finds a Vector3 property in [`ImportedSceneNode.Extras`](/reference/smoke-assets/importedscenenode/) by exact key.

## Operators

```csharp
public static bool operator !=(ImportedSceneNode left, ImportedSceneNode right)
public static bool operator ==(ImportedSceneNode left, ImportedSceneNode right)
```

## Related types

[`ImportedExtraProperty`](/reference/smoke-assets/importedextraproperty/)
