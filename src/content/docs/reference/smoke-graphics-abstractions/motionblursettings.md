---
title: "MotionBlurSettings"
description: "Optional camera and per-object motion blur settings for IRenderSettings.MotionBlur."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/CinematicPostProcess.cs)

Optional camera and per-object motion blur settings for [`IRenderSettings.MotionBlur`](/reference/smoke-graphics-abstractions/irendersettings/). Disabled by default so games pay zero pipeline, target, or dispatch cost unless opted in.

```csharp
public readonly struct MotionBlurSettings : IEquatable<MotionBlurSettings>
```

## Constructors

### MotionBlurSettings(bool, float, float, float, int)

```csharp
public MotionBlurSettings(bool Enabled = false, float ShutterSeconds = 0.008333334, float Intensity = 1, float MaxVelocityFraction = 0.045, int SampleCount = 10)
```

Optional camera and per-object motion blur settings for [`IRenderSettings.MotionBlur`](/reference/smoke-graphics-abstractions/irendersettings/). Disabled by default so games pay zero pipeline, target, or dispatch cost unless opted in.

## Fields

```csharp
public const int MinSampleCount = 4
public const int MaxSampleCount = 24
public const float MaxAllowedVelocityFraction = 0.25
public const float MaxShutterScale = 4
public const float CameraCutVelocityFraction = 0.5
```

## Properties

### IsActive

```csharp
public bool IsActive { get; }
```

Whether motion blur produces a non-zero shutter exposure.

Signatures without a description:

```csharp
public bool Enabled { get; init; }
public float ShutterSeconds { get; init; }
public float Intensity { get; init; }
public float MaxVelocityFraction { get; init; }
public int SampleCount { get; init; }
public static MotionBlurSettings Disabled { get; }
public static MotionBlurSettings Default { get; }
```

## Methods

### ComputeEffectiveShutterScale(float)

```csharp
public float ComputeEffectiveShutterScale(float frameDeltaSeconds)
```

Converts [`MotionBlurSettings.ShutterSeconds`](/reference/smoke-graphics-abstractions/motionblursettings/) and [`MotionBlurSettings.Intensity`](/reference/smoke-graphics-abstractions/motionblursettings/) into a frame-rate-independent shutter scale clamped to `[0, MaxShutterScale]`.

### ClampVelocityPixels(Vector2, float, float, float)

```csharp
public static Vector2 ClampVelocityPixels(Vector2 rawVelocityPixels, float viewportHeight, float shutterScale, float maxVelocityFraction)
```

Scales a raw per-pixel motion vector by `shutterScale`, rejects camera cuts exceeding [`MotionBlurSettings.CameraCutVelocityFraction`](/reference/smoke-graphics-abstractions/motionblursettings/) of `viewportHeight`, and clamps length to `maxVelocityFraction` of `viewportHeight`.

Signatures without a description:

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(MotionBlurSettings left, MotionBlurSettings right)
public static bool operator ==(MotionBlurSettings left, MotionBlurSettings right)
```
