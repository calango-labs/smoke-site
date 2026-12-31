---
title: "BlendSpace2D"
description: "Bilinear 2D blend space over rectilinear BlendSpace2D.XPositions and BlendSpace2D.YPositions axes, writing row-major weights (yIndex * XCount + xIndex) without allocating."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/BlendSpace2D.cs)

Bilinear 2D blend space over rectilinear [`BlendSpace2D.XPositions`](/reference/smoke-animation/blendspace2d/) and [`BlendSpace2D.YPositions`](/reference/smoke-animation/blendspace2d/) axes, writing row-major weights (`yIndex * XCount + xIndex`) without allocating.

```csharp
public sealed class BlendSpace2D
```

## Constructors

```csharp
public BlendSpace2D(ReadOnlySpan<float> xPositions, ReadOnlySpan<float> yPositions)
```

## Properties

```csharp
public int XCount { get; }
public int YCount { get; }
public int Count { get; }
public ReadOnlySpan<float> XPositions { get; }
public ReadOnlySpan<float> YPositions { get; }
```

## Methods

### Evaluate(float, float, Span&lt;float>)

```csharp
public int Evaluate(float x, float y, Span<float> weights)
```

Evaluates bilinear weights into `weights` (length = [`BlendSpace2D.Count`](/reference/smoke-animation/blendspace2d/)), returning the number of non-zero corner weights (1, 2, or 4).
