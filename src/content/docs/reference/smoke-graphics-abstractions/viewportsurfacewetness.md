---
title: "ViewportSurfaceWetness"
description: "How wet the world's surfaces are."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/SurfaceWetness.cs)

How wet the world's surfaces are. Exposed surfaces darken and turn glossy with [`ViewportSurfaceWetness.Wetness`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/); flat ground gathers patches of standing water with [`ViewportSurfaceWetness.Puddles`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/), rippled by falling drops with [`ViewportSurfaceWetness.Rain`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/), 0 to 1. Surfaces under cover stay dry, where a [`RainOcclusionLayout`](/reference/smoke-graphics-abstractions/rainocclusionlayout/) map is set. The default value keeps every surface dry.

```csharp
public readonly struct ViewportSurfaceWetness : IEquatable<ViewportSurfaceWetness>
```

## Constructors

### ViewportSurfaceWetness(float, float, float)

```csharp
public ViewportSurfaceWetness(float Wetness, float Puddles, float Rain = 0)
```

How wet the world's surfaces are. Exposed surfaces darken and turn glossy with [`ViewportSurfaceWetness.Wetness`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/); flat ground gathers patches of standing water with [`ViewportSurfaceWetness.Puddles`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/), rippled by falling drops with [`ViewportSurfaceWetness.Rain`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/), 0 to 1. Surfaces under cover stay dry, where a [`RainOcclusionLayout`](/reference/smoke-graphics-abstractions/rainocclusionlayout/) map is set. The default value keeps every surface dry.

## Properties

```csharp
public float Wetness { get; init; }
public float Puddles { get; init; }
public float Rain { get; init; }
public bool IsActive { get; }
```

## Operators

```csharp
public static bool operator !=(ViewportSurfaceWetness left, ViewportSurfaceWetness right)
public static bool operator ==(ViewportSurfaceWetness left, ViewportSurfaceWetness right)
```
