---
title: "SolarLightingProfile"
description: "Data-driven solar path, preset palette, cloud wind drift, and look adjustments for SolarLighting and AtmosphereLightingController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SolarLighting.cs)

Data-driven solar path, preset palette, cloud wind drift, and look adjustments for [`SolarLighting`](/reference/smoke-world/solarlighting/) and [`AtmosphereLightingController`](/reference/smoke-world/atmospherelightingcontroller/).

```csharp
public sealed class SolarLightingProfile
```

## Constructors

```csharp
public SolarLightingProfile()
```

## Properties

```csharp
public static SolarLightingProfile Default { get; }
public float LatitudeDegrees { get; init; }
public float DeclinationDegrees { get; init; }
public EnvironmentLightingPreset Daylight { get; init; }
public EnvironmentLightingPreset GoldenHour { get; init; }
public EnvironmentLightingPreset Night { get; init; }
public EnvironmentLightingPreset Overcast { get; init; }
public ColorGrade NightGrade { get; init; }
public Vector2 CloudDirection { get; init; }
public float CloudBaseSpeed { get; init; }
public byte ClearRegimeId { get; init; }
public byte OvercastRegimeId { get; init; }
public byte DefaultStormRegimeId { get; init; }
public Func<ViewportAtmosphere, ViewportAtmosphere>? AtmosphereAdjuster { get; init; }
public Func<DirectionalLight, DirectionalLight>? LightAdjuster { get; init; }
```

## Related types

[`ColorGrade`](/reference/smoke-graphics-abstractions/colorgrade/), [`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`EnvironmentLightingPreset`](/reference/smoke-graphics-abstractions/environmentlightingpreset/), [`ViewportAtmosphere`](/reference/smoke-graphics-abstractions/viewportatmosphere/)
