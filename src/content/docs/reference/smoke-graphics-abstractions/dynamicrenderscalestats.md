---
title: "DynamicRenderScaleStats"
description: "Runtime diagnostics for closed-loop dynamic render scaling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/DynamicRenderScale.cs)

Runtime diagnostics for closed-loop dynamic render scaling.

```csharp
public readonly struct DynamicRenderScaleStats : IEquatable<DynamicRenderScaleStats>
```

## Constructors

### DynamicRenderScaleStats(bool, float, double, int, int)

```csharp
public DynamicRenderScaleStats(bool Enabled, float ActiveScale, double SmoothedGpuMilliseconds, int ScaleDownCount, int ScaleUpCount)
```

Runtime diagnostics for closed-loop dynamic render scaling.

## Properties

```csharp
public bool Enabled { get; init; }
public float ActiveScale { get; init; }
public double SmoothedGpuMilliseconds { get; init; }
public int ScaleDownCount { get; init; }
public int ScaleUpCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(DynamicRenderScaleStats left, DynamicRenderScaleStats right)
public static bool operator ==(DynamicRenderScaleStats left, DynamicRenderScaleStats right)
```
