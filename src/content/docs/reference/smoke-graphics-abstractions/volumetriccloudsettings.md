---
title: "VolumetricCloudSettings"
description: "Look and cost of the volumetric cloud layer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

Look and cost of the volumetric cloud layer. Distances are metres and colours are linear.

```csharp
public readonly struct VolumetricCloudSettings : IEquatable<VolumetricCloudSettings>
```

## Constructors

```csharp
public VolumetricCloudSettings()
```

## Properties

### Coverage

```csharp
public float Coverage { get; init; }
```

Share of the sky the masses cover, 0 to 1.

### Density

```csharp
public float Density { get; init; }
```

Extinction per kilometre of condensed cloud.

### LightingDensity

```csharp
public float LightingDensity { get; init; }
```

How fast the clouds absorb light on its way to a sample.

### GroundHaze

```csharp
public float GroundHaze { get; init; }
```

Atmospheric haze over geometry nearer than the last cloud step, 0 to 1.

### FlatHaze

```csharp
public float FlatHaze { get; init; }
```

0 uses the scattering integral for the haze, 1 a flat mix toward [`VolumetricCloudSettings.AtmosphereColor`](/reference/smoke-graphics-abstractions/volumetriccloudsettings/).

### AtmosphereColor

```csharp
public Vector3 AtmosphereColor { get; init; }
```

Tint of the haze. The renderer scales it by the sun, so it fades at night.

### InterleavedRays

```csharp
public bool InterleavedRays { get; init; }
```

Marches one pixel of each 2x2 block a frame and moves the history of the other three with the camera, for about a quarter of the cost. Where the history no longer fits the scene the pixel is marched anyway. Changes in the clouds take four times as many frames to settle.

### AccumulationDecay

```csharp
public float AccumulationDecay { get; init; }
```

Share of the reprojected history kept each frame.

### HighClouds

```csharp
public HighCloudLayer? HighClouds { get; init; }
```

Optional thin high clouds sharing the weather map and its drift.

### PlanetRadius

```csharp
public float PlanetRadius { get; init; }
```

Local horizon curvature in metres. Zero keeps the layer flat.

### ShadowExtent

```csharp
public float ShadowExtent { get; init; }
```

Side of the square around the camera in which the clouds shadow the ground, in metres.

### ResolutionDivisor

```csharp
public int ResolutionDivisor { get; init; }
```

Pixels of the scene per cloud ray along each axis: 1, 2, 4 or 8.

Signatures without a description:

```csharp
public float AtmosphericDensity { get; init; }
public float Anisotropy { get; init; }
public float Powder { get; init; }
public Vector3 AmbientColor { get; init; }
public Vector3 OcclusionColor { get; init; }
public float OcclusionStrength { get; init; }
public float ExtraLargeNoiseScale { get; init; }
public float LargeNoiseScale { get; init; }
public float MediumNoiseScale { get; init; }
public float SmallNoiseScale { get; init; }
public float Sharpness { get; init; }
public float DetailPower { get; init; }
public float CurlStrength { get; init; }
public float LightingSharpness { get; init; }
public float WindSweptRange { get; init; }
public float WindSweptStrength { get; init; }
public float Floor { get; init; }
public float Ceiling { get; init; }
public int MaxStepCount { get; init; }
public int MaxLightingSteps { get; init; }
public float LodBias { get; init; }
public float BlurPower { get; init; }
public int BlurQuality { get; init; }
public float MinStepDistance { get; init; }
public float MaxStepDistance { get; init; }
public float LightingDistance { get; init; }
```

## Methods

### WithQuality(VolumetricCloudQuality)

```csharp
public VolumetricCloudSettings WithQuality(VolumetricCloudQuality quality)
```

The same look at another cost. [`VolumetricCloudQuality.Reference`](/reference/smoke-graphics-abstractions/volumetriccloudquality/) keeps the highest quality tier.

### Validate()

```csharp
public void Validate()
```

Throws when a value would divide by zero or make the ray march unbounded.

## Operators

```csharp
public static bool operator !=(VolumetricCloudSettings left, VolumetricCloudSettings right)
public static bool operator ==(VolumetricCloudSettings left, VolumetricCloudSettings right)
```

## Related types

[`HighCloudLayer`](/reference/smoke-graphics-abstractions/highcloudlayer/), [`VolumetricCloudQuality`](/reference/smoke-graphics-abstractions/volumetriccloudquality/)
