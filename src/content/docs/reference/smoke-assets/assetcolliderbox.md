---
title: "AssetColliderBox"
description: "Convex collider bounding box extracted from a COL_* node in a GLB asset."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AssetConventions.cs)

Convex collider bounding box extracted from a `COL_*` node in a GLB asset.

```csharp
public readonly struct AssetColliderBox : IEquatable<AssetColliderBox>
```

## Constructors

### AssetColliderBox(string, int, int, Vector3, Vector3, Quaternion, int)

```csharp
public AssetColliderBox(string Name, int NodeIndex, int MeshIndex, Vector3 LocalCenter, Vector3 Size, Quaternion LocalOrientation, int TriangleCount)
```

Convex collider bounding box extracted from a `COL_*` node in a GLB asset.

## Properties

```csharp
public string Name { get; init; }
public int NodeIndex { get; init; }
public int MeshIndex { get; init; }
public Vector3 LocalCenter { get; init; }
public Vector3 Size { get; init; }
public Quaternion LocalOrientation { get; init; }
public int TriangleCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(AssetColliderBox left, AssetColliderBox right)
public static bool operator ==(AssetColliderBox left, AssetColliderBox right)
```
