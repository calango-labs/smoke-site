---
title: "VisualCaptureController"
description: "Non-blocking state machine orchestrating opt-in frame readback over IViewportRenderer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualCaptureController.cs)

Non-blocking state machine orchestrating opt-in frame readback over [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/). Waits for loading completion, warmup frames, explicit submission confirmation, and fence completion without blocking the thread that needs to present the next frame.

```csharp
public sealed class VisualCaptureController : IDisposable
```

## Constructors

```csharp
public VisualCaptureController()
```

## Fields

```csharp
public const string UnsupportedCode = "VISUAL_CAPTURE_UNSUPPORTED"
public const string TimeoutCode = "VISUAL_CAPTURE_TIMEOUT"
public const string CancelledCode = "VISUAL_CAPTURE_CANCELLED"
public const string ResizedCode = "VISUAL_CAPTURE_RESIZED"
public const string DisposedCode = "VISUAL_CAPTURE_DISPOSED"
public const string StaleOutputCode = "VISUAL_STALE_OUTPUT_FILE"
public const string OutputInvalidCode = "VISUAL_OUTPUT_INVALID"
public const string WriteFailedCode = "VISUAL_WRITE_FAILED"
```

## Properties

```csharp
public bool IsActive { get; }
public bool IsSaving { get; }
public VisualCaptureOutcome? CurrentOutcome { get; }
```

## Methods

### OnAfterPresent(IViewportRenderer, uint, uint, int?, int?)

```csharp
public bool OnAfterPresent(IViewportRenderer renderer, uint drawableWidth, uint drawableHeight, int? frameIndex, int? simulationStep)
```

Advances capture state after a presentation attempt without blocking the window/renderer thread. Returns `true` while the controller still needs more presented frames.

### WaitForCompletionAsync()

```csharp
public Task<VisualCaptureOutcome> WaitForCompletionAsync()
```

Awaits background PNG persistence and verification, returning the final capture outcome.

Signatures without a description:

```csharp
public bool BeginCapture(IViewportRenderer renderer, VisualCaptureRequest request, CancellationToken cancellationToken = default)
public void Restore(IViewportRenderer? renderer = null)
public void Dispose()
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`VisualCaptureOutcome`](/reference/smoke-inspection-visual/visualcaptureoutcome/), [`VisualCaptureRequest`](/reference/smoke-inspection-visual/visualcapturerequest/)
