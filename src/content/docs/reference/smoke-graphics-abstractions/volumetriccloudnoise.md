---
title: "VolumetricCloudNoise"
description: "The noise textures used by the volumetric cloud density field."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

The noise textures used by the volumetric cloud density field.

```csharp
public sealed record VolumetricCloudNoise : IEquatable<VolumetricCloudNoise>
```

## Constructors

### VolumetricCloudNoise(CloudNoiseTexture, CloudNoiseTexture, CloudNoiseTexture, CloudNoiseTexture, CloudNoiseTexture, CloudNoiseTexture, CloudNoiseTexture)

```csharp
public VolumetricCloudNoise(CloudNoiseTexture ExtraLarge, CloudNoiseTexture Large, CloudNoiseTexture Medium, CloudNoiseTexture Small, CloudNoiseTexture Curl, CloudNoiseTexture Dither, CloudNoiseTexture HeightGradient)
```

The noise textures used by the volumetric cloud density field.

- `ExtraLarge`: 2D. Places the cloud masses.
- `Large`: 3D shape of each mass.
- `Medium`: 3D billows.
- `Small`: 3D edge erosion.
- `Curl`: 3D RGBA displacement that frays the billows.
- `Dither`: 2D jitter that offsets each ray.
- `HeightGradient`: RGBA profile from the layer floor (left) to its ceiling (right): R body, G edge erosion, B coverage, A curl attenuation.

## Fields

```csharp
public const int TextureCount = 7
```

## Properties

### ExtraLarge

```csharp
public CloudNoiseTexture ExtraLarge { get; init; }
```

2D. Places the cloud masses.

### Large

```csharp
public CloudNoiseTexture Large { get; init; }
```

3D shape of each mass.

### Medium

```csharp
public CloudNoiseTexture Medium { get; init; }
```

3D billows.

### Small

```csharp
public CloudNoiseTexture Small { get; init; }
```

3D edge erosion.

### Curl

```csharp
public CloudNoiseTexture Curl { get; init; }
```

3D RGBA displacement that frays the billows.

### Dither

```csharp
public CloudNoiseTexture Dither { get; init; }
```

2D jitter that offsets each ray.

### HeightGradient

```csharp
public CloudNoiseTexture HeightGradient { get; init; }
```

RGBA profile from the layer floor (left) to its ceiling (right): R body, G edge erosion, B coverage, A curl attenuation.

### this\[int\]

```csharp
public CloudNoiseTexture this[int index] { get; }
```

The textures in constructor order, which is also their order in a pack.

## Methods

### Validate()

```csharp
public void Validate()
```

Checks texture dimensions and the channels read by the cloud shaders.

## Operators

```csharp
public static bool operator !=(VolumetricCloudNoise? left, VolumetricCloudNoise? right)
public static bool operator ==(VolumetricCloudNoise? left, VolumetricCloudNoise? right)
```

## Related types

[`CloudNoiseTexture`](/reference/smoke-graphics-abstractions/cloudnoisetexture/)
