---
title: "AutomaticLightPresentation.Activation<T>"
description: "Public delegate in Smoke.World."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/AutomaticLightPresentation.cs)

```csharp
public delegate bool AutomaticLightPresentation.Activation<T>(in T conditions, Vector3 position)
```

## Constructors

```csharp
public Activation(object @object, nint method)
```

## Methods

```csharp
public virtual bool Invoke(in T conditions, Vector3 position)
public virtual IAsyncResult BeginInvoke(in T conditions, Vector3 position, AsyncCallback callback, object @object)
public virtual bool EndInvoke(in T conditions, IAsyncResult result)
```
