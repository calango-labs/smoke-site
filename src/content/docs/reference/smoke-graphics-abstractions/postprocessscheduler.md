---
title: "PostProcessScheduler"
description: "Portable, zero-allocation scheduler for optional post-processing passes and their render-graph image transitions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/CinematicPostProcess.cs)

Portable, zero-allocation scheduler for optional post-processing passes and their render-graph image transitions.

```csharp
public static class PostProcessScheduler
```

## Methods

### RecordTransitions(RenderGraphStateTracker, in PostProcessSchedule, in PostProcessRenderGraphHandles)

```csharp
public static RenderGraphImageHandle RecordTransitions(RenderGraphStateTracker tracker, in PostProcessSchedule schedule, in PostProcessRenderGraphHandles handles)
```

Declares render-graph transitions for every scheduled offscreen post-process pass and returns the final resolved color image handle to be sampled by the swapchain composite pass.

Signatures without a description:

```csharp
public static PostProcessSchedule Plan(in PostProcessScheduleInput input)
```

## Related types

[`PostProcessRenderGraphHandles`](/reference/smoke-graphics-abstractions/postprocessrendergraphhandles/), [`PostProcessSchedule`](/reference/smoke-graphics-abstractions/postprocessschedule/), [`PostProcessScheduleInput`](/reference/smoke-graphics-abstractions/postprocessscheduleinput/), [`RenderGraphImageHandle`](/reference/smoke-graphics-abstractions/rendergraphimagehandle/), [`RenderGraphStateTracker`](/reference/smoke-graphics-abstractions/rendergraphstatetracker/)
