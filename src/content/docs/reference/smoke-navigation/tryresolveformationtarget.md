---
title: "TryResolveFormationTarget"
description: "Evaluates whether a desired world slot position is reachable from referencePosition and optionally projects it to a valid nearby walkable position."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/GroupFormationCoordinator.cs)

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
