---
title: "RenderGraphStateTracker"
description: "Portable, zero-allocation declarative resource-state tracker for frame render graphs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

Portable, zero-allocation declarative resource-state tracker for frame render graphs. Tracks per-image usage transitions, elides redundant read-after-read barriers, and batches transitions for single-call synchronization submission (e.g. Vulkan 1.3 `vkCmdPipelineBarrier2`).

```csharp
public sealed class RenderGraphStateTracker
```

## Constructors

```csharp
public RenderGraphStateTracker(int maxImages = 64, int maxPendingTransitions = 64)
```

## Fields

```csharp
public const int DefaultMaxImages = 64
public const int DefaultMaxPendingTransitions = 64
```

## Properties

```csharp
public int TrackedImageCount { get; }
public int PendingTransitionCount { get; }
public ReadOnlySpan<RenderGraphImageTransition> PendingTransitions { get; }
```

## Methods

### DeclareUsage(RenderGraphImageHandle, RenderGraphImageUsage)

```csharp
public bool DeclareUsage(RenderGraphImageHandle handle, RenderGraphImageUsage nextUsage)
```

Declares that `handle` will be used in `nextUsage`. Returns true if a barrier transition was queued, or false if the transition is a redundant read-after-read no-op.

Signatures without a description:

```csharp
public void BeginFrame()
public RenderGraphImageHandle RegisterImage(RenderGraphImageUsage initialUsage = RenderGraphImageUsage.Undefined)
public RenderGraphImageUsage GetUsage(RenderGraphImageHandle handle)
public void ClearPending()
public static bool IsReadOnly(RenderGraphImageUsage usage)
```

## Related types

[`RenderGraphImageHandle`](/reference/smoke-graphics-abstractions/rendergraphimagehandle/), [`RenderGraphImageTransition`](/reference/smoke-graphics-abstractions/rendergraphimagetransition/), [`RenderGraphImageUsage`](/reference/smoke-graphics-abstractions/rendergraphimageusage/)
