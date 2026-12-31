---
title: "AtmosphereLightingController"
description: "Applies SolarLighting and AtmosphereTable to an IViewportRenderer from an IWeatherState without allocating on the hot path."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SolarLighting.cs)

Applies [`SolarLighting`](/reference/smoke-world/solarlighting/) and [`AtmosphereTable`](/reference/smoke-world/atmospheretable/) to an [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/) from an [`IWeatherState`](/reference/smoke-world/iweatherstate/) without allocating on the hot path.

```csharp
public sealed class AtmosphereLightingController
```

## Methods

```csharp
public static AtmosphereLightingController Create(IViewportRenderer renderer, SolarLightingProfile profile, ReadOnlySpan<WeatherRegimeProfile> regimes)
public void Apply(IViewportRenderer renderer, IWeatherState weather, Vector3 eye, float deltaSeconds, float submersion = 0)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`IWeatherState`](/reference/smoke-world/iweatherstate/), [`SolarLightingProfile`](/reference/smoke-world/solarlightingprofile/), [`WeatherRegimeProfile`](/reference/smoke-world/weatherregimeprofile/)
