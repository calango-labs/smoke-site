---
title: "ClimateProfile"
description: "Data-driven diurnal climate envelope and optional afternoon convective shower curve consumed by WeatherSimulation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherContracts.cs)

Data-driven diurnal climate envelope and optional afternoon convective shower curve consumed by [`WeatherSimulation`](/reference/smoke-world/weathersimulation/).

```csharp
public readonly struct ClimateProfile : IEquatable<ClimateProfile>
```

## Constructors

### ClimateProfile(float, float, float, float, float, float, bool, float, float, float, float, byte, float, float, float, byte, byte, byte)

```csharp
public ClimateProfile(float PreDawnMinTempC, float AfternoonMaxTempC, float ClearWindSpeedMps, float MinTempC = 2, float MaxTempC = 42, float DiurnalMinHour = 3.5, bool DiurnalShowerEnabled = true, float DiurnalShowerStartHour = 15.75, float DiurnalShowerPeakHour = 16, float DiurnalShowerFadeStartHour = 16.65, float DiurnalShowerEndHour = 16.95, byte DiurnalShowerRegimeId = 2, float DiurnalShowerRainIntensity = 0.75, float DiurnalShowerTempOffsetC = -6, float DiurnalShowerWindOffsetMps = 3.3, byte DryClearRegimeId = 0, byte OvercastRegimeId = 1, byte LightRainRegimeId = 4)
```

Data-driven diurnal climate envelope and optional afternoon convective shower curve consumed by [`WeatherSimulation`](/reference/smoke-world/weathersimulation/).

## Properties

### PrevailingWindAngleRadians

```csharp
public float PrevailingWindAngleRadians { get; init; }
```

The direction on the XZ plane that the wind blows toward on average. Keep it in step with [`SolarLightingProfile.CloudDirection`](/reference/smoke-world/solarlightingprofile/), the steady direction that grass, foliage and water are animated along.

### WindSwingRadians

```csharp
public float WindSwingRadians { get; init; }
```

How far the wind wanders to either side of the prevailing direction.

Signatures without a description:

```csharp
public float PreDawnMinTempC { get; init; }
public float AfternoonMaxTempC { get; init; }
public float ClearWindSpeedMps { get; init; }
public float MinTempC { get; init; }
public float MaxTempC { get; init; }
public float DiurnalMinHour { get; init; }
public bool DiurnalShowerEnabled { get; init; }
public float DiurnalShowerStartHour { get; init; }
public float DiurnalShowerPeakHour { get; init; }
public float DiurnalShowerFadeStartHour { get; init; }
public float DiurnalShowerEndHour { get; init; }
public byte DiurnalShowerRegimeId { get; init; }
public float DiurnalShowerRainIntensity { get; init; }
public float DiurnalShowerTempOffsetC { get; init; }
public float DiurnalShowerWindOffsetMps { get; init; }
public byte DryClearRegimeId { get; init; }
public byte OvercastRegimeId { get; init; }
public byte LightRainRegimeId { get; init; }
```

## Operators

```csharp
public static bool operator !=(ClimateProfile left, ClimateProfile right)
public static bool operator ==(ClimateProfile left, ClimateProfile right)
```
