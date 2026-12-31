---
title: "TerrainSplatControlMap"
description: "Rasterizes ground paint into the per-pixel control map of an array terrain splat (MeshMaterial.SplatControlTextureIndex)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TerrainSplatControlMap.cs)

Rasterizes ground paint into the per-pixel control map of an array terrain splat ([`MeshMaterial.SplatControlTextureIndex`](/reference/smoke-graphics-abstractions/meshmaterial/)). Each texel keeps the two heaviest layers and the share of the second one, so the shader can blend them without ever filtering a layer index.

```csharp
public static class TerrainSplatControlMap
```

## Fields

### MaxLayers

```csharp
public const int MaxLayers = 8
```

Highest layer count a control texel can name: one byte per layer index, as the renderer's shader table allows.

## Methods

### Build(SplatPainter, int, float, float, out SplatControlRect)

```csharp
public static RgbaTextureImage Build(SplatPainter painter, int layerCount, float worldSize, float cellMeters, out SplatControlRect rect)
```

Builds the control map for the square `[0, <code class="paramref">worldSize`\]&lt;/code> in X and Z, sampling `painter` at each texel centre. The result is a linear RGBA8 image (R base layer, G overlay layer, B overlay weight, A opaque).

### Encode(ReadOnlySpan&lt;float>, Span&lt;byte>)

```csharp
public static void Encode(ReadOnlySpan<float> weights, Span<byte> texel)
```

Packs the two heaviest weights into one control texel. A texel with no paint falls back to layer 0 alone, and a texel with a single painted layer names it as both base and overlay with a zero overlay weight.

## Related types

[`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`SplatControlRect`](/reference/smoke-graphics-abstractions/splatcontrolrect/), [`SplatPainter`](/reference/smoke-graphics-abstractions/splatpainter/)
