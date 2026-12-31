---
title: "CloudNoiseTexture"
description: "One tiling 8-bit noise texture of the volumetric clouds: 2D when CloudNoiseTexture.Depth is 1, otherwise 3D."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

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
