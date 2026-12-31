---
title: "MsdfFontAtlas"
description: "Loaded MSDF font metrics paired with its GPU-ready linear SDF/MSDF atlas texture."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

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
