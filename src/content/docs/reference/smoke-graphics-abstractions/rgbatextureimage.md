---
title: "RgbaTextureImage"
description: "Top-down, tightly packed pixel or block-compressed mip-chain image with color space and format metadata."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshTexture.cs)

Top-down, tightly packed pixel or block-compressed mip-chain image with color space and format metadata.

```csharp
public readonly struct RgbaTextureImage : IEquatable<RgbaTextureImage>
```

## Constructors

### RgbaTextureImage(int, int, ReadOnlyMemory&lt;byte>, TextureColorSpace)

```csharp
public RgbaTextureImage(int Width, int Height, ReadOnlyMemory<byte> Pixels, TextureColorSpace ColorSpace = TextureColorSpace.Srgb)
```

Top-down, tightly packed pixel or block-compressed mip-chain image with color space and format metadata.

## Properties

### LayerCount

```csharp
public int LayerCount { get; init; }
```

Array layers of the image. A value above 1 is uploaded as a 2D array and sampled with `sampler2DArray`; all layers share the width, height, format and mip count. [`RgbaTextureImage.Pixels`](/reference/smoke-graphics-abstractions/rgbatextureimage/) is mip-major: for each mip level, every layer's mip follows the previous one, so one copy per level covers the whole array.

### ExpectedByteSize

```csharp
public int ExpectedByteSize { get; }
```

Total byte size of [`RgbaTextureImage.Pixels`](/reference/smoke-graphics-abstractions/rgbatextureimage/) expected for this image's dimensions, mips and layers.

Signatures without a description:

```csharp
public int Width { get; init; }
public int Height { get; init; }
public ReadOnlyMemory<byte> Pixels { get; init; }
public TextureColorSpace ColorSpace { get; init; }
public TexturePixelFormat PixelFormat { get; init; }
public int MipCount { get; init; }
```

## Methods

### GetMipOffsetBytes(int)

```csharp
public int GetMipOffsetBytes(int topMip)
```

Computes the byte offset within [`RgbaTextureImage.Pixels`](/reference/smoke-graphics-abstractions/rgbatextureimage/) where mip level `topMip` begins.

### SliceFromMip(int)

```csharp
public RgbaTextureImage SliceFromMip(int topMip)
```

Returns a zero-copy view of this image starting at `topMip` with reduced dimensions and mip count.

### GetMipByteSize(int, int, TexturePixelFormat)

```csharp
public static int GetMipByteSize(int width, int height, TexturePixelFormat format)
```

Computes the byte size of one mip level for the given dimensions and pixel/block format.

### GetMipChainByteSize(int, int, int, TexturePixelFormat)

```csharp
public static int GetMipChainByteSize(int width, int height, int mipCount, TexturePixelFormat format)
```

Computes the total byte size of a contiguous mip chain starting at `width`×`height`.

## Operators

```csharp
public static bool operator !=(RgbaTextureImage left, RgbaTextureImage right)
public static bool operator ==(RgbaTextureImage left, RgbaTextureImage right)
```

## Related types

[`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/), [`TexturePixelFormat`](/reference/smoke-graphics-abstractions/texturepixelformat/)
