---
title: "SkyIrradiance"
description: "Diffuse sky lighting as nine spherical-harmonic coefficients, replacing the two-colour hemisphere ambient."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/SkyIrradiance.cs)

Diffuse sky lighting as nine spherical-harmonic coefficients, replacing the two-colour hemisphere ambient. The sky is a radiance function of direction built from the atmosphere and the sun (sky dome above, ground bounce below, a warm band on the horizon around the sun's azimuth, and a lobe toward the sun), projected on the first three SH bands and convolved with the cosine lobe. A surface then reads the irradiance for its normal, so faces toward the sun and toward the opposite horizon get different colours, which a hemisphere gradient cannot give.

```csharp
public static class SkyIrradiance
```

Coefficients are real SH in the order L00, L1-1 (y), L10 (z), L11 (x), L2-2 (xy), L2-1 (yz), L20 (3z²-1), L21 (xz), L22 (x²-y²), on the world axes, already multiplied by the cosine-lobe factors (1, 2/3, 1/4) so [`SkyIrradiance.Evaluate`](/reference/smoke-graphics-abstractions/skyirradiance/) returns irradiance divided by π: the colour a uniform sky of that colour would give. Allocation-free.

## Fields

### CoefficientCount

```csharp
public const int CoefficientCount = 9
```

Number of SH coefficients (bands 0 to 2).

## Methods

### Compute(ViewportAtmosphere, in DirectionalLight, Span&lt;Vector3>)

```csharp
public static void Compute(ViewportAtmosphere atmosphere, in DirectionalLight light, Span<Vector3> coefficients)
```

Fills `coefficients` (nine entries) for the atmosphere and light.

### Evaluate(ReadOnlySpan&lt;Vector3>, Vector3)

```csharp
public static Vector3 Evaluate(ReadOnlySpan<Vector3> coefficients, Vector3 normal)
```

Irradiance divided by π for a unit normal, from coefficients made by [`SkyIrradiance.Compute`](/reference/smoke-graphics-abstractions/skyirradiance/). Never negative.

### Radiance(ViewportAtmosphere, Vector3, Vector3, Vector3, Vector2, float)

```csharp
public static Vector3 Radiance(ViewportAtmosphere atmosphere, Vector3 direction, Vector3 sun, Vector3 sunTint, Vector2 sunAzimuth, float lowSun)
```

The sky's radiance toward a unit direction, in the same units as the atmosphere's ambient colours.

## Related types

[`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`ViewportAtmosphere`](/reference/smoke-graphics-abstractions/viewportatmosphere/)
