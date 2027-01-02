---
title: "VisualTemporalStabilizationInfo"
description: "Temporal rendering settings recorded alongside visual captures for repeatability audits."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Temporal rendering settings recorded alongside visual captures for repeatability audits.

```csharp
public sealed record VisualTemporalStabilizationInfo : IEquatable<VisualTemporalStabilizationInfo>
```

## Constructors

### VisualTemporalStabilizationInfo(bool, bool, bool, bool, float, float)

```csharp
public VisualTemporalStabilizationInfo(bool TemporalAntiAliasingEnabled, bool AutoExposureEnabled, bool DynamicRenderScaleEnabled, bool AsyncPipelineCompilationEnabled, float CloudCoverage, float MotionBlurSeconds)
```

Temporal rendering settings recorded alongside visual captures for repeatability audits.

## Properties

```csharp
public bool TemporalAntiAliasingEnabled { get; init; }
public bool AutoExposureEnabled { get; init; }
public bool DynamicRenderScaleEnabled { get; init; }
public bool AsyncPipelineCompilationEnabled { get; init; }
public float CloudCoverage { get; init; }
public float MotionBlurSeconds { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualTemporalStabilizationInfo? left, VisualTemporalStabilizationInfo? right)
public static bool operator ==(VisualTemporalStabilizationInfo? left, VisualTemporalStabilizationInfo? right)
```
