---
title: "TextureMipStreamingOrchestrator"
description: "Fixed-capacity, zero-allocation mip-streaming orchestrator enforcing a hard VRAM budget with priority-based promotion/demotion, per-frame upload throttling, and hysteresis."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TextureMipStreaming.cs)

Fixed-capacity, zero-allocation mip-streaming orchestrator enforcing a hard VRAM budget with priority-based promotion/demotion, per-frame upload throttling, and hysteresis.

```csharp
public sealed class TextureMipStreamingOrchestrator
```

## Constructors

```csharp
public TextureMipStreamingOrchestrator(int capacity = 256)
public TextureMipStreamingOrchestrator(int capacity, IVramBudgetProvider? budgetProvider)
```

## Fields

```csharp
public const int DefaultMaxCapacity = 256
```

## Properties

```csharp
public IVramBudgetProvider? BudgetProvider { get; set; }
public TextureMipStreamingSettings Settings { get; }
public int Capacity { get; }
public int TrackedCount { get; }
public ulong ResidentMipBytes { get; }
public ulong VramBudgetBytes { get; }
public ulong EffectiveVramBudgetBytes { get; }
public long PromotionCount { get; }
public long DemotionCount { get; }
```

## Methods

```csharp
public void Configure(in TextureMipStreamingSettings settings)
public void Reset()
public bool TryGetResidency(int slotId, out TextureMipResidencyState state)
public ulong ComputeEffectiveVramBudget(in VramBudgetSnapshot driverBudget)
public int Register(int width, int height, int mipCount, int layerCount, TexturePixelFormat format, int initialTopMip, float worldRadiusMeters)
public void Unregister(int slotId)
public void UpdateObservation(int slotId, float distanceMeters, float screenHeightPixels, float verticalFovRadians, ulong frameIndex)
public void UpdateObservation(int slotId, float distanceMeters, float screenHeightPixels, float verticalFovRadians, ulong frameIndex, float priorityWeight)
public int Evaluate(ulong frameIndex, Span<MipStreamingOperation> destination)
public int Evaluate(ulong frameIndex, Span<MipStreamingOperation> destination, in VramBudgetSnapshot driverBudget)
public static int ComputeTailTopMip(int width, int height, int mipCount, int minTailDimension)
public static int ComputeDesiredTopMip(float distanceMeters, float worldRadiusMeters, int width, int height, int mipCount, int tailTopMip, float screenHeightPixels, float verticalFovRadians)
public static ulong ComputeResidentBytes(int width, int height, int mipCount, int layerCount, TexturePixelFormat format, int topMip)
```

## Related types

[`IVramBudgetProvider`](/reference/smoke-graphics-abstractions/ivrambudgetprovider/), [`MipStreamingOperation`](/reference/smoke-graphics-abstractions/mipstreamingoperation/), [`TextureMipResidencyState`](/reference/smoke-graphics-abstractions/texturemipresidencystate/), [`TextureMipStreamingSettings`](/reference/smoke-graphics-abstractions/texturemipstreamingsettings/), [`TexturePixelFormat`](/reference/smoke-graphics-abstractions/texturepixelformat/), [`VramBudgetSnapshot`](/reference/smoke-graphics-abstractions/vrambudgetsnapshot/)
