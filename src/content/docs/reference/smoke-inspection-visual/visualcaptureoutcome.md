---
title: "VisualCaptureOutcome"
description: "Result produced when a capture finishes, fails, times out, or is cancelled."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualCaptureController.cs)

Result produced when a capture finishes, fails, times out, or is cancelled.

```csharp
public sealed record VisualCaptureOutcome : IEquatable<VisualCaptureOutcome>
```

## Constructors

### VisualCaptureOutcome(bool, string, string?, string?, VisualImageBuffer?, string?, int?, int?, ulong?)

```csharp
public VisualCaptureOutcome(bool Succeeded, string Status, string? ErrorCode, string? ErrorMessage, VisualImageBuffer? Image, string? OutputPath, int? FrameIndex, int? SimulationStep, ulong? PresentedFrameIndex)
```

Result produced when a capture finishes, fails, times out, or is cancelled.

## Properties

```csharp
public bool Succeeded { get; init; }
public string Status { get; init; }
public string? ErrorCode { get; init; }
public string? ErrorMessage { get; init; }
public VisualImageBuffer? Image { get; init; }
public string? OutputPath { get; init; }
public int? FrameIndex { get; init; }
public int? SimulationStep { get; init; }
public ulong? PresentedFrameIndex { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualCaptureOutcome? left, VisualCaptureOutcome? right)
public static bool operator ==(VisualCaptureOutcome? left, VisualCaptureOutcome? right)
```

## Related types

[`VisualImageBuffer`](/reference/smoke-inspection-visual/visualimagebuffer/)
