---
title: "SplatPainter"
description: "Writes the ground-layer weights at a world position into weights (one entry per layer)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TerrainSplatControlMap.cs)

Writes the ground-layer weights at a world position into `weights` (one entry per layer).

```csharp
public delegate void SplatPainter(float worldX, float worldZ, Span<float> weights)
```

## Constructors

```csharp
public SplatPainter(object @object, nint method)
```

## Methods

```csharp
public virtual void Invoke(float worldX, float worldZ, Span<float> weights)
public virtual IAsyncResult BeginInvoke(float worldX, float worldZ, Span<float> weights, AsyncCallback callback, object @object)
public virtual void EndInvoke(IAsyncResult result)
```
