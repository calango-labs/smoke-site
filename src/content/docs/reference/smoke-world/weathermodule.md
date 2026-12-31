---
title: "WeatherModule"
description: "Composable data-driven weather plugin registering IWeatherState, IWeatherController, WeatherSubsystem, and optional AtmosphereLightingSubsystem."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/WeatherModule.cs)

Composable data-driven weather plugin registering [`IWeatherState`](/reference/smoke-world/iweatherstate/), [`IWeatherController`](/reference/smoke-world/iweathercontroller/), [`WeatherSubsystem`](/reference/smoke-world/weathersubsystem/), and optional [`AtmosphereLightingSubsystem`](/reference/smoke-world/atmospherelightingsubsystem/).

```csharp
public sealed class WeatherModule : IGameModule
```

## Constructors

### WeatherModule(WeatherOptions)

```csharp
public WeatherModule(WeatherOptions options)
```

Composable data-driven weather plugin registering [`IWeatherState`](/reference/smoke-world/iweatherstate/), [`IWeatherController`](/reference/smoke-world/iweathercontroller/), [`WeatherSubsystem`](/reference/smoke-world/weathersubsystem/), and optional [`AtmosphereLightingSubsystem`](/reference/smoke-world/atmospherelightingsubsystem/).

## Methods

```csharp
public void Configure(GameHostBuilder builder)
```

## Related types

[`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`IGameModule`](/reference/smoke-hosting/igamemodule/), [`WeatherOptions`](/reference/smoke-world/weatheroptions/)
