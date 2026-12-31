---
title: "IWeatherController"
description: "Mutable weather control contract exposed by WeatherModule."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherContracts.cs)

Mutable weather control contract exposed by [`WeatherModule`](/reference/smoke-world/weathermodule/).

```csharp
public interface IWeatherController : IWeatherState
```

## Methods

```csharp
void SetTimeOfDayHours(float hours)
void SetBaseRegime(byte regimeId)
void SetRegimeOverride(byte? regimeId)
void SetClimateProfile(in ClimateProfile profile)
void SetRegimeProfiles(ReadOnlySpan<WeatherRegimeProfile> profiles)
void SetDiurnalShowers(bool enabled)
void ConfigureRainRegion(Vector2 anchor, Vector2 size, float cloudAltitudeMeters)
void Step(float simulationDeltaSeconds, float dayLengthRealSeconds)
void RestoreState(float timeOfDayHours, byte baseRegimeId, float windAngleRadians)
void RestoreRainCells(ReadOnlySpan<RainCell> cells)
void RestoreSoilSaturation(float saturation01)
bool TrySpawnRainCell(Vector2 center, Vector2 radii, float peakIntensity, float nucleationSeconds = 45, float matureSeconds = 180, float dissipationSeconds = 40, bool startMature = false)
bool TryPollDistantThunder(Vector3 listenerPosition, float deltaSeconds, out Vector3 thunderOrigin, out float distanceMeters, out float delaySeconds)
```

## Inherited members

- From [`IWeatherState`](/reference/smoke-world/iweatherstate/): `RegimeAt`, `RainIntensityAt`, `AmbientTemperatureAt`, `OvercastFactorAt`, `IsPrecipitationRegime`, `SampleCloudDensityAt`, `SampleAtmosphereAt`, `CopyRainCells`, `TimeOfDayHours`, `ActiveRegimeId`, `BaseRegimeId`, `AmbientTemperatureC`, `RainIntensity`, `WindDirectionNormalized`, `WindSpeedMetersPerSecond`, `WindGustFactor`, `WindAngleRadians`, `HasRegimeOverride`, `RainCloud`, `SoilSaturation01`, `ActiveRainCellCount`, `LatestLightning`

## Related types

[`ClimateProfile`](/reference/smoke-world/climateprofile/), [`RainCell`](/reference/smoke-world/raincell/), [`WeatherRegimeProfile`](/reference/smoke-world/weatherregimeprofile/)
