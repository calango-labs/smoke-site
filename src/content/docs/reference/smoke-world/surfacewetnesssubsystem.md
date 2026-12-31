---
title: "SurfaceWetnessSubsystem"
description: "Wets the world's surfaces with the soil saturation of IWeatherState, the moisture that already sets the traction of mud, so what looks wet drives wet."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SurfaceWetness.cs)

Wets the world's surfaces with the soil saturation of [`IWeatherState`](/reference/smoke-world/iweatherstate/), the moisture that already sets the traction of mud, so what looks wet drives wet. Keeps them dry under cover, and dims the sky light there, with a [`RainOcclusionGrid`](/reference/smoke-world/rainocclusiongrid/) measured against the physics of [`IRainEnvironmentSource`](/reference/smoke-world/irainenvironmentsource/).

```csharp
public sealed class SurfaceWetnessSubsystem : GameSubsystem, IDisposable, IAsyncDisposable, IRenderSubsystem
```

## Constructors

```csharp
public SurfaceWetnessSubsystem()
public SurfaceWetnessSubsystem(int resolution)
```

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

Signatures without a description:

```csharp
public RainOcclusionGrid Occlusion { get; }
```

## Methods

### OnInitialize()

```csharp
protected override void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

### FromSoil(float, float)

```csharp
public static ViewportSurfaceWetness FromSoil(float soilSaturation, float rainIntensity)
```

Surface wetness for a soil saturation and the rain at the camera, both 0 to 1: surfaces wet with the soil, and puddles stand once it passes 60% and spread until it is full.

Signatures without a description:

```csharp
public void OnRender(in RenderStepContext context)
```

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`ViewportSurfaceWetness`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/), [`RainOcclusionGrid`](/reference/smoke-world/rainocclusiongrid/)
