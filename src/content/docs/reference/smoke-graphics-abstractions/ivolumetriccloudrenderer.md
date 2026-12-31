---
title: "IVolumetricCloudRenderer"
description: "Optional renderer capability: a ray-marched cloud layer over the opaque scene and under translucent geometry."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

Optional renderer capability: a ray-marched cloud layer over the opaque scene and under translucent geometry.

```csharp
public interface IVolumetricCloudRenderer
```

## Fields

```csharp
public const int MaximumCloudLights = 128
public const int MaximumCloudEffectors = 64
```

## Properties

### VolumetricClouds

```csharp
VolumetricCloudSettings? VolumetricClouds { get; set; }
```

The cloud layer, or `null` to draw none. Nothing is drawn before [`IVolumetricCloudRenderer.SetVolumetricCloudNoise`](/reference/smoke-graphics-abstractions/ivolumetriccloudrenderer/).

### VolumetricCloudSun

```csharp
DirectionalLight? VolumetricCloudSun { get; set; }
```

The sun or moon that lights the clouds, or `null` for the scene light. Clouds kilometres up need light when the ground has none, such as at dusk between the sun and the moon.

Signatures without a description:

```csharp
VolumetricCloudDrift VolumetricCloudDrift { get; set; }
```

## Methods

### SetVolumetricCloudNoise(VolumetricCloudNoise)

```csharp
void SetVolumetricCloudNoise(VolumetricCloudNoise noise)
```

Hands over the noise once. The renderer uploads it on the first frame with clouds.

Signatures without a description:

```csharp
void SetVolumetricCloudLights(ReadOnlySpan<VolumetricCloudLight> lights)
void SetVolumetricCloudEffectors(ReadOnlySpan<VolumetricCloudEffector> effectors)
```

## Related types

[`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`VolumetricCloudDrift`](/reference/smoke-graphics-abstractions/volumetricclouddrift/), [`VolumetricCloudEffector`](/reference/smoke-graphics-abstractions/volumetriccloudeffector/), [`VolumetricCloudLight`](/reference/smoke-graphics-abstractions/volumetriccloudlight/), [`VolumetricCloudNoise`](/reference/smoke-graphics-abstractions/volumetriccloudnoise/), [`VolumetricCloudSettings`](/reference/smoke-graphics-abstractions/volumetriccloudsettings/)
