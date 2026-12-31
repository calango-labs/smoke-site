---
title: "ViewportFrameStats"
description: "Per-frame CPU submission, visibility, shadow, and skinning diagnostics from a viewport renderer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

Per-frame CPU submission, visibility, shadow, and skinning diagnostics from a viewport renderer.

```csharp
public readonly struct ViewportFrameStats : IEquatable<ViewportFrameStats>
```

## Constructors

### ViewportFrameStats(int, int, int, long, long, long, int, long, long, long, long, long)

```csharp
public ViewportFrameStats(int Candidates, int VisiblePoses, int DrawCalls, long SubmittedTriangles, long VisibilitySelectionTicks, long ShadowSelectionTicks, int SkinnedInstances, long FenceWaitTicks, long ImageAcquireTicks, long CommandRecordingTicks, long QueueSubmitTicks, long QueuePresentTicks)
```

Per-frame CPU submission, visibility, shadow, and skinning diagnostics from a viewport renderer.

## Properties

```csharp
public int Candidates { get; init; }
public int VisiblePoses { get; init; }
public int DrawCalls { get; init; }
public long SubmittedTriangles { get; init; }
public long VisibilitySelectionTicks { get; init; }
public long ShadowSelectionTicks { get; init; }
public int SkinnedInstances { get; init; }
public long FenceWaitTicks { get; init; }
public long ImageAcquireTicks { get; init; }
public long CommandRecordingTicks { get; init; }
public long QueueSubmitTicks { get; init; }
public long QueuePresentTicks { get; init; }
```

## Operators

```csharp
public static bool operator !=(ViewportFrameStats left, ViewportFrameStats right)
public static bool operator ==(ViewportFrameStats left, ViewportFrameStats right)
```
