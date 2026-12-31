---
title: "IImageDecoder"
description: "Decodes encoded imported images into tightly packed RGBA8 textures."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/IImageDecoder.cs)

Decodes encoded imported images into tightly packed RGBA8 textures.

```csharp
public interface IImageDecoder
```

## Methods

```csharp
RgbaTextureImage Decode(ImportedImage image, TextureColorSpace? colorSpace = null)
RgbaTextureImage[] DecodeAll(ReadOnlySpan<ImportedImage> images, TextureColorSpace? colorSpace = null)
```

## Related types

[`ImportedImage`](/reference/smoke-assets/importedimage/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/)
