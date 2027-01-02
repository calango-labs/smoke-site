---
title: "VisualCaptureMetadata"
description: "Capture environment metadata distinguishing GPU, driver, surface format, and configuration."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Capture environment metadata distinguishing GPU, driver, surface format, and configuration.

```csharp
public sealed record VisualCaptureMetadata : IEquatable<VisualCaptureMetadata>
```

## Constructors

### VisualCaptureMetadata(string, string, string?, bool?, uint?, uint?, uint?, string?, TextureColorSpace, VisualImageOrientation, TexturePixelFormat, int, int, string, int, int, VisualTemporalStabilizationInfo?)

```csharp
public VisualCaptureMetadata(string Backend, string DeviceName, string? ApiVersion, bool? IsDiscrete, uint? VendorId, uint? DeviceId, uint? DriverVersion, string? SurfaceFormat, TextureColorSpace ColorSpace, VisualImageOrientation Orientation, TexturePixelFormat PixelFormat, int Width, int Height, string Preset, int Seed, int WarmupFrames, VisualTemporalStabilizationInfo? TemporalStabilization = null)
```

Capture environment metadata distinguishing GPU, driver, surface format, and configuration.

## Properties

```csharp
public string Backend { get; init; }
public string DeviceName { get; init; }
public string? ApiVersion { get; init; }
public bool? IsDiscrete { get; init; }
public uint? VendorId { get; init; }
public uint? DeviceId { get; init; }
public uint? DriverVersion { get; init; }
public string? SurfaceFormat { get; init; }
public TextureColorSpace ColorSpace { get; init; }
public VisualImageOrientation Orientation { get; init; }
public TexturePixelFormat PixelFormat { get; init; }
public int Width { get; init; }
public int Height { get; init; }
public string Preset { get; init; }
public int Seed { get; init; }
public int WarmupFrames { get; init; }
public VisualTemporalStabilizationInfo? TemporalStabilization { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualCaptureMetadata? left, VisualCaptureMetadata? right)
public static bool operator ==(VisualCaptureMetadata? left, VisualCaptureMetadata? right)
```

## Related types

[`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/), [`TexturePixelFormat`](/reference/smoke-graphics-abstractions/texturepixelformat/), [`VisualImageOrientation`](/reference/smoke-inspection-visual/visualimageorientation/), [`VisualTemporalStabilizationInfo`](/reference/smoke-inspection-visual/visualtemporalstabilizationinfo/)
