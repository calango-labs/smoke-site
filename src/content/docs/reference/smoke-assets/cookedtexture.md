---
title: "CookedTexture"
description: "AOT-friendly cooked binary texture asset (.smkt) holding pre-decoded RGBA8 pixels and optional pre-generated mip levels."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/CookedTexture.Bc7.cs)

AOT-friendly cooked binary texture asset (.smkt) holding pre-decoded RGBA8 pixels and optional pre-generated mip levels. Eliminates runtime PNG/JPEG CPU decoding when loading cooked outdoor assets. Format v2 compresses the mip payload with .NET 11 native Zstandard (`ZstandardEncoder` / `ZstandardDecoder`); v1 raw payloads remain supported on read.

```csharp
public sealed class CookedTexture
```

## Fields

```csharp
public const uint Magic = 1414221139
public const ushort UncompressedVersion = 1
public const ushort CurrentVersion = 2
```

## Properties

```csharp
public int Width { get; }
public int Height { get; }
public TextureColorSpace ColorSpace { get; }
public TexturePixelFormat Format { get; }
public int MipCount { get; }
public int TotalPayloadBytes { get; }
```

## Methods

### ToGpuImage()

```csharp
public RgbaTextureImage ToGpuImage()
```

Exposes the cooked mip chain and block format directly for GPU texture upload without CPU decompression.

### FromGpuImage(in RgbaTextureImage)

```csharp
public static CookedTexture FromGpuImage(in RgbaTextureImage image)
```

Wraps an already-cooked single-layer GPU image (with its mip chain and block format) for serialization without re-compressing.

### GetMipByteSize(int, int, TexturePixelFormat)

```csharp
public static int GetMipByteSize(int width, int height, TexturePixelFormat format)
```

Computes the byte size of one mip level for the given dimensions and pixel/block format.

### CookFromRgba(RgbaTextureImage, bool, TexturePixelFormat, float?)

```csharp
public static CookedTexture CookFromRgba(RgbaTextureImage source, bool generateMipmaps = true, TexturePixelFormat format = TexturePixelFormat.Rgba8, float? alphaCoverageCutoff = null)
```

Cooks an RGBA8 image into a contiguous mip-chain texture (RGBA8, 4:1 BC1, 2:1 BC4, or 4:1 BC5RG).

- `alphaCoverageCutoff`: Alpha-test cutoff of the material that samples this image. When set, each mip's alpha is rescaled so the fraction of texels passing the cutoff matches the full-resolution image. Averaged alpha otherwise thins out in smaller mips and cut-out foliage or fences dissolve into sparse fragments at a distance.

Signatures without a description:

```csharp
public ReadOnlyMemory<byte> GetMipPixels(int mipLevel)
public RgbaTextureImage ToBaseImage()
public void Write(Stream destination, bool compress = true)
public static CookedTexture Read(ReadOnlySpan<byte> bytes)
```

## Related types

[`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/), [`TexturePixelFormat`](/reference/smoke-graphics-abstractions/texturepixelformat/)
