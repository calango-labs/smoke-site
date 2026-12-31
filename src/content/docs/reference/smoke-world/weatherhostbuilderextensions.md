---
title: "WeatherHostBuilderExtensions"
description: "Builder extensions for adding WeatherModule to a GameHostBuilder."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherModule.cs)

Builder extensions for adding [`WeatherModule`](/reference/smoke-world/weathermodule/) to a [`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/).

```csharp
public static class WeatherHostBuilderExtensions
```

## Methods

### UseWeatherController(GameHostBuilder, IWeatherController)

```csharp
public static GameHostBuilder UseWeatherController(this GameHostBuilder builder, IWeatherController controller)
```

Selects one borrowed provider for simulation, presentation and persistence.

Signatures without a description:

```csharp
public static GameHostBuilder AddWeather(this GameHostBuilder builder, Action<WeatherOptions>? configure = null)
```

## Related types

[`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`IWeatherController`](/reference/smoke-world/iweathercontroller/), [`WeatherOptions`](/reference/smoke-world/weatheroptions/)
