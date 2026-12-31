---
title: "HasPlacementOverlap"
description: "Tests whether an oriented 3D clearance volume overlaps any blocking geometry other than selfExclusionId."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/SpatialPlacementValidator.cs)

Tests whether an oriented 3D clearance volume overlaps any blocking geometry other than `selfExclusionId`.

```csharp
public delegate bool HasPlacementOverlap(Vector3 center, Vector3 halfExtents, Quaternion rotation, ulong selfExclusionId)
```

## Constructors

```csharp
public HasPlacementOverlap(object @object, nint method)
```

## Methods

```csharp
public virtual bool Invoke(Vector3 center, Vector3 halfExtents, Quaternion rotation, ulong selfExclusionId)
public virtual IAsyncResult BeginInvoke(Vector3 center, Vector3 halfExtents, Quaternion rotation, ulong selfExclusionId, AsyncCallback callback, object @object)
public virtual bool EndInvoke(IAsyncResult result)
```
