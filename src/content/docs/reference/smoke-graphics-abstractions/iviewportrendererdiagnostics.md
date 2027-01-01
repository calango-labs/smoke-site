---
title: "IViewportRendererDiagnostics"
description: "Graphics-API-agnostic frame timing, visibility, and memory budget diagnostics contract."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

Graphics-API-agnostic frame timing, visibility, and memory budget diagnostics contract.

```csharp
public interface IViewportRendererDiagnostics
```

## Properties

### IgnoredSettings

```csharp
IgnoredRenderSettings IgnoredSettings { get; }
```

The opt-in settings that are on but have no effect right now.

Signatures without a description:

```csharp
string DeviceName { get; }
Version? ApiVersion { get; }
uint Width { get; }
uint Height { get; }
ulong PresentedFrameCount { get; }
int MaximumMemoryHeaps { get; }
bool FrameWaitTimingEnabled { get; set; }
bool GpuTimingEnabled { get; set; }
ViewportFrameStats LastPresentedFrameStats { get; }
ViewportGpuFrameTiming? LastCompletedGpuTiming { get; }
DynamicRenderScaleStats DynamicRenderScaleStats { get; }
GraphicsHardwareAssessment? HardwareAssessment { get; }
```

## Methods

```csharp
MeshMemoryRecord[] CaptureMeshMemory()
ViewportMemorySnapshot GetMemorySnapshot()
void TrimTransientMemory()
void BeginUploadMeasurement()
MeshUploadTiming EndUploadMeasurement()
ViewportGpuFrameTiming? CompleteGpuTiming()
void EnableMemoryBudgetDiagnostics()
int QueryMemoryHeapBudgets(Span<ViewportMemoryHeapBudget> destination)
```

## Related types

[`DynamicRenderScaleStats`](/reference/smoke-graphics-abstractions/dynamicrenderscalestats/), [`GraphicsHardwareAssessment`](/reference/smoke-graphics-abstractions/graphicshardwareassessment/), [`IgnoredRenderSettings`](/reference/smoke-graphics-abstractions/ignoredrendersettings/), [`MeshMemoryRecord`](/reference/smoke-graphics-abstractions/meshmemoryrecord/), [`MeshUploadTiming`](/reference/smoke-graphics-abstractions/meshuploadtiming/), [`ViewportFrameStats`](/reference/smoke-graphics-abstractions/viewportframestats/), [`ViewportGpuFrameTiming`](/reference/smoke-graphics-abstractions/viewportgpuframetiming/), [`ViewportMemoryHeapBudget`](/reference/smoke-graphics-abstractions/viewportmemoryheapbudget/), [`ViewportMemorySnapshot`](/reference/smoke-graphics-abstractions/viewportmemorysnapshot/)
