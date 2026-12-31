---
title: "LightProbeBaker"
description: "Headless offline and procedural baker for SphericalHarmonicsL2 probes and LightProbeVolume grids from environment maps, sky atmosphere, and local lights."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/LightProbeBaker.cs)

Headless offline and procedural baker for [`SphericalHarmonicsL2`](/reference/smoke-graphics-abstractions/sphericalharmonicsl2/) probes and [`LightProbeVolume`](/reference/smoke-graphics-abstractions/lightprobevolume/) grids from environment maps, sky atmosphere, and local lights.

```csharp
public static class LightProbeBaker
```

## Methods

### ProjectEnvironment(Func&lt;Vector3, Vector3>, int, int)

```csharp
public static SphericalHarmonicsL2 ProjectEnvironment(Func<Vector3, Vector3> sampleRadiance, int polarSteps = 16, int azimuthSteps = 32)
```

Projects an arbitrary directional radiance function into L2 spherical harmonics using equal-area spherical quadrature (matching [`SkyIrradiance`](/reference/smoke-graphics-abstractions/skyirradiance/)).

### ProjectEquirectangular(ReadOnlySpan&lt;Vector3>, int, int)

```csharp
public static SphericalHarmonicsL2 ProjectEquirectangular(ReadOnlySpan<Vector3> rgbPixels, int width, int height)
```

Projects a linear HDR equirectangular environment image (`width` × `height` RGB texels, row 0 at zenith +Y) into L2 spherical harmonics with exact solid-angle weighting.

### ProjectCubemap(ReadOnlySpan&lt;Vector3>, int)

```csharp
public static SphericalHarmonicsL2 ProjectCubemap(ReadOnlySpan<Vector3> facePixels, int faceSize)
```

Projects a 6-face linear HDR cubemap (`6 * faceSize * faceSize` RGB texels in [`PrefilteredSkyCubemapBuilder.GetFaceDirection`](/reference/smoke-graphics-abstractions/prefilteredskycubemapbuilder/) face order: +X, -X, +Y, -Y, +Z, -Z) into L2 spherical harmonics with exact texel solid-angle weighting.

### BakeFromSkyAndLocalLights(Vector3, Vector3, int, int, int, ViewportAtmosphere, in DirectionalLight, ReadOnlySpan&lt;LocalLight>, float, float, Func&lt;Vector3, Vector3, float, bool>?)

```csharp
public static LightProbeVolume BakeFromSkyAndLocalLights(Vector3 boundsMin, Vector3 boundsMax, int countX, int countY, int countZ, ViewportAtmosphere atmosphere, in DirectionalLight directionalLight, ReadOnlySpan<LocalLight> localLights = default, float intensity = 1, float blendDistance = 2, Func<Vector3, Vector3, float, bool>? isOccluded = null)
```

Bakes a [`LightProbeVolume`](/reference/smoke-graphics-abstractions/lightprobevolume/) from the sky atmosphere, primary directional light, and local point/spot lights. An optional `isOccluded` callback `(origin, unitDirection, maxDistance) => bool` can attenuate sky rays and shadow local lights against scene geometry.

## Related types

[`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`LightProbeVolume`](/reference/smoke-graphics-abstractions/lightprobevolume/), [`LocalLight`](/reference/smoke-graphics-abstractions/locallight/), [`SphericalHarmonicsL2`](/reference/smoke-graphics-abstractions/sphericalharmonicsl2/), [`ViewportAtmosphere`](/reference/smoke-graphics-abstractions/viewportatmosphere/)
