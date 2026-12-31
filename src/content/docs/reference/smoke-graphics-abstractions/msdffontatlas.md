---
title: "MsdfFontAtlas"
description: "Loaded MSDF font metrics paired with its GPU-ready linear SDF/MSDF atlas texture."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

Loaded MSDF font metrics paired with its GPU-ready linear SDF/MSDF atlas texture.

```csharp
public sealed class MsdfFontAtlas
```

## Constructors

```csharp
public MsdfFontAtlas(FontRole role, MsdfFontMetricsTable metrics, RgbaTextureImage atlasImage)
```

## Properties

```csharp
public FontRole Role { get; }
public MsdfFontMetricsTable Metrics { get; }
public RgbaTextureImage AtlasImage { get; }
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`MsdfFontMetricsTable`](/reference/smoke-graphics-abstractions/msdffontmetricstable/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/)
