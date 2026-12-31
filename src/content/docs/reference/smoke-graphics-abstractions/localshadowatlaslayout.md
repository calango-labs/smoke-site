---
title: "LocalShadowAtlasLayout"
description: "Atlas tile packing layout for shadow-casting local spot lights inside a 2048×2048 depth texture (4×4 512×512 tiles)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ClusteredLighting.cs)

Atlas tile packing layout for shadow-casting local spot lights inside a 2048×2048 depth texture (4×4 512×512 tiles).

```csharp
public static class LocalShadowAtlasLayout
```

## Fields

```csharp
public const int AtlasResolution = 2048
public const int TileResolution = 512
public const int TilesPerRow = 4
public const int MaxShadowLights = 8
```

## Methods

```csharp
public static void GetTilePixelRect(int slot, out int x, out int y, out int size)
public static Vector4 GetTileUvRect(int slot)
```
