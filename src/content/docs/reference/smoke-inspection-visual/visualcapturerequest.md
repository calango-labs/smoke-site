---
title: "VisualCaptureRequest"
description: "Configuration for one opt-in frame capture executed via IFrameCapture."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualCaptureController.cs)

Configuration for one opt-in frame capture executed via [`IFrameCapture`](/reference/smoke-graphics-abstractions/iframecapture/).

```csharp
public sealed record VisualCaptureRequest : IEquatable<VisualCaptureRequest>
```

## Constructors

### VisualCaptureRequest(string, uint, uint, int, TimeSpan?, bool, Func&lt;string, VisualImageBuffer, Task>?)

```csharp
public VisualCaptureRequest(string OutputPath, uint ExpectedWidth, uint ExpectedHeight, int WarmupFrames = 4, TimeSpan? Timeout = null, bool RestoreOnComplete = true, Func<string, VisualImageBuffer, Task>? SaveAsyncOverride = null)
```

Configuration for one opt-in frame capture executed via [`IFrameCapture`](/reference/smoke-graphics-abstractions/iframecapture/).

## Properties

```csharp
public string OutputPath { get; init; }
public uint ExpectedWidth { get; init; }
public uint ExpectedHeight { get; init; }
public int WarmupFrames { get; init; }
public TimeSpan? Timeout { get; init; }
public bool RestoreOnComplete { get; init; }
public Func<string, VisualImageBuffer, Task>? SaveAsyncOverride { get; init; }
public TimeSpan EffectiveTimeout { get; }
```

## Operators

```csharp
public static bool operator !=(VisualCaptureRequest? left, VisualCaptureRequest? right)
public static bool operator ==(VisualCaptureRequest? left, VisualCaptureRequest? right)
```

## Related types

[`VisualImageBuffer`](/reference/smoke-inspection-visual/visualimagebuffer/)
