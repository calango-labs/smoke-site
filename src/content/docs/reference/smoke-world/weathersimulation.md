---
title: "WeatherSimulation"
description: "Allocation-free dynamic time-of-day, temperature, multi-cell rainfall, soil saturation, and wind-vector simulation driven by caller-supplied ClimateProfile and WeatherRegimeProfile data."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherSimulation.cs)

Allocation-free dynamic time-of-day, temperature, multi-cell rainfall, soil saturation, and wind-vector simulation driven by caller-supplied [`ClimateProfile`](/reference/smoke-world/climateprofile/) and [`WeatherRegimeProfile`](/reference/smoke-world/weatherregimeprofile/) data.

```csharp
public struct WeatherSimulation
```

## Properties

```csharp
public readonly float TimeOfDayHours { get; }
public readonly byte ActiveRegimeId { get; }
public readonly byte BaseRegimeId { get; }
public readonly float AmbientTemperatureC { get; }
public readonly float RainIntensity { get; }
public readonly Vector3 WindDirectionNormalized { get; }
public readonly float WindSpeedMetersPerSecond { get; }
public readonly float WindGustFactor { get; }
public readonly float WindAngleRadians { get; }
public readonly ViewportRainCloud RainCloud { get; }
public readonly ClimateProfile Climate { get; }
public readonly bool HasRegimeOverride { get; }
public readonly float SoilSaturation01 { get; }
public readonly int ActiveRainCellCount { get; }
public readonly LightningStrike LatestLightning { get; }
```

## Methods

```csharp
public static WeatherSimulation Create(in ClimateProfile climate, ReadOnlySpan<WeatherRegimeProfile> regimes, float initialTimeOfDayHours = 14, byte initialRegimeId = 0, bool diurnalShowers = false)
public void SetClimateProfile(in ClimateProfile climate)
public void SetRegimeProfiles(ReadOnlySpan<WeatherRegimeProfile> regimes)
public void SetBaseRegime(byte regimeId)
public void SetRegimeOverride(byte? regimeId)
public void SetDiurnalShowers(bool enabled)
public void SetTimeOfDayHours(float hours)
public void ConfigureRainRegion(Vector2 anchor, Vector2 size, float cloudAltitudeMeters)
public void RestoreState(float timeOfDayHours, byte baseRegimeId, float windAngleRadians)
public readonly int CopyRainCells(Span<RainCell> destination)
public void RestoreRainCells(ReadOnlySpan<RainCell> cells)
public void RestoreSoilSaturation(float saturation01)
public bool TrySpawnRainCell(Vector2 center, Vector2 radii, float peakIntensity, float nucleationSeconds = 45, float matureSeconds = 180, float dissipationSeconds = 40, bool startMature = false)
public bool TryPollDistantThunder(Vector3 listenerPosition, float deltaSeconds, out Vector3 thunderOrigin, out float distanceMeters, out float delaySeconds)
public void Step(float simulationDeltaSeconds, float dayLengthRealSeconds = 600)
public readonly float RainIntensityAt(Vector3 position)
public readonly float SampleCloudDensityAt(Vector3 position)
public readonly float SampleAtmosphereAt(Vector3 position)
public readonly float AmbientTemperatureAt(Vector3 position)
public readonly byte RegimeAt(Vector3 position)
public readonly float OvercastFactorAt(Vector3 position)
public readonly bool IsPrecipitationRegime(byte regimeId)
public readonly float GetOvercastFactor(byte regimeId)
```

## Related types

[`ViewportRainCloud`](/reference/smoke-graphics-abstractions/viewportraincloud/), [`ClimateProfile`](/reference/smoke-world/climateprofile/), [`LightningStrike`](/reference/smoke-world/lightningstrike/), [`RainCell`](/reference/smoke-world/raincell/), [`WeatherRegimeProfile`](/reference/smoke-world/weatherregimeprofile/)
