---
title: "AutoExposureSettings"
description: "Compute-histogram automatic exposure adaptation settings for IRenderSettings.AutoExposure."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/AutoExposureAndLut.cs)

Compute-histogram automatic exposure adaptation settings for [`IRenderSettings.AutoExposure`](/reference/smoke-graphics-abstractions/irendersettings/).

```csharp
public readonly struct AutoExposureSettings : IEquatable<AutoExposureSettings>
```

## Constructors

### AutoExposureSettings(bool, float, float, float, float, float, float, float)

```csharp
public AutoExposureSettings(bool Enabled = false, float MinLog2Luminance = -8, float MaxLog2Luminance = 4, float TargetKeyValue = 0.18, float AdaptationSpeedUp = 2, float AdaptationSpeedDown = 1, float MinExposure = 0.25, float MaxExposure = 4)
```

Compute-histogram automatic exposure adaptation settings for [`IRenderSettings.AutoExposure`](/reference/smoke-graphics-abstractions/irendersettings/).

## Properties

```csharp
public bool Enabled { get; init; }
public float MinLog2Luminance { get; init; }
public float MaxLog2Luminance { get; init; }
public float TargetKeyValue { get; init; }
public float AdaptationSpeedUp { get; init; }
public float AdaptationSpeedDown { get; init; }
public float MinExposure { get; init; }
public float MaxExposure { get; init; }
public static AutoExposureSettings Disabled { get; }
public static AutoExposureSettings Default { get; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(AutoExposureSettings left, AutoExposureSettings right)
public static bool operator ==(AutoExposureSettings left, AutoExposureSettings right)
```
