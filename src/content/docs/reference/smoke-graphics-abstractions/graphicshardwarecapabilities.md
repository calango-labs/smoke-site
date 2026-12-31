---
title: "GraphicsHardwareCapabilities"
description: "Portable snapshot of a graphics adapter's hardware limits and optional features."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

Portable snapshot of a graphics adapter's hardware limits and optional features.

```csharp
public readonly struct GraphicsHardwareCapabilities : IEquatable<GraphicsHardwareCapabilities>
```

## Properties

```csharp
public GraphicsAdapterType AdapterType { get; init; }
public ulong DeviceLocalMemoryBytes { get; init; }
public uint MaxImageDimension2D { get; init; }
public uint MaxImageDimension3D { get; init; }
public int MaxMsaaSamples { get; init; }
public uint MaxBindlessSampledImages { get; init; }
public float MaxSamplerAnisotropy { get; init; }
public bool HostWritableDeviceMemory { get; init; }
public GraphicsFeatureFlags Features { get; init; }
public bool IsDiscrete { get; }
public double DeviceLocalMemoryGiB { get; }
```

## Methods

```csharp
public bool HasFeature(GraphicsFeatureFlags flag)
```

## Operators

```csharp
public static bool operator !=(GraphicsHardwareCapabilities left, GraphicsHardwareCapabilities right)
public static bool operator ==(GraphicsHardwareCapabilities left, GraphicsHardwareCapabilities right)
```

## Related types

[`GraphicsAdapterType`](/reference/smoke-graphics-abstractions/graphicsadaptertype/), [`GraphicsFeatureFlags`](/reference/smoke-graphics-abstractions/graphicsfeatureflags/)
