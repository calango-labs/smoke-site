---
title: "AtmosphereLightingSubsystem"
description: "Applies AtmosphereLightingController to the active IViewportRenderer during GameHost.RenderFrame using the registered IWeatherState."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherModule.cs)

Applies [`AtmosphereLightingController`](/reference/smoke-world/atmospherelightingcontroller/) to the active [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/) during [`GameHost.RenderFrame`](/reference/smoke-hosting/gamehost/) using the registered [`IWeatherState`](/reference/smoke-world/iweatherstate/).

```csharp
public sealed class AtmosphereLightingSubsystem : GameSubsystem, IDisposable, IAsyncDisposable, IRenderSubsystem
```

## Constructors

### AtmosphereLightingSubsystem(WeatherRegimeProfile\[\], SolarLightingProfile)

```csharp
public AtmosphereLightingSubsystem(WeatherRegimeProfile[] regimes, SolarLightingProfile lightingProfile)
```

Applies [`AtmosphereLightingController`](/reference/smoke-world/atmospherelightingcontroller/) to the active [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/) during [`GameHost.RenderFrame`](/reference/smoke-hosting/gamehost/) using the registered [`IWeatherState`](/reference/smoke-world/iweatherstate/).

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

## Methods

### OnInitialize()

```csharp
protected override void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

Signatures without a description:

```csharp
public void OnRender(in RenderStepContext context)
```

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/), [`SolarLightingProfile`](/reference/smoke-world/solarlightingprofile/), [`WeatherRegimeProfile`](/reference/smoke-world/weatherregimeprofile/)
