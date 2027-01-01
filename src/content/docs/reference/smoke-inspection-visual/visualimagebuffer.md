---
title: "VisualImageBuffer"
description: "Strictly validated, tightly packed RGBA8 image buffer with explicit dimensions, pixel format, color space, and row orientation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualImageBuffer.cs)

Strictly validated, tightly packed RGBA8 image buffer with explicit dimensions, pixel format, color space, and row orientation.

```csharp
public sealed class VisualImageBuffer
```

## Constructors

```csharp
public VisualImageBuffer(int width, int height, ReadOnlyMemory<byte> pixels, TextureColorSpace colorSpace = TextureColorSpace.Srgb, VisualImageOrientation orientation = VisualImageOrientation.TopDown, TexturePixelFormat pixelFormat = TexturePixelFormat.Rgba8)
```

## Properties

```csharp
public int Width { get; }
public int Height { get; }
public ReadOnlyMemory<byte> Pixels { get; }
public TexturePixelFormat PixelFormat { get; }
public TextureColorSpace ColorSpace { get; }
public VisualImageOrientation Orientation { get; }
```

## Methods

### FlipVertical()

```csharp
public VisualImageBuffer FlipVertical()
```

Returns a new buffer with scanlines reversed vertically and the matching orientation flag.

### SwapRedBlue()

```csharp
public VisualImageBuffer SwapRedBlue()
```

Returns a new buffer with the red and blue channels swapped on every pixel.

Signatures without a description:

```csharp
public static VisualImageBuffer FromRgbaTextureImage(in RgbaTextureImage image, VisualImageOrientation orientation = VisualImageOrientation.TopDown)
```

## Related types

[`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/), [`TexturePixelFormat`](/reference/smoke-graphics-abstractions/texturepixelformat/), [`VisualImageOrientation`](/reference/smoke-inspection-visual/visualimageorientation/)
