---
title: "DepthOfFieldSettings"
description: "Optional depth-of-field post-processing settings for IRenderSettings.DepthOfField."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/CinematicPostProcess.cs)

Optional depth-of-field post-processing settings for [`IRenderSettings.DepthOfField`](/reference/smoke-graphics-abstractions/irendersettings/). Disabled by default so games pay zero GPU memory or shader cost unless opted in.

```csharp
public readonly struct DepthOfFieldSettings : IEquatable<DepthOfFieldSettings>
```

## Constructors

### DepthOfFieldSettings(bool, float, float, float, float)

```csharp
public DepthOfFieldSettings(bool Enabled = false, float FocusDistance = 12, float FocalRange = 6, float MaxBlurRadiusPixels = 8, float NearFieldScale = 1)
```

Optional depth-of-field post-processing settings for [`IRenderSettings.DepthOfField`](/reference/smoke-graphics-abstractions/irendersettings/). Disabled by default so games pay zero GPU memory or shader cost unless opted in.

## Fields

```csharp
public const float MaxSupportedBlurRadiusPixels = 32
public const float MaxSupportedNearFieldScale = 2
```

## Properties

```csharp
public bool Enabled { get; init; }
public float FocusDistance { get; init; }
public float FocalRange { get; init; }
public float MaxBlurRadiusPixels { get; init; }
public float NearFieldScale { get; init; }
public static DepthOfFieldSettings Disabled { get; }
public static DepthOfFieldSettings Default { get; }
```

## Methods

### ComputeNormalizedCoC(float, in DepthOfFieldSettings)

```csharp
public static float ComputeNormalizedCoC(float viewDepth, in DepthOfFieldSettings settings)
```

Computes the signed normalized Circle of Confusion in `[-1, 1]` for a surface at `viewDepth`. Negative values indicate near-field blur (closer than [`DepthOfFieldSettings.FocusDistance`](/reference/smoke-graphics-abstractions/depthoffieldsettings/)); positive values indicate far-field blur (beyond [`DepthOfFieldSettings.FocusDistance`](/reference/smoke-graphics-abstractions/depthoffieldsettings/)); zero indicates sharp focus.

### ComputeSignedCoC(float, in DepthOfFieldSettings)

```csharp
public static float ComputeSignedCoC(float viewDepth, in DepthOfFieldSettings settings)
```

Computes the signed Circle of Confusion radius in pixels, clamped to `[-MaxBlurRadiusPixels, +MaxBlurRadiusPixels]`.

### ComputeBlurRadiusPixels(float, in DepthOfFieldSettings)

```csharp
public static float ComputeBlurRadiusPixels(float viewDepth, in DepthOfFieldSettings settings)
```

Computes the unsigned blur radius in pixels for a surface at `viewDepth`.

Signatures without a description:

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(DepthOfFieldSettings left, DepthOfFieldSettings right)
public static bool operator ==(DepthOfFieldSettings left, DepthOfFieldSettings right)
```
