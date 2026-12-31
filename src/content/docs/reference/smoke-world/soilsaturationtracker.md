---
title: "SoilSaturationTracker"
description: "Allocation-free soil moisture accumulator tracking rainfall saturation and solar/wind drying for mud traction coupling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/WeatherCoupling.cs)

Allocation-free soil moisture accumulator tracking rainfall saturation and solar/wind drying for mud traction coupling.

```csharp
public struct SoilSaturationTracker
```

## Properties

```csharp
public readonly float Saturation01 { get; }
```

## Methods

```csharp
public void Step(float deltaSeconds, float localRainIntensity01, float ambientTemperatureC, float windSpeedMetersPerSecond)
public void Restore(float saturation01)
```
