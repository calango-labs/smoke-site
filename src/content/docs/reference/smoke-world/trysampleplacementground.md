---
title: "TrySamplePlacementGround"
description: "Samples ground height and surface normal below a world-space support point."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SpatialPlacementValidator.cs)

Samples ground height and surface normal below a world-space support point.

```csharp
public delegate bool TrySamplePlacementGround(Vector3 worldPoint, ulong selfExclusionId, out float groundY, out Vector3 surfaceNormal)
```

## Constructors

```csharp
public TrySamplePlacementGround(object @object, nint method)
```

## Methods

```csharp
public virtual bool Invoke(Vector3 worldPoint, ulong selfExclusionId, out float groundY, out Vector3 surfaceNormal)
public virtual IAsyncResult BeginInvoke(Vector3 worldPoint, ulong selfExclusionId, out float groundY, out Vector3 surfaceNormal, AsyncCallback callback, object @object)
public virtual bool EndInvoke(out float groundY, out Vector3 surfaceNormal, IAsyncResult result)
```
