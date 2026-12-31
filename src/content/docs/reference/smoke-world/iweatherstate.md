---
title: "IWeatherState"
description: "Read-only view of active world time, weather regime, wind, temperature, soil saturation, and localized rainfall."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherContracts.cs)

Read-only view of active world time, weather regime, wind, temperature, soil saturation, and localized rainfall. Registered as a framework service by [`WeatherModule`](/reference/smoke-world/weathermodule/).

```csharp
public interface IWeatherState
```

## Properties

### LatestLightning

```csharp
LightningStrike LatestLightning { get; }
```

The last lightning a rain cell struck, seen at once wherever it is; its thunder arrives later.

Signatures without a description:

```csharp
float TimeOfDayHours { get; }
byte ActiveRegimeId { get; }
byte BaseRegimeId { get; }
float AmbientTemperatureC { get; }
float RainIntensity { get; }
Vector3 WindDirectionNormalized { get; }
float WindSpeedMetersPerSecond { get; }
float WindGustFactor { get; }
float WindAngleRadians { get; }
bool HasRegimeOverride { get; }
ViewportRainCloud RainCloud { get; }
float SoilSaturation01 { get; }
int ActiveRainCellCount { get; }
```

## Methods

```csharp
byte RegimeAt(Vector3 position)
float RainIntensityAt(Vector3 position)
float AmbientTemperatureAt(Vector3 position)
float OvercastFactorAt(Vector3 position)
bool IsPrecipitationRegime(byte regimeId)
float SampleCloudDensityAt(Vector3 position)
float SampleAtmosphereAt(Vector3 position)
int CopyRainCells(Span<RainCell> destination)
```

## Related types

[`ViewportRainCloud`](/reference/smoke-graphics-abstractions/viewportraincloud/), [`LightningStrike`](/reference/smoke-world/lightningstrike/), [`RainCell`](/reference/smoke-world/raincell/)
