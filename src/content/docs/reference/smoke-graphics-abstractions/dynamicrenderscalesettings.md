---
title: "DynamicRenderScaleSettings"
description: "Closed-loop GPU-time-driven dynamic render scale policy for IRenderSettings.DynamicRenderScale."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/DynamicRenderScale.cs)

Closed-loop GPU-time-driven dynamic render scale policy for [`IRenderSettings.DynamicRenderScale`](/reference/smoke-graphics-abstractions/irendersettings/).

```csharp
public readonly struct DynamicRenderScaleSettings : IEquatable<DynamicRenderScaleSettings>
```

## Constructors

```csharp
public DynamicRenderScaleSettings()
```

## Properties

```csharp
public bool Enabled { get; init; }
public double TargetGpuFrameMilliseconds { get; init; }
public float MinScale { get; init; }
public float MaxScale { get; init; }
public float StepDown { get; init; }
public float StepUp { get; init; }
public double HighWatermarkRatio { get; init; }
public double LowWatermarkRatio { get; init; }
public int CooldownFrames { get; init; }
public float SmoothingAlpha { get; init; }
public static DynamicRenderScaleSettings Disabled { get; }
public static DynamicRenderScaleSettings Default60Fps { get; }
public static DynamicRenderScaleSettings Default120Fps { get; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(DynamicRenderScaleSettings left, DynamicRenderScaleSettings right)
public static bool operator ==(DynamicRenderScaleSettings left, DynamicRenderScaleSettings right)
```
