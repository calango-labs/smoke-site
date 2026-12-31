---
title: "WeatherService"
description: "Mutable weather service wrapping WeatherSimulation and exposed via IWeatherState and IWeatherController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherModule.cs)

Mutable weather service wrapping [`WeatherSimulation`](/reference/smoke-world/weathersimulation/) and exposed via [`IWeatherState`](/reference/smoke-world/iweatherstate/) and [`IWeatherController`](/reference/smoke-world/iweathercontroller/).

```csharp
public sealed class WeatherService : IWeatherController, IWeatherState
```

## Constructors

```csharp
public WeatherService(WeatherOptions options)
```

## Properties

### LatestLightning

```csharp
public LightningStrike LatestLightning { get; }
```

The last lightning a rain cell struck, seen at once wherever it is; its thunder arrives later.

Signatures without a description:

```csharp
public ReadOnlySpan<WeatherRegimeProfile> Regimes { get; }
public ref readonly WeatherSimulation Simulation { get; }
public float TimeOfDayHours { get; }
public byte ActiveRegimeId { get; }
public byte BaseRegimeId { get; }
public float AmbientTemperatureC { get; }
public float RainIntensity { get; }
public Vector3 WindDirectionNormalized { get; }
public float WindSpeedMetersPerSecond { get; }
public float WindGustFactor { get; }
public float WindAngleRadians { get; }
public bool HasRegimeOverride { get; }
public ViewportRainCloud RainCloud { get; }
public float SoilSaturation01 { get; }
public int ActiveRainCellCount { get; }
```

## Methods

```csharp
public byte RegimeAt(Vector3 position)
public float RainIntensityAt(Vector3 position)
public float AmbientTemperatureAt(Vector3 position)
public float OvercastFactorAt(Vector3 position)
public bool IsPrecipitationRegime(byte regimeId)
public float SampleCloudDensityAt(Vector3 position)
public float SampleAtmosphereAt(Vector3 position)
public int CopyRainCells(Span<RainCell> destination)
public void SetTimeOfDayHours(float hours)
public void SetBaseRegime(byte regimeId)
public void SetRegimeOverride(byte? regimeId)
public void SetClimateProfile(in ClimateProfile profile)
public void SetRegimeProfiles(ReadOnlySpan<WeatherRegimeProfile> profiles)
public void SetDiurnalShowers(bool enabled)
public void ConfigureRainRegion(Vector2 anchor, Vector2 size, float cloudAltitudeMeters)
public void Step(float simulationDeltaSeconds, float dayLengthRealSeconds)
public void RestoreState(float timeOfDayHours, byte baseRegimeId, float windAngleRadians)
public void RestoreRainCells(ReadOnlySpan<RainCell> cells)
public void RestoreSoilSaturation(float saturation01)
public bool TrySpawnRainCell(Vector2 center, Vector2 radii, float peakIntensity, float nucleationSeconds = 45, float matureSeconds = 180, float dissipationSeconds = 40, bool startMature = false)
public bool TryPollDistantThunder(Vector3 listenerPosition, float deltaSeconds, out Vector3 thunderOrigin, out float distanceMeters, out float delaySeconds)
```

## Related types

[`ViewportRainCloud`](/reference/smoke-graphics-abstractions/viewportraincloud/), [`ClimateProfile`](/reference/smoke-world/climateprofile/), [`IWeatherController`](/reference/smoke-world/iweathercontroller/), [`IWeatherState`](/reference/smoke-world/iweatherstate/), [`LightningStrike`](/reference/smoke-world/lightningstrike/), [`RainCell`](/reference/smoke-world/raincell/), [`WeatherOptions`](/reference/smoke-world/weatheroptions/), [`WeatherRegimeProfile`](/reference/smoke-world/weatherregimeprofile/), [`WeatherSimulation`](/reference/smoke-world/weathersimulation/)
