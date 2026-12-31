---
title: "ViewportAtmosphere"
description: "Linear sky colors, hemisphere ambient fill, and radial/height fog parameters in world units."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Linear sky colors, hemisphere ambient fill, and radial/height fog parameters in world units.

```csharp
public readonly struct ViewportAtmosphere : IEquatable<ViewportAtmosphere>
```

## Constructors

```csharp
public ViewportAtmosphere(Vector3 horizonColor, Vector3 zenithColor, float fogStart, float fogEnd)
public ViewportAtmosphere(Vector3 horizonColor, Vector3 zenithColor, float fogStart, float fogEnd, Vector3 skyAmbientColor, Vector3 groundAmbientColor, float heightFogBase = 0, float heightFogDensity = 0, float sunGlowIntensity = 0, float exposure = 1, bool toneMappingEnabled = false, float microBumpStrength = 0.08, float vignetteIntensity = 0, float dangerPulse = 0, float cloudCoverage = 0, float bloomIntensity = 0, float bloomThreshold = 1, float ambientOcclusionStrength = 0, float ambientOcclusionRadius = 0.85)
```

## Properties

```csharp
public Vector3 HorizonColor { get; }
public Vector3 ZenithColor { get; }
public float FogStart { get; }
public float FogEnd { get; }
public Vector3 SkyAmbientColor { get; }
public Vector3 GroundAmbientColor { get; }
public bool HasHemisphereAmbient { get; }
public float HeightFogBase { get; }
public float HeightFogDensity { get; }
public float SunGlowIntensity { get; }
public float Exposure { get; }
public bool ToneMappingEnabled { get; }
public float MicroBumpStrength { get; }
public float VignetteIntensity { get; }
public float DangerPulse { get; }
public float CloudCoverage { get; }
public float BloomIntensity { get; }
public float BloomThreshold { get; }
public float AmbientOcclusionStrength { get; }
public float AmbientOcclusionRadius { get; }
```

## Methods

### WithFeedback(float, float)

```csharp
public ViewportAtmosphere WithFeedback(float vignetteIntensity, float dangerPulse)
```

Returns a copy of this atmosphere with updated vignette and danger pulse values.

### WithLighting(float, float, float, float?, float?)

```csharp
public ViewportAtmosphere WithLighting(float ambientScale = 1, float heightFogScale = 1, float exposureScale = 1, float? ambientOcclusionStrength = null, float? ambientOcclusionRadius = null)
```

Returns a copy with a game's lighting look applied on top of a preset: the sky and ground ambient scaled by `ambientScale`, the height-fog density by `heightFogScale`, the exposure by `exposureScale`, and the ambient occlusion strength and radius replaced when given.

### WithSkyPalette(Vector3, Vector3, Vector3, float)

```csharp
public ViewportAtmosphere WithSkyPalette(Vector3 horizon, Vector3 zenith, Vector3 skyAmbient, float heightFogScale)
```

Returns a copy with the sky palette replaced: the horizon and zenith colours, the sky ambient, and the height-fog density scaled by `heightFogScale`. Used to give the night its own colours.

### WithGroundAmbient(Vector3)

```csharp
public ViewportAtmosphere WithGroundAmbient(Vector3 groundAmbient)
```

Returns a copy with the ground ambient (the light the ground sends back up) replaced.

### WithFogRange(float, float)

```csharp
public ViewportAtmosphere WithFogRange(float fogStart, float fogEnd)
```

Returns a copy of this atmosphere with updated radial fog start and end distances.

## Operators

```csharp
public static bool operator !=(ViewportAtmosphere left, ViewportAtmosphere right)
public static bool operator ==(ViewportAtmosphere left, ViewportAtmosphere right)
```
