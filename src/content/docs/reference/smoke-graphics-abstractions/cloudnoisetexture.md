---
title: "CloudNoiseTexture"
description: "One tiling 8-bit noise texture of the volumetric clouds: 2D when CloudNoiseTexture.Depth is 1, otherwise 3D."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

One tiling 8-bit noise texture of the volumetric clouds: 2D when [`CloudNoiseTexture.Depth`](/reference/smoke-graphics-abstractions/cloudnoisetexture/) is 1, otherwise 3D.

```csharp
public sealed class CloudNoiseTexture
```

## Constructors

```csharp
public CloudNoiseTexture(int width, int height, int depth, int channels, ReadOnlyMemory<byte> texels)
```

## Fields

```csharp
public const int MaximumSize = 4096
```

## Properties

```csharp
public int Width { get; }
public int Height { get; }
public int Depth { get; }
public int Channels { get; }
public ReadOnlyMemory<byte> Texels { get; }
```
