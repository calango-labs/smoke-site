---
title: "DynamicRenderScaleController"
description: "Allocation-free closed-loop controller adjusting render scale from completed ViewportGpuFrameTiming samples using exponential moving average smoothing, hysteresis watermarks, and frame cooldowns."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/DynamicRenderScale.cs)

Allocation-free closed-loop controller adjusting render scale from completed [`ViewportGpuFrameTiming`](/reference/smoke-graphics-abstractions/viewportgpuframetiming/) samples using exponential moving average smoothing, hysteresis watermarks, and frame cooldowns.

```csharp
public sealed class DynamicRenderScaleController
```

## Constructors

```csharp
public DynamicRenderScaleController()
```

## Properties

```csharp
public DynamicRenderScaleSettings Settings { get; }
public float CurrentScale { get; }
public double SmoothedGpuMilliseconds { get; }
public int ScaleDownCount { get; }
public int ScaleUpCount { get; }
public DynamicRenderScaleStats Snapshot { get; }
```

## Methods

```csharp
public void Configure(DynamicRenderScaleSettings settings, float initialScale)
public void Reset(float scale)
public bool Update(ViewportGpuFrameTiming? timing, out float newScale)
```

## Related types

[`DynamicRenderScaleSettings`](/reference/smoke-graphics-abstractions/dynamicrenderscalesettings/), [`DynamicRenderScaleStats`](/reference/smoke-graphics-abstractions/dynamicrenderscalestats/), [`ViewportGpuFrameTiming`](/reference/smoke-graphics-abstractions/viewportgpuframetiming/)
