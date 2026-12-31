---
title: "IViewportRendererDiagnostics"
description: "Graphics-API-agnostic frame timing, visibility, and memory budget diagnostics contract."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

Graphics-API-agnostic frame timing, visibility, and memory budget diagnostics contract.

```csharp
public interface IViewportRendererDiagnostics
```

## Properties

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

[`DynamicRenderScaleStats`](/reference/smoke-graphics-abstractions/dynamicrenderscalestats/), [`GraphicsHardwareAssessment`](/reference/smoke-graphics-abstractions/graphicshardwareassessment/), [`MeshMemoryRecord`](/reference/smoke-graphics-abstractions/meshmemoryrecord/), [`MeshUploadTiming`](/reference/smoke-graphics-abstractions/meshuploadtiming/), [`ViewportFrameStats`](/reference/smoke-graphics-abstractions/viewportframestats/), [`ViewportGpuFrameTiming`](/reference/smoke-graphics-abstractions/viewportgpuframetiming/), [`ViewportMemoryHeapBudget`](/reference/smoke-graphics-abstractions/viewportmemoryheapbudget/), [`ViewportMemorySnapshot`](/reference/smoke-graphics-abstractions/viewportmemorysnapshot/)
