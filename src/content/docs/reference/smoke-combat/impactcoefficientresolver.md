---
title: "ImpactCoefficientResolver"
description: "Consumer-supplied callback mapping typed region and material IDs to magnitude and posture multipliers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ImpactResolution.cs)

Consumer-supplied callback mapping typed region and material IDs to magnitude and posture multipliers.

```csharp
public delegate void ImpactCoefficientResolver(int regionId, int materialId, out float magnitudeMultiplier, out float postureMultiplier)
```

## Constructors

```csharp
public ImpactCoefficientResolver(object @object, nint method)
```

## Methods

```csharp
public virtual void Invoke(int regionId, int materialId, out float magnitudeMultiplier, out float postureMultiplier)
public virtual IAsyncResult BeginInvoke(int regionId, int materialId, out float magnitudeMultiplier, out float postureMultiplier, AsyncCallback callback, object @object)
public virtual void EndInvoke(out float magnitudeMultiplier, out float postureMultiplier, IAsyncResult result)
```
