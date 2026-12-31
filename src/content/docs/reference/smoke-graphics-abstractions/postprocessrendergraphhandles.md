---
title: "PostProcessRenderGraphHandles"
description: "Image handles used when recording post-process pass transitions in a RenderGraphStateTracker."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/CinematicPostProcess.cs)

Image handles used when recording post-process pass transitions in a [`RenderGraphStateTracker`](/reference/smoke-graphics-abstractions/rendergraphstatetracker/).

```csharp
public readonly struct PostProcessRenderGraphHandles : IEquatable<PostProcessRenderGraphHandles>
```

## Constructors

### PostProcessRenderGraphHandles(RenderGraphImageHandle, RenderGraphImageHandle, RenderGraphImageHandle, RenderGraphImageHandle, RenderGraphImageHandle, RenderGraphImageHandle, RenderGraphImageHandle, RenderGraphImageHandle)

```csharp
public PostProcessRenderGraphHandles(RenderGraphImageHandle HdrColor, RenderGraphImageHandle SceneDepth, RenderGraphImageHandle TaaHistoryTarget, RenderGraphImageHandle MotionBlurTarget, RenderGraphImageHandle DepthOfFieldTarget, RenderGraphImageHandle SsaoTarget, RenderGraphImageHandle BloomTarget, RenderGraphImageHandle FsrEasuTarget)
```

Image handles used when recording post-process pass transitions in a [`RenderGraphStateTracker`](/reference/smoke-graphics-abstractions/rendergraphstatetracker/).

## Properties

```csharp
public RenderGraphImageHandle HdrColor { get; init; }
public RenderGraphImageHandle SceneDepth { get; init; }
public RenderGraphImageHandle TaaHistoryTarget { get; init; }
public RenderGraphImageHandle MotionBlurTarget { get; init; }
public RenderGraphImageHandle DepthOfFieldTarget { get; init; }
public RenderGraphImageHandle SsaoTarget { get; init; }
public RenderGraphImageHandle BloomTarget { get; init; }
public RenderGraphImageHandle FsrEasuTarget { get; init; }
```

## Operators

```csharp
public static bool operator !=(PostProcessRenderGraphHandles left, PostProcessRenderGraphHandles right)
public static bool operator ==(PostProcessRenderGraphHandles left, PostProcessRenderGraphHandles right)
```

## Related types

[`RenderGraphImageHandle`](/reference/smoke-graphics-abstractions/rendergraphimagehandle/)
