---
title: "WeatherOptions"
description: "Configuration options for WeatherModule."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherModule.cs)

Configuration options for [`WeatherModule`](/reference/smoke-world/weathermodule/). Supply game-specific climate curves, regime tables, day length, rain region bounds, and an optional [`SolarLightingProfile`](/reference/smoke-world/solarlightingprofile/).

```csharp
public sealed class WeatherOptions
```

## Constructors

```csharp
public WeatherOptions()
```

## Properties

```csharp
public float InitialTimeOfDayHours { get; set; }
public byte InitialRegimeId { get; set; }
public float DayLengthRealSeconds { get; set; }
public bool DiurnalShowersEnabled { get; set; }
public bool TimeLocked { get; set; }
public float LockedHour { get; set; }
public ClimateProfile Climate { get; set; }
public WeatherRegimeProfile[] Regimes { get; set; }
public Vector2? RainRegionAnchor { get; set; }
public Vector2 RainRegionSize { get; set; }
public float RainCloudAltitudeMeters { get; set; }
public SolarLightingProfile? Lighting { get; set; }
```

## Related types

[`ClimateProfile`](/reference/smoke-world/climateprofile/), [`SolarLightingProfile`](/reference/smoke-world/solarlightingprofile/), [`WeatherRegimeProfile`](/reference/smoke-world/weatherregimeprofile/)
