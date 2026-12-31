---
title: "TryResolveFormationTarget"
description: "Evaluates whether a desired world slot position is reachable from referencePosition and optionally projects it to a valid nearby walkable position."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/GroupFormationCoordinator.cs)

Evaluates whether a desired world slot position is reachable from `referencePosition` and optionally projects it to a valid nearby walkable position.

```csharp
public delegate bool TryResolveFormationTarget(Vector3 referencePosition, Vector3 desiredWorldPosition, out Vector3 resolvedWorldPosition)
```

## Constructors

```csharp
public TryResolveFormationTarget(object @object, nint method)
```

## Methods

```csharp
public virtual bool Invoke(Vector3 referencePosition, Vector3 desiredWorldPosition, out Vector3 resolvedWorldPosition)
public virtual IAsyncResult BeginInvoke(Vector3 referencePosition, Vector3 desiredWorldPosition, out Vector3 resolvedWorldPosition, AsyncCallback callback, object @object)
public virtual bool EndInvoke(out Vector3 resolvedWorldPosition, IAsyncResult result)
```
