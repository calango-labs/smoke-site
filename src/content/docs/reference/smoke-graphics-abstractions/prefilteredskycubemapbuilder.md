---
title: "PrefilteredSkyCubemapBuilder"
description: "Builds a 5-mip 64×64 prefiltered HDR sky environment cubemap (FP16 RGBA) from atmospheric horizon, sky, and ground colors."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ReflectionProbe.cs)

Builds a 5-mip 64×64 prefiltered HDR sky environment cubemap (FP16 RGBA) from atmospheric horizon, sky, and ground colors.

```csharp
public static class PrefilteredSkyCubemapBuilder
```

## Fields

```csharp
public const int BaseResolution = 64
public const int MipLevels = 5
```

## Properties

```csharp
public static int TotalHalfCount { get; }
```

## Methods

```csharp
public static Vector3 GetFaceDirection(int face, float s, float t)
public static void BuildR16G16B16A16Sfloat(Span<Half> destinationRgbaHalfs, Vector3 horizonColor, Vector3 zenithColor, Vector3 skyAmbient, Vector3 groundAmbient, Vector3 sunDirection, Vector3 sunColor)
```
