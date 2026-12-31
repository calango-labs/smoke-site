---
title: "PngImageDecoder"
description: "Native AOT-compatible, BCL-only PNG decoder supporting non-interlaced 8-bit Grayscale, RGB, Palette (PLTE/tRNS), Grayscale+Alpha, and RGBA images with all five PNG scanline filters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/PngImageDecoder.cs)

Native AOT-compatible, BCL-only PNG decoder supporting non-interlaced 8-bit Grayscale, RGB, Palette (PLTE/tRNS), Grayscale+Alpha, and RGBA images with all five PNG scanline filters.

```csharp
public sealed class PngImageDecoder : IImageDecoder
```

## Constructors

```csharp
public PngImageDecoder()
```

## Fields

```csharp
public const int MaximumDimension = 4096
public const int MaximumDecodedBytes = 134217728
```

## Properties

```csharp
public static PngImageDecoder Instance { get; }
```

## Methods

### DecodeAll(ReadOnlySpan&lt;ImportedImage>, TextureColorSpace?)

```csharp
public RgbaTextureImage[] DecodeAll(ReadOnlySpan<ImportedImage> images, TextureColorSpace? colorSpace = null)
```

Decodes every image on the thread pool; the decoder keeps no state between images.

Signatures without a description:

```csharp
public RgbaTextureImage Decode(ImportedImage image, TextureColorSpace? colorSpace = null)
public static RgbaTextureImage Decode(ReadOnlySpan<byte> pngBytes, string name = "PNG", TextureColorSpace colorSpace = TextureColorSpace.Srgb)
```

## Related types

[`IImageDecoder`](/reference/smoke-assets/iimagedecoder/), [`ImportedImage`](/reference/smoke-assets/importedimage/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/)
