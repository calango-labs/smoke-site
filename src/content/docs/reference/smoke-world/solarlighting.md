---
title: "SolarLighting"
description: "Reusable solar trajectory, mood weighting, and atmosphere preset blending utilities."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SolarLighting.cs)

Reusable solar trajectory, mood weighting, and atmosphere preset blending utilities.

```csharp
public static class SolarLighting
```

## Methods

### ComputeCloudLight(float, float, SolarLightingProfile?)

```csharp
public static DirectionalLight ComputeCloudLight(float hours, float overcastFactor, SolarLightingProfile? profile = null)
```

The light of [`SolarLighting.ComputeLight`](/reference/smoke-world/solarlighting/) for volumetric clouds, which have no other: intensity 1 is full daylight, the moon is the least there is at dusk, and the sun stays above the angle at which the cloud shader cuts it off along a visible line.

### CloudLight(in DirectionalLight, in DirectionalLight)

```csharp
public static DirectionalLight CloudLight(in DirectionalLight light, in DirectionalLight least)
```

`light` for volumetric clouds: never weaker than `least`, whose colour it takes on as it fades, and high enough that the cloud shader does not cut it off along a visible line.

Signatures without a description:

```csharp
public static Vector3 SunDirection(float hours, float latitudeDegrees, float declinationDegrees)
public static float SunElevationDegrees(float hours, float latitudeDegrees, float declinationDegrees)
public static float AfternoonHourAtElevation(float latitudeDegrees, float declinationDegrees, float elevationDegrees = 8)
public static float NightWeight(float elevationDegrees)
public static (float Day, float Golden, float Night) MoodWeights(float elevationDegrees)
public static DirectionalLight ComputeLight(float hours, float overcastFactor, SolarLightingProfile? profile = null)
public static EnvironmentLightingPreset ComputeBlendedPreset(float elevationDegrees, float overcastFactor, SolarLightingProfile? profile = null)
public static ViewportAtmosphere ApplyNightPalette(ViewportAtmosphere atmosphere, float elevationDegrees, float overcast)
```

## Related types

[`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`EnvironmentLightingPreset`](/reference/smoke-graphics-abstractions/environmentlightingpreset/), [`ViewportAtmosphere`](/reference/smoke-graphics-abstractions/viewportatmosphere/), [`SolarLightingProfile`](/reference/smoke-world/solarlightingprofile/)
