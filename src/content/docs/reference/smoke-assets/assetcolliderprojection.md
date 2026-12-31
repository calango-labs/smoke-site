---
title: "AssetColliderProjection"
description: "Projects an asset collider into a world-space oriented box."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/AssetColliderProjection.cs)

Projects an asset collider into a world-space oriented box.

```csharp
public static class AssetColliderProjection
```

## Methods

```csharp
public static SceneWorldBox ToWorld(in AssetColliderBox collider, in Transform3 transform, float minimumSize)
public static SceneWorldBox ToWorld(Vector3 localCenter, Vector3 localSize, Quaternion localOrientation, in Transform3 transform, float minimumSize)
```

## Related types

[`AssetColliderBox`](/reference/smoke-assets/assetcolliderbox/), [`SceneWorldBox`](/reference/smoke-assets/sceneworldbox/), [`Transform3`](/reference/smoke-mathematics/transform3/)
